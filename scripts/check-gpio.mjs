import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'

const root = process.env.SUGAR_DIR || '../Sugar'
const source = file => import(pathToFileURL(resolve(root, file)))
const { validateProject } = await source('api/src/model.js')
const { resolveVoltages } = await source('web/src/voltageGraph.js')
const yaml = readFileSync('docs/public/gpio.yaml', 'utf8')
const doc = validateProject(yaml)
const [wire] = doc.edges.splice(0, 1)
const broken = JSON.stringify(doc)
for (const [input, previousYaml, connected] of [
  [yaml, null, true], [broken, yaml, false], [yaml, broken, true]
]) {
  const graph = resolveVoltages(validateProject(input, { previousYaml }))
  const reading = graph.port('gate', 'y').logic
  assert.equal(graph.edges.get('signal').status, connected ? 'resolved' : 'incomplete')
  assert.equal(reading.status, connected ? 'resolved' : 'unknown')
  assert.equal(reading.value, connected ? 3.3 : undefined)
  assert.deepEqual(graph.trace('gate', 'y', true).map(step => step.id),
    connected ? ['y', 'vcc', 'out'] : ['y', 'vcc'])
  console.log(wire.id, reading, graph.edges.get('signal').status)
}
