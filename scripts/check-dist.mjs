import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'

// The published folder may only hold the guides, their downloads and VitePress assets.
const dist = 'docs/.vitepress/dist'
const files = readdirSync(dist, { recursive: true, withFileTypes: true }).filter(entry => !entry.isDirectory())
const pages = ['docs', 'docs/en'].flatMap(dir => readdirSync(dir).filter(name => name.endsWith('.md'))
  .map(name => join(dir, name).replace(/^docs\//, '').replace(/\.md$/, '.html')))
const expected = new Set([...pages, ...readdirSync('docs/public', { recursive: true }), '404.html', 'hashmap.json', 'vp-icons.css', 'version.txt'])
const forbidden = [
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/, /\bgh[opsu]_[A-Za-z0-9]{30,}/, /\bgithub_pat_\w{20,}/, /\bsk-[\w-]{20,}/,
  /planning\/|inventario\.md|piloto\.md/, /\/home\/\w+\//, /\bVPS_\w+/
]
for (const entry of files) {
  assert.ok(entry.isFile(), 'Not a regular file: ' + entry.name)
  const path = join(entry.parentPath, entry.name).slice(dist.length + 1)
  assert.ok(expected.has(path) || /^assets\/[\w@./-]+\.(js|css|woff2)$/.test(path), 'Unexpected file: ' + path)
  if (/\.(woff2|png)$/.test(path)) continue
  const text = readFileSync(join(dist, path), 'utf8')
  for (const pattern of forbidden) assert.ok(!pattern.test(text), `${path} contains ${pattern}`)
  for (const [address] of text.matchAll(/\b[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[a-z]{2,}\b/gi)) assert.fail(`${path} contains ${address}`)
}
for (const page of [...pages, '404.html']) assert.ok(existsSync(join(dist, page)), 'Missing ' + page)
console.log(`${files.length} public files, ${pages.length} pages`)
