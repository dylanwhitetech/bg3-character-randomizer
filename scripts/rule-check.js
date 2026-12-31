import assert from 'node:assert/strict'
import {
  ancestors,
  aspects,
  deities,
  disciplines,
  enemies,
  explorers,
  hearts,
  instruments,
  invocations,
  lands,
  manoeuvres,
  metamagic,
  pacts,
  prey,
  shots,
  styles,
  swarms,
  tactics,
} from '../src/ruleSources.js'

// This schedule is intentionally independent of levelPicks. Check each sheet's
// actual rows against the grants in docs/rules.md without replaying its seed.
// Each entry is [label, { classLevel: count }, pool or pool(level)].
const unlocked = (tiers) => (level) =>
  Object.entries(tiers).flatMap(([minimum, pool]) => (Number(minimum) <= level ? pool : []))
const byClass = {
  Bard: [['Instrument', { 1: 1 }, instruments]],
  Fighter: [['Fighting style', { 1: 1 }, styles.Fighter]],
  Paladin: [['Fighting style', { 2: 1 }, styles.Paladin]],
  Ranger: [
    ['Favoured enemy', { 1: 1, 6: 1, 10: 1 }, enemies],
    ['Natural explorer', { 1: 1, 6: 1, 10: 1 }, explorers],
    ['Fighting style', { 2: 1 }, styles.Ranger],
  ],
  Sorcerer: [['Metamagic', { 2: 2, 3: 1, 10: 1 }, unlocked(metamagic)]],
  Warlock: [
    ['Invocations', { 2: 2, 5: 1, 7: 1, 9: 1, 12: 1 }, unlocked(invocations)],
    ['Pact boon', { 3: 1 }, pacts],
  ],
}
const bySubclass = {
  Wildheart: [
    ['Bestial heart', { 3: 1 }, hearts],
    ['Animal aspect', { 6: 1, 10: 1 }, aspects],
  ],
  'College of Swords': [['Fighting style', { 3: 1 }, styles.Bard]],
  'Circle of the Land': [['Land', { 3: 1, 5: 1, 7: 1, 9: 1 }, lands]],
  Champion: [['Fighting style', { 10: 1 }, styles.Fighter]],
  'Arcane Archer': [['Arcane shots', { 3: 3, 7: 1, 10: 1 }, shots]],
  'Battle Master': [['Manoeuvres', { 3: 3, 7: 2, 10: 2 }, manoeuvres]],
  'Way of the Four Elements': [['Disciplines', { 3: 3, 6: 1, 9: 1, 11: 1 }, unlocked(disciplines)]],
  Hunter: [
    ["Hunter's prey", { 3: 1 }, prey],
    ['Defensive tactics', { 7: 1 }, tactics],
  ],
  Swarmkeeper: [['Swarm', { 3: 1 }, swarms]],
  'Draconic Bloodline': [['Draconic ancestry', { 1: 1 }, ancestors]],
}

// These other lines have their own checks in the audit.
const separate = new Set([
  'Feat',
  'Subclass',
  'Ancestry cantrip',
  'Domain',
  'Cantrip',
  'Cantrips',
  'Learn',
  'Any school',
  'Secret',
  'Arcanum',
])

export function validateRuleChoices(character) {
  const seen = new Set()
  const schedules = new Map()
  for (const { name, subclass } of character.classes) {
    const schedule = [...(byClass[name] ?? []), ...(bySubclass[subclass] ?? [])]
    if (name === 'Cleric') {
      const allowed = character.race === 'Lolth-Sworn Drow' ? ['Lolth'] : deities[subclass]
      schedule.push(['Deity', { 1: 1 }, allowed])
    }
    schedules.set(name, schedule)
  }

  for (const { name, classLevel, choices } of character.steps) {
    const where = `Seed ${character.seed} / ${name} ${classLevel}`
    const remaining = new Map()
    for (const [label, counts, pool] of schedules.get(name)) {
      if (counts[classLevel]) remaining.set(label, [counts[classLevel], pool])
    }
    for (const line of choices) {
      const [label, text] = line.split(' · ')
      if (separate.has(label)) continue
      assert(remaining.has(label), `${where} unexpected ${line}`)
      const [count, pool] = remaining.get(label)
      const allowed = typeof pool === 'function' ? pool(classLevel) : pool
      const values = text?.split(', ') ?? []
      assert.equal(values.length, count, `${where} incorrect count for ${label}`)
      for (const value of values) {
        assert(allowed.includes(value), `${where} invalid ${label} · ${value}`)
        const key = label + '/' + value
        assert(label === 'Land' || !seen.has(key), `${where} repeated ${key}`)
        seen.add(key)
        if (label === 'Invocations' && ['Agonising Blast', 'Repelling Blast'].includes(value)) {
          assert(
            character.steps.some(
              (step) =>
                step.name === 'Warlock' &&
                step.classLevel === 1 &&
                step.choices.some((s) => s.startsWith('Cantrips · ') && s.includes('Eldritch Blast')),
            ),
            `${where} ${value} without Eldritch Blast`,
          )
        }
      }
      remaining.delete(label)
    }
    assert.equal(remaining.size, 0, `${where} missing ${[...remaining.keys()].join(', ')}`)
  }
}
