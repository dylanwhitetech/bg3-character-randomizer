import test from 'node:test'
import assert from 'node:assert/strict'
import { classes } from '../src/rules.js'
import { spellPicks } from '../src/spells.js'
import { verifySpellPicks } from '../scripts/spells-wiki.js'

const first = () => 0
const last = () => 0.999999
const middle = () => 0.5
const roll = (name, subclass, options = {}) =>
  spellPicks({
    name,
    subclass,
    levels: 12,
    random: first,
    ...options,
  })

test('check every class, subclass and level against the independent spell schedules', () => {
  for (const { name, unlock, subclasses } of classes) {
    for (let levels = 1; levels <= 12; levels++) {
      for (const subclass of levels < unlock ? [null] : subclasses) {
        for (const random of [first, middle, last]) {
          const choice = { name, subclass, levels, random }
          verifySpellPicks(choice, spellPicks(choice))
        }
      }
    }
  }
})

test('spell checks reject plausible mistakes on the rendered choice lines', () => {
  const options = { name: 'Fighter', subclass: 'Eldritch Knight', levels: 12, random: last }
  const rows = spellPicks(options)
  const check = () => verifySpellPicks(options, rows)
  rows[2][1] = 'Learn · Sleep, Magic Missile'
  assert.throws(check, /invalid Learn: Sleep/) // Wrong school
  rows[2][1] = 'Learn · Shield, Shield'
  assert.throws(check, /repeats Shield/)
  rows[2][1] = 'Learn · Shield, Shatter'
  assert.throws(check, /invalid Learn: Shatter/) // Correct school, too early
  rows[2][1] = 'Learn · Shield'
  assert.throws(check, /missing Learn/)
})

test('Warlock always has Eldritch Blast, learns one separate arcanum, and respects its patron', () => {
  const options = { name: 'Warlock', subclass: 'The Fiend', levels: 12, random: last }
  const rows = spellPicks(options)
  assert.match(rows[0][0], /Eldritch Blast/)
  assert.equal(rows[10].length, 2)
  assert.match(rows[10][1], /^Arcanum · /)
  rows[4] = ['Learn · Blink'] // Hexblade or Archfey
  assert.throws(() => verifySpellPicks(options, rows), /invalid Learn: Blink/)
})

test('free subclass grants do not consume regular picks', () => {
  const excluded = [
    ['Druid', 'Circle of the Stars', 'Guidance'],
    ['Cleric', 'Light Domain', 'Light'],
    ['Rogue', 'Arcane Trickster', 'Mage Hand'],
    ['Wizard', 'Necromancy School', 'Animate Dead'],
    ['Sorcerer', 'Shadow Magic', 'Darkness'],
    ['Sorcerer', 'Storm Sorcery', 'Thunderwave'],
    ['Sorcerer', 'Draconic Bloodline', 'Mage Armour'],
  ]
  for (const [name, sub, grant] of excluded) {
    for (const random of [first, middle, last]) {
      const chosen = roll(name, sub, { random })
        .flat()
        .flatMap((line) => line.split(' · ')[1].split(', '))
      assert(!chosen.includes(grant), `${sub} spent a choice on ${grant}`)
    }
  }
})

test('mixed casters prefer new spells over racial and previous choices', () => {
  const known = new Set(['Mage Hand'])
  const wizard = roll('Wizard', 'Abjuration School', { known, levels: 8 })
  const sorcerer = roll('Sorcerer', 'Wild Magic', { known, levels: 4 })
  const choices = [...wizard, ...sorcerer].flat().flatMap((line) => line.split(' · ')[1].split(', '))
  assert.equal(known.size, choices.length + 1)
  assert(!choices.includes('Mage Hand'))
  assert(!sorcerer.flat().some((line) => line.includes('Fireball')))
})

test('a Wizard leaves restricted spells available for a later Arcane Trickster', () => {
  const path = [
    { name: 'Wizard', subclass: 'Illusion School', levels: 8 },
    { name: 'Rogue', subclass: 'Arcane Trickster', levels: 4 },
  ]
  const known = new Set()
  const rows = path.flatMap((part) => spellPicks({ ...part, random: first, known, path }))
  const names = rows.flat().flatMap((line) => line.split(' · ')[1].split(', '))
  assert.equal(new Set(names).size, names.length)
  assert(rows[10].some((line) => line.startsWith('Any school · '))) // Wizard 8 + Rogue 3
})

test('invocations, pacts and dragon ancestry reserve their grants', () => {
  const known = new Set()
  const warlock = roll('Warlock', 'The Great Old One', {
    known,
    random: last,
    picks: [['Invocations · Sign of Ill Omen, Mire the Mind'], ['Pact boon · Pact of the Tome']],
  })
  const sorcerer = roll('Sorcerer', 'Draconic Bloodline', {
    known,
    picks: [['Draconic ancestry · Red']],
    levels: 2,
  })
  assert.doesNotMatch(warlock.flat().join(', '), /Bestow Curse|Slow/)
  assert.doesNotMatch(sorcerer.flat().join(', '), /Burning Hands/)
  for (const spell of ['Burning Hands', 'Guidance', 'Haste', 'Bestow Curse', 'Slow']) assert(known.has(spell))
})
