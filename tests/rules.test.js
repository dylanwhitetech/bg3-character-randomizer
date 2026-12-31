import assert from 'node:assert/strict'
import test from 'node:test'
import { classes, feats, levelPicks, races } from '../src/rules.js'
import { ruleSources, styles } from '../src/ruleSources.js'
import { features } from '../src/features.js'
import { validateRuleChoices } from '../scripts/rule-check.js'

const roll = (name, subclass, extra) => levelPicks({ name, subclass, levels: 12, random: () => 0, ...extra })

function picks(plan, label) {
  return plan.flatMap((row, index) =>
    row
      .filter((line) => line.startsWith(label + ' · '))
      .flatMap((line) =>
        line
          .split(' · ')[1]
          .split(', ')
          .map((value) => ({ level: index + 1, value })),
      ),
  )
}

test('Patch 8 catalog uses class-qualified names and directly selectable subclasses', () => {
  assert.deepEqual(Object.fromEntries(classes.map((c) => [c.name, c.unlock])), {
    Barbarian: 3,
    Bard: 3,
    Cleric: 1,
    Druid: 2,
    Fighter: 3,
    Monk: 3,
    Paladin: 1,
    Ranger: 3,
    Rogue: 3,
    Sorcerer: 1,
    Warlock: 1,
    Wizard: 2,
  })
  const subclasses = classes.flatMap((c) => c.subclasses.map((s) => c.name + '/' + s))
  assert.equal(subclasses.length, 57)
  assert.equal(new Set(subclasses).size, 57)
  assert.ok(!subclasses.includes('Paladin/Oathbreaker'))
  assert.ok(subclasses.includes('Sorcerer/Wild Magic'))
  assert.ok(subclasses.includes('Barbarian/Wild Magic'))
  assert.equal(races.length, 11)
  assert.equal(new Set(races.flatMap((r) => (r.subraces.length ? r.subraces : r.name))).size, 31)
})

test('every class and subclass respects the feat schedule, even when cut short', () => {
  const sourceNames = new Set([...Object.values(ruleSources).flat(), ...feats])
  for (const { name, unlock, subclasses } of classes) {
    for (const subclass of subclasses) {
      const scheduled = [4, 8, 12]
      if (name === 'Fighter') scheduled.splice(1, 0, 6)
      if (name === 'Rogue') scheduled.splice(2, 0, 10)
      for (let levels = 1; levels <= 12; levels++) {
        const plan = roll(name, levels < unlock ? null : subclass, { levels })
        assert.equal(plan.length, levels)
        const grants = picks(plan, 'Feat')
        assert.deepEqual(
          grants.map((p) => p.level),
          scheduled.filter((level) => level <= levels),
        )
        assert.equal(new Set(grants.map((p) => p.value)).size, grants.length)
        for (const line of plan.flat()) {
          const [, values] = line.split(' · ')
          for (const value of values.split(', ')) assert.ok(sourceNames.has(value), line)
        }
      }
    }
  }
})

test('repeated choices are distinct and scheduled by class level', () => {
  const examples = [
    ['Barbarian', 'Wildheart', 'Animal aspect', [6, 10]],
    ['Fighter', 'Battle Master', 'Manoeuvres', [3, 3, 3, 7, 7, 10, 10]],
    ['Fighter', 'Arcane Archer', 'Arcane shots', [3, 3, 3, 7, 10]],
    ['Fighter', 'Champion', 'Fighting style', [1, 10]],
    ['Monk', 'Way of the Four Elements', 'Disciplines', [3, 3, 3, 6, 9, 11]],
    ['Ranger', 'Hunter', 'Favoured enemy', [1, 6, 10]],
    ['Ranger', 'Swarmkeeper', 'Natural explorer', [1, 6, 10]],
    ['Sorcerer', 'Wild Magic', 'Metamagic', [2, 2, 3, 10]],
    ['Warlock', 'The Great Old One', 'Invocations', [2, 2, 5, 7, 9, 12]],
  ]
  for (const [name, subclass, label, levels] of examples) {
    const results = picks(roll(name, subclass), label)
    assert.deepEqual(
      results.map((p) => p.level),
      levels,
      label,
    )
    assert.equal(new Set(results.map((p) => p.value)).size, levels.length, label)
  }
  // Re-selecting the same land at a new tier is legal.
  assert.deepEqual(
    picks(roll('Druid', 'Circle of the Land'), 'Land'),
    [3, 5, 7, 9].map((level) => ({ level, value: 'Arctic' })),
  )
})

