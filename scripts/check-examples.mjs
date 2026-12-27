import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'

// Runs every download and YAML fragment in the guides through Sugar's validator.
const root = resolve(process.env.SUGAR_DIR || '../Sugar')
const source = file => import(pathToFileURL(resolve(root, file)))
const { validateProject } = await source('api/src/model.js')
const { resolveVoltages } = await source('web/src/voltageGraph.js')
const YAML = createRequire(resolve(root, 'api/package.json'))('yaml')
const read = name => readFileSync('docs/public/' + name, 'utf8')
const graph = (yaml, previousYaml = null) => resolveVoltages(validateProject(yaml, { previousYaml }))
const edit = (yaml, from, to) => {
  assert.equal(yaml.split(from).length, 2, 'Expected one match for ' + from)
  return yaml.replace(from, to)
}
const statuses = g => Object.fromEntries([...g.edges].map(([id, edge]) => [id, edge.status]))
const near = (value, expected) => assert.ok(Math.abs(value - expected) < 1e-9, `${value} != ${expected}`)

const downloads = readdirSync('docs/public').filter(name => name.endsWith('.yaml'))
for (const name of downloads) validateProject(read(name), { previousYaml: null })

let fragments = 0
for (const dir of ['docs/', 'docs/en/']) {
  for (const file of readdirSync(dir).filter(name => name.endsWith('.md'))) {
    const text = readFileSync(dir + file, 'utf8')
    for (const [, info, body] of text.matchAll(/^```yaml(.*)\n([\s\S]*?)^```$/gm)) {
      const name = info.match(/^ \[(.+\.yaml)\]$/)?.[1]
      fragments++
      if (!name) { validateProject(body, { previousYaml: null }); continue }
      assert.ok(text.includes(`(/${name})`) || dir + file === dir + 'power.md', `${dir + file}: link ${name}`)
      const doc = validateProject(read(name), { previousYaml: null })
      const items = [...doc.nodes, ...doc.edges, ...doc.nodes.flatMap(node => node.block.ports)]
      for (const item of YAML.parse(body)) {
        const matches = items.filter(other => { try { assert.deepEqual(item, other); return true } catch { return false } })
        assert.ok(matches.length, `${dir + file}: ${item.id} differs from ${name}`)
      }
    }
  }
}

const battery = graph(read('battery.yaml'))
assert.equal(battery.port('motor', 'vin').power.value, 6)
assert.equal(statuses(graph(edit(read('battery.yaml'), 'voltage: 6 ', 'voltage: 12 '), read('battery.yaml'))).e2, 'range')

const gated = graph(read('switch.yaml'))
assert.equal(gated.port('gate', 'y').logic.value, 3.3)
const e1 = '  - { id: e1, source: regulator, sourcePort: vout, target: switch, targetPort: vin }\n'
const unpowered = edit(read('switch.yaml'), e1, '')
assert.equal(graph(unpowered, read('switch.yaml')).port('gate', 'y').logic.value, undefined)

for (const name of ['i2c.yaml', 'level-shifter.yaml', 'margins.yaml', 'open-drain.yaml', 'complete.yaml']) {
  for (const [id, status] of Object.entries(statuses(graph(read(name))))) assert.equal(status, 'resolved', `${name}: ${id}`)
}

// Two fixed levels on one wire are always rejected. A change further up the rail is kept and flagged.
const direct = edit(read('i2c.yaml'), 'label: I2C, protocol: I2C, direction: bidirectional, logicVoltage: 3.3', 'label: I2C, protocol: I2C, direction: bidirectional, logicVoltage: 1.8')
for (const previousYaml of [null, read('i2c.yaml')]) assert.throws(() => validateProject(direct, { previousYaml }), /1\.8 V/)
const rail = edit(read('level-shifter.yaml'), 'direction: out, voltage: 1.8', 'direction: out, voltage: 2.5')
assert.throws(() => validateProject(rail, { previousYaml: null }))
assert.equal(statuses(graph(rail, read('level-shifter.yaml'))).low, 'mismatch')

assert.ok(Object.values(statuses(graph(read('conflict.yaml')))).includes('conflict'))
const single = edit(read('conflict.yaml'), '  - { id: second, source: backup, sourcePort: out, target: load, targetPort: vin }\n', '')
assert.deepEqual(statuses(graph(single, read('conflict.yaml'))), { first: 'resolved' })

assert.ok(Object.values(statuses(graph(read('cycle.yaml')))).every(status => status === 'cycle'))
const open = edit(read('cycle.yaml'), '  - { id: back, source: b, sourcePort: out, target: a, targetPort: in }\n', '')
assert.deepEqual(statuses(graph(open, read('cycle.yaml'))), { go: 'unknown' })

const margins = Object.fromEntries(graph(read('margins.yaml')).edges.get('signal').electrical.checks.map(c => [c.reason, c.margin]))
for (const [reason, value] of Object.entries({ high: 0.7, low: 0.6, min: 0, max: 0.3, absMin: 0.3, absMax: 0.7 })) near(margins[reason], value)
const negative = edit(read('margins.yaml'), 'vihMin: 2,', 'vihMin: 3,')
assert.throws(() => validateProject(negative, { previousYaml: null }))
const fault = graph(negative, read('margins.yaml')).edges.get('signal')
assert.equal(fault.status, 'electricalFault')
near(fault.electrical.checks.find(c => c.reason === 'high').margin, -0.3)

// A POWER loop is allowed, but a new digital wire cannot depend on it.
const loop = YAML.parse(read('cycle.yaml'))
const example = YAML.parse(read('gpio.yaml'))
loop.nodes[0].block.ports.push({ id: 'y', label: 'Y', direction: 'out', protocol: 'GPIO', logicVoltageFrom: 'in' })
loop.nodes.push(example.nodes[2])
loop.edges.push({ ...example.edges[1], source: 'a' })
assert.throws(() => graph(YAML.stringify(loop)), /Resolve the power cycle/)

// Guaranteed thresholds can allow different nominal levels.
const mixed = YAML.parse(read('margins.yaml'))
mixed.nodes[1].block.ports[0].logicVoltage = 5
assert.doesNotThrow(() => graph(YAML.stringify(mixed)))

// Reordering ports keeps every wire on the same id.
const doc = validateProject(read('complete.yaml'), { previousYaml: null })
for (const node of doc.nodes) node.block.ports.reverse()
assert.deepEqual(validateProject(JSON.stringify(doc), { previousYaml: read('complete.yaml') }).edges, doc.edges)
assert.equal(graph(JSON.stringify(doc), read('complete.yaml')).port('sensor', 'i2c').logic.value, 5)

console.log(`${downloads.length} downloads, ${fragments} fragments and the documented electrical cases match Sugar.`)
