import assert from 'node:assert/strict'
import { wiki } from './wiki.js'
import { bonusCantrips, dragonSpells, expanded, secrets, spellLists } from '../src/spell-data.js'

// Cumulative counts transcribed independently from each class progression
// table, excluding automatically learned spells and separate feature choices.
const none = Array(12).fill(0)
const full = [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6]
const third = [0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2]
const progression = {
  // [cantrips, leveled spells, highest spell level]
  Wizard: [[3, 3, 3, 4, 4, 4, 4, 4, 4, 5, 5, 5], [6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28], full],
  Bard: [[2, 2, 2, 3, 3, 3, 3, 3, 3, 4, 4, 4], [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], full],
  Cleric: [[3, 3, 3, 4, 4, 4, 4, 4, 4, 5, 5, 5], none, full],
  Druid: [[2, 2, 2, 3, 3, 3, 3, 3, 3, 4, 4, 4], none, full],
  Ranger: [none, [0, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7], [0, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3]],
  Sorcerer: [[4, 4, 4, 5, 5, 5, 5, 5, 5, 6, 6, 6], [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], full],
  Warlock: [
    [2, 2, 2, 3, 3, 3, 3, 3, 3, 4, 4, 4],
    [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
    [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 5, 5],
  ],
  'Arcane Trickster': [[0, 0, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3], [0, 0, 3, 4, 4, 4, 5, 6, 6, 7, 8, 8], third],
  'Eldritch Knight': [[0, 0, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3], [0, 0, 3, 4, 4, 4, 6, 7, 7, 8, 9, 9], third],
}

const choice = /^(Cantrips?|Domain|Learn|Any school|Secret|Arcanum) · (.+)$/

// Check actual character sheet strings, including level, list, multiplicity,
// extra subclass picks and restricted schools. Ignore non-spell choices.
export function verifySpellPicks({ name, subclass, levels }, rows) {
  const key = progression[name] ? name : subclass
  const [cantrips, spells, tier] = progression[key] ?? [none, none, none]
  const list = spellLists[key] ?? []
  const seen = new Set()
  assert.equal(rows.length, levels, `${name} spell row count`)
  for (const [i, row] of rows.entries()) {
    const level = i + 1
    const context = `${subclass ?? name} ${level}`
    const flexible = ['Arcane Trickster', 'Eldritch Knight'].includes(key) && [3, 8].includes(level)
    const land = subclass === 'Circle of the Land' && level === 2
    const archer = subclass === 'Arcane Archer' && level === 3
    const lore = subclass === 'College of Lore' && level === 6
    const counts = {
      Cantrip: cantrips[i] - (cantrips[i - 1] ?? 0) + Number(land || archer),
      Learn: spells[i] - (spells[i - 1] ?? 0) - Number(flexible),
      'Any school': Number(flexible),
      Domain: Number(name === 'Cleric' && level === 1 && !!bonusCantrips[subclass]),
      Secret: lore || (name === 'Bard' && level === 10) ? 2 : 0,
      Arcanum: Number(name === 'Warlock' && level === 11),
    }
    for (const line of row) {
      const match = choice.exec(line)
      if (!match) continue
      const kind = match[1] === 'Cantrips' ? 'Cantrip' : match[1]
      for (const pick of match[2].split(', ')) {
        assert(--counts[kind] >= 0, `${context} unexpected ${kind}: ${pick}`)
        assert(!seen.has(pick), `${context} repeats ${pick}`)
        seen.add(pick)
        let pool
        switch (kind) {
          case 'Cantrip':
            pool = archer ? bonusCantrips[subclass] : list[0]
            break
          case 'Domain':
            pool = bonusCantrips[subclass]
            break
          case 'Secret':
            pool = secrets[tier[i]]
            break
          case 'Arcanum':
            pool = list[6]
            break
          case 'Any school':
            pool = spellLists.Wizard.slice(1, tier[i] + 1).flat()
            break
          case 'Learn':
            pool = list.slice(1, tier[i] + 1).flat()
            if (expanded[subclass]) pool.push(...expanded[subclass].slice(1, tier[i] + 1).flat())
        }
        assert(pool?.includes(pick), `${context} invalid ${kind}: ${pick}`)
      }
    }
    if (name === 'Warlock' && level === 1) assert(seen.has('Eldritch Blast'), 'Warlock missing Eldritch Blast')
    for (const [kind, missing] of Object.entries(counts)) {
      assert.equal(missing, 0, `${context} missing ${kind}`)
    }
  }
}

const text = (el) => el.textContent.trim().replace(/\s+/g, ' ')
const linkLabels = (el) => [...el.querySelectorAll('a')].map(text).filter(Boolean)

function checkTable(name, document) {
  const rows = [...document.querySelector('table.wikitable').rows]
  const headers = [...rows[1].cells].map(text)
  const cantrips = headers.findIndex((h) => /^Cantrips known$/i.test(h))
  const spells = headers.findIndex((h) => /^Spells (known|learned)$/i.test(h))
  const start = headers.indexOf('1st')
  assert(start > 0, `${name} missing spell slots`)
  const actual = [[], [], []]
  // Some of the wiki's progression cells span multiple class levels.
  const grid = rows.map(() => [])
  for (let i = 2; i < rows.length; i++) {
    const row = grid[i]
    let column = 0
    for (const cell of rows[i].cells) {
      while (row[column] !== undefined) column++
      for (let n = 0; n < cell.rowSpan; n++) grid[i + n][column] = text(cell)
      column++
    }
    const level = parseInt(row[0], 10)
    const n = (value) => parseInt(value?.replace(/^Mage Hand\s*\+\s*/, ''), 10) || 0
    actual[0][level - 1] = n(row[cantrips])
    actual[1][level - 1] = n(row[spells])
    actual[2][level - 1] = row.slice(start).findLastIndex((value) => n(value) > 0) + 1
  }
  if (['Arcane Trickster', 'Eldritch Knight'].includes(name)) {
    for (const values of actual) values.fill(0, 0, 2)
  }
  assert.deepEqual(actual, progression[name], `${name} progression drift`)
}

function checkExpanded(document) {
  const tables = [...document.querySelectorAll('table.wikitable')].filter((t) =>
    t.previousElementSibling?.textContent.includes('Expanded Spell List'),
  )
  assert.equal(tables.length, 5, 'Warlock expanded spell lists')
  for (const [patron, spells] of Object.entries(expanded)) {
    tables.forEach((table, i) => {
      const column = [...table.rows[0].cells].findIndex((cell) => text(cell) === patron)
      const actual = linkLabels(table.rows[1].cells[column])
      for (const spell of spells[i + 1]) assert(actual.includes(spell), `${patron} ${i + 1}: ${spell}`)
    })
  }
}

// Live verification is intentionally read-only. A changed page or data mismatch
// must be reviewed before updating the checked-in spell catalogue.
export async function checkSpellWiki() {
  const pages = new Set()
  async function read(name) {
    const slug = name.replaceAll(' ', '_')
    pages.add(slug)
    return wiki(slug)
  }
  for (const [key, expected] of Object.entries(spellLists)) {
    const document = await read(key)
    checkTable(key, document)
    if (key === 'Warlock') checkExpanded(document)
    if (key === 'Cleric') {
      const rows = [...document.querySelectorAll('table.wikitable tr')]
      const domain = rows.find((r) => text(r.cells[0]) === 'Nature')
      const labels = linkLabels(domain.cells[2])
      for (const spell of bonusCantrips['Nature Domain']) assert(labels.includes(spell), spell)
    }
    const list = await read(`List of ${key} spells`)
    const actual = expected.map(() => [])
    for (const row of list.querySelectorAll('table.wikitable tr')) {
      if (!row.querySelector('td')) continue
      const raw = text(row.cells[1])
      const level = raw === 'C' ? 0 : Number(raw)
      if (level && (key === 'Druid' || key === 'Cleric')) continue
      assert(actual[level], `${key} unknown spell level ${raw}`)
      actual[level].push(text(row.cells[0]).replace(/ \((spell|cantrip)\)$/, ''))
    }
    assert.deepEqual(
      actual.map((a) => a.sort()),
      expected.map((a) => [...a].sort()),
      `${key} spell list drift`,
    )
  }
  const bard = await read('Magical Secrets')
  for (const [level, pool] of Object.entries(secrets)) {
    const heading = [...bard.querySelectorAll('h4')].find((h) => text(h).startsWith(`Level ${level} Spells`))
    assert.deepEqual(linkLabels(heading.nextElementSibling).sort(), [...pool].sort(), 'Magical Secrets drift')
  }
  const dragons = await read('Draconic Bloodline')
  const ancestrySpells = [...dragons.querySelector('table.wikitable').rows]
    .slice(1)
    .map((row) => [text(row.cells[0]), text(row.cells[3]).replace(/\s*\*$/, '')])
  assert.deepEqual(Object.fromEntries(ancestrySpells), dragonSpells, 'Draconic ancestry grant drift')
  for (const [key, pool] of Object.entries({
    'Arcane Archer': bonusCantrips['Arcane Archer'],
    'Death Domain': bonusCantrips['Death Domain'],
    'Nature Domain': ['Druid spell list'],
    'Circle of the Land': spellLists.Druid[0],
  })) {
    const links = linkLabels((await read(key)).querySelector('.mw-parser-output'))
    for (const entry of pool) assert(links.includes(entry), `${key} missing ${entry}`)
  }
  return pages.size
}
