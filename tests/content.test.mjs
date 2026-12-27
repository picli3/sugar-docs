import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const pages = readdirSync('docs').filter(name => name.endsWith('.md'))
const read = path => readFileSync(path, 'utf8')
const fences = /^```.*\n[\s\S]*?^```$/gm
const anchors = text => [...text.replace(fences, '').matchAll(/^#{2,} .*\{#([\w-]+)\}$/gm)].map(m => m[1])
const links = text => [...text.replace(fences, '').matchAll(/\]\(([^)]+)\)/g)].map(m => m[1])
const count = (text, pattern) => (text.match(pattern) || []).length

test('Both languages share sections, links, steps and examples', () => {
  for (const page of pages) {
    const es = read('docs/' + page), en = read('docs/en/' + page)
    assert.deepEqual(anchors(es), anchors(en), page)
    assert.equal(anchors(es).length, count(es.replace(fences, ''), /^#{2,} /gm), page + ': heading without id')
    assert.deepEqual(links(es).sort(), links(en).map(link => link.replace('/images/en/', '/images/es/')).sort(), page)
    assert.deepEqual(es.match(fences), en.match(fences), page)
    for (const pattern of [/^ *\d+\. /gm, /^ *- /gm, /^\|/gm]) assert.equal(count(es, pattern), count(en, pattern), page + ' ' + pattern)
  }
})

test('Links and downloads resolve', () => {
  const used = new Set()
  for (const page of pages.flatMap(name => [name, 'en/' + name])) {
    for (const link of links(read('docs/' + page))) {
      if (/^https?:/.test(link)) continue
      if (link.startsWith('/')) {
        assert.ok(existsSync('docs/public' + link), `${page}: ${link}`)
        if (link.startsWith('/images/')) assert.ok(link.startsWith(page.startsWith('en/') ? '/images/en/' : '/images/es/'), `${page}: ${link}`)
        used.add(link.slice(1))
        continue
      }
      const [, file, hash] = link.match(/^\.\/([\w-]+\.md)(?:#([\w-]+))?$/) || assert.fail(`${page}: ${link}`)
      assert.ok(pages.includes(file), `${page}: ${link}`)
      if (hash) assert.ok(anchors(read('docs/' + file)).includes(hash), `${page}: ${link}`)
    }
  }
  const files = readdirSync('docs/public', { recursive: true, withFileTypes: true }).filter(entry => entry.isFile())
    .map(entry => join(entry.parentPath, entry.name).slice('docs/public/'.length))
  assert.deepEqual([...used].sort(), files.sort())
})
