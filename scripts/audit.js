import assert from 'node:assert/strict'
import { classes, races, feats } from '../src/rules.js'
import { backgrounds, highCantrips, rollParty, classKey } from '../src/generator.js'
import { ruleSources } from '../src/ruleSources.js'
import { features } from '../src/features.js'
import { wiki, pageCount } from './wiki.js'
import { featLevels, validate } from './validate.js'
import { checkSpellWiki } from './spells-wiki.js'

const text = (el) => el.textContent.replace(/\s+/g, ' ').trim()
const normalized = (s) =>
  s
    .toLowerCase()
    .replace(/[’]/g, "'")
    .replace(/[\s\u2060]+/g, ' ')
const table = (doc) => doc.querySelector('.mw-parser-output table.wikitable')

async function auditCatalog() {
  const playable = await wiki('Classes')
  for (const { name, subclasses, unlock } of classes) {
    const heading = playable.getElementById(name).closest('h3')
    const actual = []
    let el = heading.nextElementSibling
    while (el && !el.matches('h2,h3')) {
      for (const sub of el.querySelectorAll('ul li')) actual.push(text(sub))
      el = el.nextElementSibling
    }
    assert.deepEqual(
      actual.filter((s) => s !== 'Oathbreaker').sort(),
      [...subclasses].sort(),
      name + ' subclass drift',
    )

    const rows = [...table(await wiki(name)).rows].filter((r) => /^\d+(st|nd|rd|th)$/.test(text(r.cells[0])))
    assert.equal(rows.length, 12, name + ' table')
    const levelsWith = (pattern) =>
      rows.filter((r) => pattern.test(text(r))).map((r) => parseInt(text(r.cells[0])))
    assert.deepEqual(levelsWith(/choose a subclass/i), [unlock], name + ' unlock')
    assert.deepEqual(levelsWith(/\bfeat\b/i), featLevels(name), name + ' feats')
    for (const [level, feature] of Object.entries(features[name])) {
      assert(
        normalized(text(rows[level - 1])).includes(normalized(feature)),
        name + ' ' + level + ' ' + feature,
      )
    }
  }
  const rows = [...table(await wiki('Races')).rows].slice(2)
  const found = []
  for (let i = 0; i < rows.length;) {
    const first = rows[i].cells[0]
    const subraces =
      first.colSpan === 2 ? [] : rows.slice(i, i + first.rowSpan).map((r, j) => text(r.cells[j ? 0 : 1]))
    found.push({ name: text(first), subraces })
    i += first.rowSpan
  }
  assert.deepEqual(found, races, 'Race or subrace drift')
  const names = [...table(await wiki('Feats')).querySelectorAll('tr > th:first-child')].map(text)
  for (const f of feats) assert(names.includes(f), 'Missing feat ' + f)
  const allowed = [...(await wiki('Backgrounds')).querySelectorAll('h2 .mw-headline')].map(text)
  assert.deepEqual(
    allowed.slice(0, allowed.indexOf('Removed and unused')).filter((s) => !s.includes('Dark Urge')),
    backgrounds,
  )
  const elf = (await wiki('Elf')).querySelector('.mw-parser-output')
  const links = [...elf.querySelectorAll('a')].map(text)
  for (const name of highCantrips) assert(links.includes(name), 'High Elf cantrip ' + name)
  const creation = text((await wiki('Character_creation')).querySelector('.mw-parser-output'))
  assert(
    creation.includes('27 points') && creation.includes('14 and 15 each cost two points'),
    'Point buy drift',
  )
  for (const [page, items] of Object.entries(ruleSources)) {
    const body = normalized(text((await wiki(page)).querySelector('.mw-parser-output')))
    for (const item of items) assert(body.includes(normalized(item)), page + ' missing ' + item)
  }
  console.log(
    'Checked races, backgrounds, point buy, class tables, feats, milestones and option names on bg3.wiki.',
  )
}

if (process.argv.includes('--live')) {
  console.log('Reading live wiki tables once per page before simulation…')
  await auditCatalog()
  console.log('Verified spell tables and option pools on', await checkSpellWiki(), 'pages.')
  console.log('Total distinct wiki pages checked:', pageCount())
}

const arg = (flag) => process.argv.find((s) => s.startsWith(flag + '='))?.split('=')[1]
const iterations = Number(arg('--parties') ?? 2500)
const start = Number(arg('--seed') ?? 0)
const fixedCount = arg('--count')
if (fixedCount !== undefined) assert(/^[0-4]$/.test(fixedCount), 'count must be 0 to 4')
assert(Number.isSafeInteger(iterations) && iterations > 0 && Number.isSafeInteger(start))
const seen = {
  lineages: new Set(),
  subclasses: new Set(),
  descriptions: new Set(),
  feats: new Set(),
  classes: new Set(),
}
for (let i = 0; i < iterations; i++) {
  const seed = (start + 4 * i) >>> 0
  const options = { count: Number(fixedCount ?? i % 5) }
  try {
    const party = rollParty(seed, options)
    assert.equal(new Set(party.map((c) => c.description)).size, party.length, 'Duplicate description')
    for (const c of party) {
      validate(c)
      seen.lineages.add(c.race)
      seen.descriptions.add(c.description)
      for (const k of c.classes) {
        seen.classes.add(k.name)
        if (k.subclass) seen.subclasses.add(classKey(k.name, k.subclass))
      }
      for (const line of c.steps.flatMap((s) => s.choices)) if (line.startsWith('Feat · ')) seen.feats.add(line)
    }
  } catch (error) {
    console.error('Failed party', { seed, options })
    throw error
  }
}
console.log(
  4 * iterations,
  'sheets validated. Observed',
  Object.fromEntries(Object.entries(seen).map(([k, s]) => [k, s.size])),
)
