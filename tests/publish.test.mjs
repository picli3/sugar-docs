import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

test('A failed publication keeps the live guides and rollback restores the previous ones', () => {
  const dir = mkdtempSync(join(tmpdir(), 'sugar-docs-'))
  const root = join(dir, 'server')
  const sha = digit => digit.repeat(40)
  const pack = (version, change = () => {}) => {
    const site = mkdtempSync(join(dir, 'site-'))
    mkdirSync(join(site, 'en'))
    for (const name of ['index.html', 'en/index.html', '404.html']) writeFileSync(join(site, name), version)
    writeFileSync(join(site, 'version.txt'), version)
    change(site)
    return spawnSync('tar', ['-czf', '-', '-C', site, '.']).stdout
  }
  const run = (command, input = '') => spawnSync('deploy/docs-gateway.sh', {
    input, encoding: 'utf8', env: { PATH: process.env.PATH, DOCS_ROOT: root, SSH_ORIGINAL_COMMAND: command }
  })
  const live = () => readFileSync(join(root, 'current/docs/index.html'), 'utf8')
  try {
    assert.equal(run('publish ' + sha('1'), pack(sha('1'))).status, 0)
    assert.equal(run('rollback').status, 2)
    assert.equal(run('undo ' + sha('1') + ' initial').status, 0)
    assert.equal(run('publish ' + sha('1'), pack(sha('1'))).stdout.trim(), 'published ' + sha('1') + ' initial')
    assert.equal(run('publish ' + sha('2'), pack(sha('2'))).status, 0)
    assert.equal(live(), sha('2'))

    assert.equal(run('publish ' + sha('2'), pack(sha('2'))).stdout.trim(), 'unchanged ' + sha('2'))
    assert.equal(run('undo ' + sha('1') + ' initial').status, 2)
    assert.equal(run('undo ' + sha('2') + ' ' + sha('3')).status, 2)
    assert.equal(live(), sha('2'))
    assert.equal(run('undo ' + sha('2') + ' ' + sha('1')).status, 0)
    assert.equal(live(), sha('1'))
    assert.equal(run('rollback').status, 0)
    const good = pack(sha('3'))
    for (const [name, command, input] of [
      ['truncated', 'publish ' + sha('3'), good.subarray(0, good.length - 60)],
      ['empty', 'publish ' + sha('3'), ''],
      ['other commit', 'publish ' + sha('4'), good],
      ['missing page', 'publish ' + sha('3'), pack(sha('3'), site => rmSync(join(site, 'en/index.html')))],
      ['internal report', 'publish ' + sha('3'), pack(sha('3'), site => writeFileSync(join(site, 'plan.md'), 'x'))],
      ['link', 'publish ' + sha('3'), pack(sha('3'), site => symlinkSync('/etc/passwd', join(site, 'x.txt')))],
      ['shell', 'bash -i', good],
      ['injection', `publish ${sha('3')}; id`, good],
      ['app deployment', 'deploy-v2 ' + sha('3'), good]
    ]) {
      assert.equal(run(command, input).status, 2, name)
      assert.equal(live(), sha('2'), name)
    }
    assert.deepEqual(readdirSync(root).filter(name => name.startsWith('.incoming')), [])

    assert.equal(run('rollback').status, 0)
    assert.equal(live(), sha('1'))
    assert.equal(run('rollback').status, 0)
    assert.equal(live(), sha('2'))
    for (const digit of '3456789') assert.equal(run('publish ' + sha(digit), pack(sha(digit))).status, 0)
    assert.equal(live(), sha('9'))
    assert.equal(readdirSync(join(root, 'releases')).length, 5)
    assert.equal(run('rollback').status, 0)
    assert.equal(live(), sha('8'))
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})