test('early Metamagic, elemental disciplines and invocations never draw from higher tiers', () => {
  const end = { random: () => 0.999999 }
  assert.deepEqual(roll('Sorcerer', 'Shadow Magic', end)[1], ['Metamagic · Twinned Spell, Extended Spell'])
  assert.deepEqual(roll('Monk', 'Way of the Four Elements', end)[2], [
    'Disciplines · Water Whip, Touch of the Storm, Sweeping Cinder Strike',
  ])
  assert.deepEqual(roll('Warlock', 'The Archfey', end)[1], [
    'Invocations · Thief of Five Fates, Repelling Blast',
  ])
})

test('cleric deity respects drow restrictions across all domains', () => {
  for (const domain of classes.find((c) => c.name === 'Cleric').subclasses) {
    assert.deepEqual(roll('Cleric', domain, { race: 'Lolth-Sworn Drow' })[0], ['Deity · Lolth'])
    assert.notDeepEqual(roll('Cleric', domain, { race: 'Seldarine Drow' })[0], ['Deity · Lolth'])
  }
})

test('Rangers and Warlocks avoid redundant racial benefits', () => {
  for (const [race, type] of [
    ['Duergar', 'Poison'],
    ['Red Dragonborn', 'Fire'],
    ['Silver Dragonborn', 'Cold'],
  ]) {
    const plan = roll('Ranger', 'Hunter', { race, random: () => 0.99999 })
    assert.equal(picks(plan, 'Natural explorer').length, 3)
    assert.ok(!plan.flat().some((line) => line.endsWith('Wasteland Wanderer: ' + type)))
  }
  const plan = roll('Warlock', 'The Fiend', { race: 'Forest Gnome', random: () => 0.25 })
  assert.ok(!plan.flat().some((line) => line.includes('Beast Speech')))
})

test('four style-granting classes leave a legal pick for College of Swords in every order', () => {
  const party = [
    ['Paladin', 'Oath of the Crown', 2],
    ['Fighter', 'Champion', 4],
    ['Ranger', 'Hunter', 3],
    ['Bard', 'College of Swords', 3],
  ]
  function permutations(list) {
    if (!list.length) return [[]]
    return list.flatMap((item) => permutations(list.filter((x) => x !== item)).map((rest) => [item, ...rest]))
  }
  for (const order of permutations(party)) {
    for (const dexBased of [true, false]) {
      for (const value of [0, 0.3, 0.5, 0.75, 0.99999]) {
        const usedStyles = new Set()
        for (const [name, subclass, levels] of order) {
          const plan = roll(name, subclass, { levels, dexBased, usedStyles, random: () => value })
          const [style] = picks(plan, 'Fighting style')
          assert.ok(styles[name].includes(style.value))
        }
        assert.equal(usedStyles.size, 4)
      }
    }
  }
})

test('multiclass feat choices are shared, including Fighter 6', () => {
  const usedFeats = new Set()
  const fighter = roll('Fighter', 'Champion', { levels: 8, usedFeats })
  const wizard = roll('Wizard', 'Bladesinging', { levels: 4, usedFeats })
  const results = picks([...fighter, ...wizard], 'Feat')
  assert.deepEqual(
    results.map((p) => p.level),
    [4, 6, 8, 12],
  )
  assert.equal(new Set(results.map((p) => p.value)).size, 4)
})

test('automatic milestones are separate from player choices and use class levels', () => {
  assert.deepEqual(Object.keys(features).sort(), classes.map((c) => c.name).sort())
  assert.equal(features.Fighter[2], 'Action Surge')
  assert.equal(features.Fighter[11], 'Improved Extra Attack')
  assert.equal(features.Paladin[6], 'Aura of Protection')
  assert.equal(features.Rogue[11], 'Reliable Talent')
  assert.deepEqual(roll('Fighter', null, { levels: 2 })[1], [])
})

test('auditor rejects missing, early, duplicated, or misplaced options on a sheet', () => {
  const sheet = {
    seed: 123,
    classes: [{ name: 'Sorcerer', subclass: 'Wild Magic', levels: 3 }],
    steps: [
      { name: 'Sorcerer', classLevel: 1, choices: ['Subclass · Wild Magic'] },
      { name: 'Sorcerer', classLevel: 2, choices: ['Metamagic · Careful Spell, Twinned Spell'] },
      { name: 'Sorcerer', classLevel: 3, choices: ['Metamagic · Quickened Spell'] },
    ],
  }
  validateRuleChoices(sheet)
  sheet.steps[1].choices = []
  assert.throws(() => validateRuleChoices(sheet), /missing Metamagic/)
  sheet.steps[1].choices = ['Metamagic · Careful Spell, Quickened Spell']
  assert.throws(() => validateRuleChoices(sheet), /invalid Metamagic/)
  sheet.steps[1].choices = ['Metamagic · Careful Spell, Careful Spell']
  assert.throws(() => validateRuleChoices(sheet), /repeated Metamagic/)
  sheet.steps[1].choices = ['Fighting style · Defence']
  assert.throws(() => validateRuleChoices(sheet), /unexpected Fighting style/)
})
