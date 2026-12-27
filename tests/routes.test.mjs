import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import config from '../docs/.vitepress/config.mjs'

test('Every published guide has two routes, one issue and two navigation links', () => {
  const rows = readFileSync('planning/inventario.md', 'utf8').split('\n')
    .filter(line => line.includes('| /docs/')).map(line => line.split('|').map(cell => cell.trim()))
  assert.ok(rows.length)
  const keys = new Set()
  const published = []
  for (const [, key, es, en, task, role, issue, state] of rows) {
    assert.ok(task && role && !keys.has(key))
    keys.add(key)
    const path = key === 'home' ? '' : key + '.html'
    assert.equal(es, '/docs/' + path)
    assert.equal(en, '/docs/en/' + path)
    assert.match(issue, /sugar-docs\/issues\/\d+/)
    assert.ok(['lista', 'pendiente'].includes(state))
    if (state === 'lista') published.push(path || 'index.html')
  }
  for (const [locale, prefix] of [['root', '/'], ['en', '/en/']]) {
    const files = readdirSync('docs' + prefix).filter(name => name.endsWith('.md'))
    const links = config.locales[locale].themeConfig.sidebar.flatMap(group => group.items.map(item => item.link))
    assert.deepEqual(files.sort(), published.map(p => p.replace('.html', '.md')).sort())
    assert.deepEqual(links.sort(), published.map(p => prefix + (p === 'index.html' ? '' : p)).sort())
  }
})
