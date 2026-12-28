import { randomUUID } from 'node:crypto'
import { chromium } from 'playwright-core'
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

// Recreates the screenshots in docs/public/images from a disposable local Sugar instance.
// SUGAR_URL, SUGAR_ADMIN and SUGAR_ADMIN_PASSWORD select it. Optional arguments limit the shots.
const base = process.env.SUGAR_URL || 'http://localhost:8190'
assert.ok(['localhost', '127.0.0.1'].includes(new URL(base).hostname), 'Use a disposable local instance')
const only = process.argv.slice(2)
const password = randomUUID() + 'Aa1!'
const example = name => readFileSync(`docs/public/${name}.yaml`, 'utf8')
let failed = 0

async function client(email, secret = password) {
  let cookie = ''
  const call = async (method, path, body) => {
    const response = await fetch(base + '/api' + path, {
      method, body: body && JSON.stringify(body), headers: { 'content-type': 'application/json', origin: base, cookie }
    })
    const session = response.headers.getSetCookie().find(value => value.startsWith('session='))
    if (session) cookie = session.split(';')[0]
    const text = await response.text()
    assert.ok(response.ok, `${method} ${path} ${response.status} ${text.slice(0, 200)}`)
    return text ? JSON.parse(text) : undefined
  }
  await call('POST', '/login', { email, password: secret })
  return call
}

const admin = await client(process.env.SUGAR_ADMIN, process.env.SUGAR_ADMIN_PASSWORD)
// Only the simulated provider of a test instance can use this token.
if (!only.length || only.includes('ai')) await admin('PUT', '/ai', { provider: 'deepseek', model: 'deepseek-chat', enabled: true, token: 'synthetic-token' })
const run = Date.now().toString(36).slice(-4)

