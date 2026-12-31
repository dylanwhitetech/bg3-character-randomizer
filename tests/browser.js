import assert from 'node:assert/strict'
import { mkdir, readFile } from 'node:fs/promises'
import { chromium } from 'playwright'
import { rollParty } from '../src/generator.js'
import { validate } from '../scripts/validate.js'

const url = process.env.APP_URL ?? 'http://localhost:5180'
const dir = 'test-results'
await mkdir(dir, { recursive: true })
const browser = await chromium.launch()
const errors = []
try {
  for (const width of [1366, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } })
    page.setDefaultTimeout(8000)
    page.on('pageerror', (err) => errors.push(err.message))
    page.on('request', (r) => {
      if (/^https?:/.test(r.url()) && !r.url().startsWith(url)) errors.push(r.url())
    })
    await page.goto(url)
    await page.waitForSelector('#sheet li')
    const count = () => page.locator('#party button').count()
    const title = () => page.locator('.identity h2').innerText()
    assert.equal(await count(), 4)
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: dir + '/party-' + width + '.png', fullPage: true })
    await page.click('#overview')
    assert.equal(await page.locator('.recap').count(), 4)
    await page.locator('.recap').nth(1).click()
    const original = await page.locator('#sheet').innerText()
    const others = await page.locator('#party button').evaluateAll((nodes) => nodes.map((n) => n.title))
    await page.click('#reroll')
    const after = await page.locator('#party button').evaluateAll((nodes) => nodes.map((n) => n.title))
    assert.deepEqual(
      after.filter((_, i) => i !== 1),
      others.filter((_, i) => i !== 1),
    )
    const changed = await page.locator('#sheet').innerText()
    await page.reload()
    await page.locator('#party button').nth(1).click()
    assert.equal(await page.locator('#sheet').innerText(), changed)
    await page.click('#history')
    await page.locator('.entry').nth(1).click()
    await page.locator('#party button').nth(1).click()
    assert.equal(await page.locator('#sheet').innerText(), original)
    await page.click('#help')
    const help = page.locator('#content')
    assert.match(await help.innerText(), /Built on dice rolls and game rules/i)
    assert.match(await help.innerText(), /AI helped develop Fateforge/)
    assert.match(await help.innerText(), /uses no AI to generate characters/)
    const quickHelp = await help.locator('h3, p').allTextContents()
    assert.equal(await help.getByRole('link', { name: /source code/i }).getAttribute('href'),
      'https://github.com/dylanwhitetech/bg3-character-randomizer')
    assert(await page.locator('#modal').evaluate((el) => el.scrollWidth <= el.clientWidth))
    await page.click('#read-guide')
    const guide = page.locator('dialog.guide')
    assert.equal(await guide.locator('#modal-title').innerText(), 'Fateforge guide')
    assert.match(await guide.innerText(), /500 quirks/)
    const sections = await guide.locator('#content h3, #content p').allTextContents()
    const start = sections.indexOf(quickHelp[0])
    assert.deepEqual(sections.slice(start, start + quickHelp.length), quickHelp)
    const checks = guide.locator('details')
    assert.equal(await checks.locator('pre').isVisible(), false)
    await checks.locator('summary').click()
    assert.match(await checks.innerText(), /rollParty\(3490/)
    assert(await checks.locator('pre').isVisible())
    await checks.locator('summary').click()
    const example = guide.getByRole('link', { name: /full example sheet/ })
    const [png] = await Promise.all([page.waitForEvent('popup'), example.click()])
    await png.waitForSelector('img')
    assert.equal(new URL(png.url()).origin, new URL(url).origin)
    assert.equal(await png.locator('img').evaluate((img) => img.naturalWidth), 1760)
    await png.close()
    const jumps = guide.locator('a[href^="#"]')
    assert.equal(await jumps.count(), 7)
    for (const link of await jumps.all()) {
      const target = await link.getAttribute('href')
      await link.click()
      assert(await guide.locator(target).evaluate((node) => document.activeElement === node))
    }
    assert(await guide.locator('#content').evaluate((el) => el.scrollWidth <= el.clientWidth))
    assert.match(
      await guide.getByText('class reference').getAttribute('href'),
      /github\.com\/.+\/docs\/rules\.md#level-requirements$/,
    )
    await page.click('#back')
    assert(await page.locator('#read-guide').isVisible())
    await page.keyboard.press('Escape')
    assert.equal(await page.locator('#sheet').innerText(), original)
    await page.click('#advanced summary')
    await page.click('#pool')
    await page.click('#none')
    await page.check('input[value="Wizard/Bladesinging"]')
    await page.click('#apply')
    await page.selectOption('#count', '2')
    await page.click('#roll')
    assert.match(await page.locator('#error').innerText(), /Enable at least/)
    await page.click('#reset')
    await page.click('#advanced summary')
    for (const size of [2, 3, 4, 1]) {
      await page
        .locator('#size label')
        .nth(size - 1)
        .click()
      await page.selectOption('#count', String(size))
      await page.selectOption('#primary', 'Wizard')
      await page.selectOption('#race', 'High Half-Elf')
      await page.click('#roll')
      assert.equal(await count(), size)
      const entry = await page.evaluate(() => JSON.parse(localStorage.getItem('fateforge.v1'))[0])
      const builds = rollParty(entry.seed, entry.options)
      for (let i = 0; i < size; i++) {
        await page.locator('#party button').nth(i).click()
        const c = builds[i]
        validate(c)
        assert.equal((await title()).toLowerCase(), c.title.toLowerCase())
        assert.equal(await page.locator('.story p').textContent(), c.description)
        const rows = await page.locator('.levels li').allTextContents()
        assert.equal(rows.length, 12)
        for (const [j, step] of c.steps.entries()) {
          assert(rows[j].includes(step.name + ' ' + step.classLevel))
          for (const line of step.choices) assert(rows[j].includes(line.split(' · ')[1]), line)
        }
      }
      assert(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        'Unexpected horizontal scroll',
      )
    }
    await page.screenshot({ path: dir + '/wizard-' + width + '.png', fullPage: true })
    const [file] = await Promise.all([page.waitForEvent('download'), page.click('#export')])
    const path = dir + '/sheet-' + width + '.png'
    await file.saveAs(path)
    const bytes = await readFile(path)
    assert.equal(bytes.subarray(1, 4).toString(), 'PNG')
    assert.equal(bytes.readUInt32BE(16), 1760)
    assert(bytes.readUInt32BE(20) > 1400 && bytes.length > 100000)
    console.log(
      width +
        'px passed. ' +
        file.suggestedFilename() +
        ' ' +
        bytes.readUInt32BE(16) +
        ' × ' +
        bytes.readUInt32BE(20),
    )
    await page.close()
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
