#!/usr/bin/env bash
# Forced command for the documentation key. It can only replace or roll back the static guides.
#   publish <sha>   reads a .tar.gz of the built site from stdin
#   rollback        returns to the release that was live before the current one
set -euo pipefail
export LC_ALL=C
root=${DOCS_ROOT:-/srv/sugar-docs}
max_bytes=$((50 * 1024 * 1024))
keep=5

fail() { echo "docs: $*" >&2; exit 2; }
# rename(2) swaps the link in one step, so readers never see a missing site.
point() { ln -s "$1" "$root/.$2.$$" && mv -Tf "$root/.$2.$$" "$root/$2"; }

request=${SSH_ORIGINAL_COMMAND:-$*}
mkdir -p "$root/releases"
exec 9>"$root/.lock"
flock -w 60 9 || fail 'another publication is running'
current=$(readlink "$root/current" || true)
previous=$(readlink "$root/previous" || true)

if [[ "$request" =~ ^undo\ ([a-f0-9]{40})\ ([a-f0-9]{40}|initial)$ ]]; then
  [[ "$current" == "releases/${BASH_REMATCH[1]}" ]] || fail 'live release changed'
  prior=${BASH_REMATCH[2]}
  if [[ "$prior" == initial ]]; then
    [[ -z "$previous" ]] || fail 'unexpected previous release'
    rm "$root/current"
    echo 'docs: initial publication withdrawn'
    exit 0
  fi
  [[ "$previous" == "releases/$prior" ]] || fail 'previous release changed'
  request=rollback
fi
if [[ "$request" == rollback ]]; then
  [[ -n "$previous" && -d "$root/$previous" ]] || fail 'there is no previous release'
  point "$previous" current
  point "$current" previous
  echo "docs: rolled back to ${previous##*/}"
  exit 0
fi

[[ "$request" =~ ^publish\ ([a-f0-9]{40})$ ]] || fail 'this key can only publish or roll back the guides'
sha=${BASH_REMATCH[1]}
work=$(mktemp -d "$root/.incoming.XXXXXX")
trap 'rm -rf "$work"' EXIT

head -c $((max_bytes + 1)) > "$work/site.tar.gz"
(( $(stat -c %s "$work/site.tar.gz") <= max_bytes )) || fail 'the archive is too large'
types=$(tar -tvzf "$work/site.tar.gz" | cut -c1 | sort -u | tr -d '\n') || fail 'the archive is damaged'
[[ "$types" =~ ^[d-]+$ ]] || fail 'the archive may only hold files and folders'
size=$(tar -tvzf "$work/site.tar.gz" | awk '{ total += $3 } END { printf "%d", total }')
(( size <= max_bytes )) || fail 'the unpacked site is too large'
mkdir -p "$work/release/docs"
tar -xzf "$work/site.tar.gz" -C "$work/release/docs" --no-same-owner --no-same-permissions || fail 'the archive is damaged'

site="$work/release/docs"
for file in index.html en/index.html 404.html version.txt; do
  [[ -s "$site/$file" ]] || fail "missing $file"
done
[[ "$(cat "$site/version.txt")" == "$sha" ]] || fail 'version.txt does not match the commit'
extra=$(find "$site" -type f ! -regex '.*\.\(html\|js\|css\|json\|yaml\|txt\|woff2\|png\|svg\)' -print -quit)
[[ -z "$extra" ]] || fail "unexpected file ${extra#"$site"/}"
chmod -R u=rwX,go=rX "$work/release"

target="releases/$sha"
if [[ "$current" == "$target" ]]; then echo "unchanged $sha"; exit 0; fi
rm -rf "${root:?}/$target"
mv "$work/release" "$root/$target"
point "$target" current
[[ -z "$current" ]] || point "$current" previous

# Keep a few releases, never the live one or the one before it.
find "$root/releases" -mindepth 1 -maxdepth 1 -type d -printf '%T@ %f\n' | sort -rn | tail -n +$((keep + 1)) |
  while read -r _ name; do
    [[ "releases/$name" == "$target" || "releases/$name" == "$current" ]] || rm -rf "${root:?}/releases/$name"
  done
prior=${current##*/}
echo "published $sha ${prior:-initial}"