async function capture(lang) {
  const es = lang === 'es', L = (a, b) => es ? a : b
  const out = `docs/public/images/${lang}/`
  mkdirSync(out, { recursive: true })
  const email = `${L('equipo', 'team')}-${run}@demo.test`, guest = `ana-${lang}-${run}@demo.test`
  for (const address of [email, guest]) await admin('POST', '/users', { email: address, password, role: 'dev' })
  // The browser draws its own file picker, so it needs the language too.
  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', env: { ...process.env, LANGUAGE: lang } })
  const api = await client(email)
  await api('PATCH', '/me', { language: lang })
  await api('PATCH', '/me', { theme: 'light' })

  const options = { viewport: { width: 1080, height: 620 }, deviceScaleFactor: 1.5, locale: lang, colorScheme: 'light', reducedMotion: 'reduce' }
  const context = await browser.newContext(options)
  context.setDefaultTimeout(6000)
  const first = await context.newPage()
  await first.goto(base)
  await first.locator('input[type=email]').fill(email)
  await first.locator('input[type=password]').fill(password)
  await first.locator('form button[type=submit]').click()
  await first.locator('.sugar-topbar').waitFor()
  await first.locator('nav').getByRole('button', { name: L('Configuración', 'Settings') }).first().click()
  await first.getByLabel(L('Nombre público', 'Public name')).fill(L('Equipo Demo', 'Demo Team'))
  await first.locator('section', { has: first.getByLabel(L('Nombre público', 'Public name')) }).last().locator('button', { hasText: L('Guardar configuración', 'Save settings') }).click()
  await first.waitForTimeout(500)
  await first.close()
  const { cookies } = await context.storageState()
  await context.close()

  // Fixtures
  const project = async (yaml, name) => (await api('POST', '/projects', { yaml: name ? yaml.replace(/^name:.*/, 'name: ' + name) : yaml })).id
  const update = async (id, yaml, summary) => {
    const current = await api('GET', '/projects/' + id)
    return api('PUT', '/projects/' + id, { yaml: yaml || current.yaml, expectedRevision: current.revision, summary })
  }
  const ids = {}
  for (const name of ['battery', 'switch', 'i2c', 'level-shifter', 'margins', 'open-drain', 'complete', 'conflict', 'gpio']) ids[name] = await project(example(name))
  const broken = await project(example('gpio'), L('GPIO sin fuente', 'Unpowered GPIO'))
  const doc = example('gpio').replace(/^.*(target: gate|targetPort: vcc).*\n/m, '')
  assert.notEqual(doc, example('gpio'))
  await update(broken, doc.replace(/^name:.*/, 'name: ' + L('GPIO sin fuente', 'Unpowered GPIO')), L('Quitar la fuente', 'Remove the supply'))
  const range = await project(example('battery'), L('Batería de 12 V', '12 V battery'))
  await update(range, example('battery').replace(/^name:.*/, 'name: ' + L('Batería de 12 V', '12 V battery')).replace('voltage: 6 ', 'voltage: 12 '), L('Subir a 12 V', 'Raise to 12 V'))
  const negative = await project(example('margins'), L('Margen negativo', 'Negative margin'))
  await update(negative, example('margins').replace(/^name:.*/, 'name: ' + L('Margen negativo', 'Negative margin')).replace('vihMin: 2,', 'vihMin: 3,'), L('Cambiar VIH', 'Change VIH'))
  await update(ids.complete, example('complete').replace('x: 420, y: 120', 'x: 460, y: 160'), L('Mover el sensor', 'Move the sensor'))
  await api('PUT', `/projects/${ids.complete}/members`, { email: guest, role: 'editor' })

  const icons = await admin('GET', '/categories/page')
  const icon = (icons.items || []).map(item => item.icon).find(Boolean) || 'cpu'
  const category = await api('POST', '/categories', { name: L('Sensores', 'Sensors'), icon, scope: 'personal' })
  const block = {
    name: L('Sensor demo', 'Demo sensor'), function: L('Mide temperatura', 'Measures temperature'), model: 'DEMO-1', category: category.slug,
    ports: [{ id: 'vdd', label: 'VDD', protocol: 'POWER', direction: 'in', voltageRange: { min: 2.7, max: 5.5 } },
      { id: 'i2c', label: 'I2C', protocol: 'I2C', direction: 'bidirectional', logicVoltage: 3.3 }]
  }
  const saved = await api('POST', '/blocks', { yaml: JSON.stringify(block), scope: 'personal', summary: L('Primera versión', 'First version') })
  const usage = name => project(JSON.stringify({ name, nodes: [{ id: 's', position: { x: 0, y: 0 }, libraryId: saved.id, libraryVersion: 1, block }], edges: [] }))
  await usage(L('Proyecto A', 'Project A')); await usage(L('Proyecto B', 'Project B'))
  await api('PUT', '/blocks/' + saved.id, {
    yaml: JSON.stringify({ ...block, model: 'DEMO-2' }), expectedVersion: 1, summary: L('Modelo nuevo', 'New model'),
    designBlock: { name: 'demo.kicad_sch', data: Buffer.from('(kicad_sch (version 20231120) (generator "eeschema"))').toString('base64') }
  })
  const retired = await project(example('i2c'), L('Prototipo antiguo', 'Old prototype'))
  await api('DELETE', '/projects/' + retired)

  // Helpers
  const jobs = []
  const shot = (name, action, { signedIn = true, ...extra } = {}) => {
    if (only.length && !only.includes(name)) return
    jobs.push(async () => {
      // One context per shot, so drafts and panel sizes never leak between captures.
      const context = await browser.newContext({ ...options, ...extra, storageState: { cookies: signedIn ? cookies : [], origins: [] } })
      context.setDefaultTimeout(6000)
      const page = await context.newPage()
      page.on('dialog', dialog => dialog.accept())
      try {
        // Display the available options without connecting to any identity provider.
        if (name === 'access') await page.route(/\/api\/(registration|recovery)$/, route => route.fulfill({ json: { enabled: true } }))
        if (name === 'access') await page.route('**/api/auth/external', route =>
          route.fulfill({ json: { providers: ['google', 'github', 'x'] } }))
        await page.goto(base)
        const target = await action(page)
        await page.evaluate(() => document.fonts.ready)
        await page.mouse.move(2, 300)
        await page.evaluate(() => { const active = document.activeElement; if (!active.closest('.voltage-report, form, .inline-form')) active.blur() })
        await page.waitForTimeout(350)
        const file = { path: `${out}${name}.png` }
        if (!target) await page.screenshot(file)
        else if (target.x === undefined) await target.screenshot(file)
        else await page.screenshot({ ...file, clip: target })
        // Flat interface colours: a palette cuts the size to about a third.
        try { execFileSync('magick', [file.path, '-strip', '-colors', '256', 'PNG8:' + file.path]) } catch (error) { if (error.code !== 'ENOENT') throw error }
      } catch (error) {
        failed++
        console.log('FAIL', lang, name, error.message.split('\n').slice(0, 3).join(' '))
        if (process.env.DEBUG_SHOTS) await page.screenshot({ path: `${process.env.DEBUG_SHOTS}/${lang}-${name}.png` })
      } finally { await context.close() }
    })
  }
  const nav = async (page, name) => { await page.locator('nav').getByRole('button', { name }).first().click() }
  const open = async (page, name) => {
    await page.locator('.collection-table, .project-grid').first().waitFor()
    await page.locator('.project-card h2 button').getByText(name, { exact: true }).first().click()
    await page.locator('.vue-flow__node').first().waitFor()
    await page.waitForTimeout(400)
  }
  const node = (page, name) => page.locator('.vue-flow__node', { hasText: name }).first()
  const select = async (page, name) => { await node(page, name).locator('.node-header').click(); await page.locator('#editor-inspector').waitFor() }
  const port = (page, name) => page.locator('#editor-inspector details', { has: page.locator('summary', { hasText: name }) }).first()
  const tab = async (page, name) => {
    if (!await page.locator('#editor-inspector').isVisible()) await page.locator('.sugar-topbar').getByRole('button', { name: 'Panel' }).click()
    await page.locator('.tabs button', { hasText: name }).click()
  }
  const panel = page => page.locator('#editor-inspector')
  const settings = async (page, name) => { await page.setViewportSize({ width: 1280, height: 760 }); await nav(page, L('Configuración', 'Settings')); await page.locator('.settings-index').getByRole('button', { name }).click(); await page.waitForTimeout(300) }
  const tall = page => page.setViewportSize({ width: 1080, height: 900 })
  const wire = async (page, index = 0) => {
    await page.locator('.vue-flow__edge').nth(index).focus(); await page.keyboard.press('Enter')
    if (!await page.locator('#editor-inspector').isVisible()) await page.locator('.sugar-topbar').getByRole('button', { name: 'Panel' }).click()
    await page.locator('.tabs button', { hasText: L('Propiedades', 'Properties') }).click()
  }
  const fit = async page => { await page.keyboard.press('f'); await page.waitForTimeout(500) }

  // Part of an element, starting at a heading inside it.
  const part = async (page, box, start, height) => {
    const outer = await box.boundingBox(), top = start ? (await start.boundingBox()).y - 14 : outer.y
    return { x: outer.x, y: top, width: outer.width, height: Math.min(height, page.viewportSize().height - top) }
  }
  const scroll = (locator, block = 'start') => locator.evaluate((element, block) => element.scrollIntoView({ block }), block)

  // Getting started
  shot('access', async page => { await tall(page); await page.locator('.login-card header button[lang=' + lang + ']').click(); await page.waitForTimeout(300); return page.locator('.login-card') }, { signedIn: false })
  shot('start', async page => { await page.getByRole('button', { name: L('Nuevo proyecto', 'New project') }).click(); const form = page.locator('.inline-form'); await form.locator('input').fill(L('Mi primer sensor', 'My first sensor')); await form.locator('select').selectOption('sensor-node') })
  shot('projects', async page => { await page.setViewportSize({ width: 1180, height: 1020 }); await page.locator('.project-card').first().waitFor(); await page.getByRole('button', { name: L('Filtros avanzados', 'Advanced filters') }).or(page.locator('summary', { hasText: L('Filtros avanzados', 'Advanced filters') })).first().click() })
  shot('previews', async page => { const card = page.locator('.project-card', { hasText: L('Proyecto A', 'Project A') }); await card.scrollIntoViewIfNeeded(); await card.locator('img, svg').first().waitFor(); await page.waitForTimeout(900); return card })
  // Board
  shot('canvas', async page => { await open(page, 'YAML reference'); await select(page, 'Sensor'); await fit(page) })
  shot('selection', async page => { await open(page, 'Regulator, switch and gate'); await node(page, 'LDO').locator('.node-header').click({ modifiers: ['Shift'] }); await node(page, 'SW').locator('.node-header').click({ modifiers: ['Shift'] }); await page.keyboard.press('Control+g'); await page.keyboard.press('l'); await page.getByRole('button', { name: L('Desbloquear', 'Unlock') }).waitFor() })
  shot('wiring', async page => { await open(page, 'I2C level shifter'); await wire(page, 0); await fit(page); await page.locator('.edge-route-control').first().waitFor() })
  shot('properties', async page => { await tall(page); await open(page, 'YAML reference'); await select(page, 'Sensor'); await panel(page).getByText(L('Propiedades del bloque', 'Block properties')).first().scrollIntoViewIfNeeded(); return part(page, panel(page), null, 640) })
  shot('annotations', async page => { await page.setViewportSize({ width: 1300, height: 860 }); await open(page, 'I2C 3.3 V'); await page.getByRole('button', { name: L('Agregar texto', 'Add text') }).click(); await page.locator('#annotation-content').fill(L('Revisar pull-ups', 'Check pull-ups')); await page.getByRole('checkbox', { name: L('Mostrar autor', 'Show author') }).check() })
  shot('drafts', async page => { await open(page, 'I2C open drain'); await page.keyboard.press('Control+a'); await page.keyboard.press('ArrowDown'); await page.locator('.save-cloud[data-state=savePending]').waitFor(); await page.waitForTimeout(1200); await page.reload(); await page.getByRole('button', { name: L('Recuperar cambios', 'Recover changes') }).waitFor() })
  shot('revisions', async page => { await tall(page); await open(page, 'YAML reference'); await tab(page, L('Historial', 'History')); const box = page.locator('.compare-box'); await box.locator('select').first().locator('option').nth(2).waitFor({ state: 'attached' }); await box.locator('select').nth(0).selectOption({ label: 'v1' }); await box.locator('select').nth(1).selectOption({ label: 'v2' }); await box.locator('button').first().click(); await page.locator('.diff').waitFor(); return panel(page) })
  // Library
  const library = async page => { await nav(page, L('Biblioteca', 'Library')); await page.locator('.library-list input').first().fill(block.name); await page.locator('.library-list button', { hasText: block.name }).first().click(); await page.locator('.library-head h2', { hasText: block.name }).waitFor() }
  shot('catalog', library)
  shot('blocks', async page => { await tall(page); await nav(page, L('Biblioteca', 'Library')); await page.getByRole('button', { name: L('Nuevo bloque', 'New block') }).click(); await page.locator('.library-group:visible').first().waitFor() })
  shot('kicad', async page => { await library(page); await page.locator('.library-head nav button', { hasText: L('Adjuntos', 'Files') }).click(); await page.getByText(L('Descargar esquema KiCad', 'Download KiCad schematic')).first().waitFor() })
  shot('versions', async page => { await open(page, L('Proyecto A', 'Project A')); await select(page, block.name); await scroll(page.getByRole('button', { name: L('Actualizar a la versión', 'Update to version') }), 'center') })
  shot('trash', async page => { await nav(page, L('Papelera', 'Trash')); await page.getByText(L('Prototipo antiguo', 'Old prototype')).waitFor() })
  // Sharing
  shot('members', async page => { await tall(page); await open(page, 'YAML reference'); await tab(page, L('Configuración', 'Settings')); await page.getByText(guest).waitFor(); const title = page.getByText(L('Colaboradores', 'Collaborators'), { exact: true }).first(); await scroll(title); return part(page, panel(page), title, 420) })
  shot('sharing', async page => { await tall(page); await open(page, 'I2C 3.3 V'); await tab(page, L('Configuración', 'Settings')); await page.getByRole('button', { name: L('Incrustar HTML', 'Embed HTML') }).scrollIntoViewIfNeeded(); return page.locator('.share-section') })
  shot('visibility', async page => { await tall(page); await open(page, 'I2C 3.3 V'); await tab(page, L('Configuración', 'Settings')); await page.waitForTimeout(400); return part(page, panel(page), null, 390) })
  shot('export', async page => { await open(page, 'Regulator, switch and gate'); await page.locator('.board-exports summary').click() })
  const share = await api('POST', `/projects/${ids['level-shifter']}/share`, { expiresAt: null })
  shot('viewer', async page => { await page.goto(base + share.path); await page.locator('.vue-flow__node').first().waitFor(); await page.waitForTimeout(500); await node(page, 'SHIFT').locator('.node-header').click(); await page.locator('.embed-details').waitFor() }, { signedIn: false })
  // Account
  shot('profile', async page => { await settings(page, L('Perfil y preferencias', 'Profile and preferences')); await page.setViewportSize({ width: 1280, height: 1100 }) })
  shot('security', async page => settings(page, L('Seguridad y sesiones', 'Security and sessions')))
  shot('quotas', async page => settings(page, L('Almacenamiento', 'Storage')))
  shot('news', async page => settings(page, L('Notificaciones', 'Notifications')))
  shot('data', async page => settings(page, L('Datos y privacidad', 'Data and privacy')))
  shot('ai', async page => { await tall(page); await open(page, 'YAML reference'); await page.keyboard.press('i'); await page.getByLabel(L('Enfoque opcional', 'Optional focus')).fill(L('Revisar la alimentación del sensor', 'Review the sensor supply')); return part(page, panel(page), null, 520) })
  shot('gallery', async page => { await nav(page, L('Galería', 'gallery')); await page.locator('.gallery-page input[type=file]').setInputFiles({ name: L('placa-demo.png', 'demo-board.png'), mimeType: 'image/png', buffer: readFileSync(out + 'canvas.png') }); await page.locator('.gallery-entry img').first().waitFor(); await page.waitForTimeout(500) })
  shot('canvas-touch', async page => { await open(page, 'YAML reference'); await node(page, 'Sensor').locator('.node-header').tap(); await page.locator('.board-selection').waitFor() }, { viewport: { width: 390, height: 620 }, hasTouch: true, isMobile: true })
  // YAML and voltages
  shot('logic', async page => { await open(page, 'I2C 3.3 V'); await wire(page); await fit(page) })
  shot('yaml', async page => { await open(page, 'Battery 6 V'); await tab(page, 'YAML'); await fit(page) })
  const report = async page => { await page.locator('.voltage-report.floating .badge').click(); await page.locator('.reports').waitFor() }
  shot('gpio', async page => { await open(page, L('GPIO sin fuente', 'Unpowered GPIO')); await report(page) })
  shot('gpio-trace', async page => { await open(page, 'GPIO 3.3 V'); await select(page, 'U1'); await port(page, 'Y').locator('summary').first().click(); await fit(page); await scroll(page.getByText(L('Recorrido hasta la fuente', 'Path to supply')).first(), 'center') })
  shot('power', async page => { await open(page, 'Battery 6 V'); await select(page, 'LOAD'); await port(page, 'VIN').locator('summary').first().click(); await fit(page); await scroll(page.getByText(L('Recorrido hasta la fuente', 'Path to supply')).first(), 'center') })
  shot('converters', async page => { await open(page, 'I2C level shifter'); await report(page) })
  shot('warnings', async page => { await open(page, 'Conflicting supplies'); await report(page) })
  shot('warnings-range', async page => { await open(page, L('Batería de 12 V', '12 V battery')); await report(page) })
  shot('electrical', async page => { await page.setViewportSize({ width: 1080, height: 1250 }); await open(page, 'GPIO margins'); await select(page, 'RECEIVER'); await port(page, 'A').locator('summary').first().click(); await page.locator('details.electrical summary').click(); const form = page.locator('details.electrical'); await scroll(form); return part(page, form, null, 560) })
  shot('margins', async page => { await tall(page); await open(page, 'GPIO margins'); await wire(page); return panel(page).locator('.voltage-report') })
  shot('margins-negative', async page => { await tall(page); await open(page, L('Margen negativo', 'Negative margin')); await wire(page); return panel(page).locator('.voltage-report') })

  await Promise.all(Array.from({ length: 4 }, async () => { while (jobs.length) await jobs.shift()() }))
  await browser.close()
}

await Promise.all(['es', 'en'].map(capture))
console.log(failed ? failed + ' captures failed' : 'All captures done')
process.exitCode = failed ? 1 : 0
