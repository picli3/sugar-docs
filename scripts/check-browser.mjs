import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { readdirSync } from 'node:fs'

const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome' })
try {
  for (const width of [1440, 820, 390]) {
    for (const en of [false, true]) {
      const page = await browser.newPage({
        viewport: { width, height: 900 },
        colorScheme: en ? 'dark' : 'light',
        hasTouch: width < 1000
      })
      page.setDefaultTimeout(4500)
      const base = 'http://127.0.0.1:4173/docs/'
      const root = en ? base + 'en/' : base
      await page.goto(root, { waitUntil: 'networkidle' })
      if (width < 1000) await page.locator('.VPLocalNav .menu').tap()
      // Groups start collapsed except the one holding the current page.
      const guide = page.locator('.VPSidebar a[href$="gpio.html"]')
      const group = page.locator('.VPSidebarItem.level-0', { has: page.locator('a[href$="gpio.html"]') })
      if (!await guide.isVisible()) await group.locator('.caret').click()
      await guide.click()
      await page.waitForURL(root + 'gpio.html')
      await page.reload({ waitUntil: 'networkidle' })
      assert.equal(await page.locator('html').getAttribute('lang'), en ? 'en' : 'es')
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
      const yaml = await page.locator('main a[href$=".yaml"]').getAttribute('href')
      assert.equal(yaml, '/docs/gpio.yaml')
      assert.ok((await page.request.get(base + 'gpio.yaml')).ok())
      await page.keyboard.press('Control+k')
      await page.locator('#localsearch-input').fill('GPIO')
      await page.locator('#localsearch-list a[href*="gpio.html"]').first().waitFor()
      await page.keyboard.press('Escape')
      if (width < 768) {
        await page.locator('.VPNavBarHamburger').tap()
        await page.locator('.VPNavScreenTranslations button').tap()
      } else if (await page.locator('.VPNavBarExtra').isVisible()) await page.locator('.VPNavBarExtra button').first().tap()
      else await page.locator('.VPNavBarTranslations').hover()
      const target = en ? base : base + 'en/'
      await page.locator('.VPNav a[href$="gpio.html"]:visible').first().click()
      await page.waitForURL(target + 'gpio.html*')
      console.log(width, root, 'OK')
      await page.close()
    }
  }
  // Every guide renders on a phone and on a desktop without overflow or console errors.
  const keys = readdirSync('docs').filter(name => name.endsWith('.md')).map(name => name === 'index.md' ? '' : name.replace('.md', '.html'))
  await Promise.all([1440, 390].flatMap(width => ['', 'en/'].map(async prefix => {
    const page = await browser.newPage({ viewport: { width, height: 900 } })
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('response', response => { if (response.status() >= 400) errors.push(response.url()) })
    for (const key of keys) {
      const url = 'http://127.0.0.1:4173/docs/' + prefix + key
      const response = await page.goto(url, { waitUntil: 'load' })
      assert.ok(response.ok(), url)
      assert.equal(await page.locator('html').getAttribute('lang'), prefix ? 'en' : 'es', url)
      assert.equal(await page.locator('main h1').count(), 1, url)
      const wide = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
      assert.ok(wide <= 0, `${url} overflows by ${wide}px at ${width}`)
    }
    assert.deepEqual(errors, [])
    console.log(width, prefix || 'es/', keys.length, 'pages OK')
    await page.close()
  })))
} finally {
  await browser.close()
}
