import test from 'node:test'
import assert from 'node:assert/strict'
import { classes, races } from '../src/rules.js'
import { rollParty, rollCharacter, classKey } from '../src/generator.js'
import { validate } from '../scripts/validate.js'
import { readFileSync } from 'node:fs'

test('the guide example and previously saved rolls retain their titles and builds', () => {
  const options = { size: 1, count: 2, primary: 'Wizard', race: 'High Half-Elf' }
  const [example] = rollParty(3490, options)
  const [legacy] = rollParty(2376, { ...options, mode: 'combat' })
  const guide = readFileSync(new URL('../docs/fateforge-guide.md', import.meta.url), 'utf8')
  assert(guide.includes(example.title) && guide.includes(example.description))
  assert.equal(example.background, 'Folk Hero')
  assert.equal(legacy.background, 'Charlatan')
  for (const c of [example, legacy]) {
    assert.equal(c.title, 'Mind Weaver of the Reprisal')
    assert.deepEqual(
      c.classes.map((k) => [k.name, k.levels]),
      [
        ['Wizard', 10],
        ['Fighter', 2],
      ],
    )
    validate(c)
  }
})

test('party seed replays independently, with distinct descriptions and 1–4 members', () => {
  for (const size of [1, 2, 3, 4]) {
    const options = { size, count: size }
    const p = rollParty(1821, options)
    assert.deepEqual(p, rollParty(1821, options))
    assert.equal(p.length, size)
    assert.equal(new Set(p.map((c) => c.description)).size, size)
    assert.equal(new Set(p.map((c) => c.classes[0].name)).size, size)
    for (const c of p) {
      validate(c)
      assert.equal(c.classes.length, size)
    }
  }
  for (const size of [0, 5, 1.5]) assert.throws(() => rollParty(0, { size }))
})

test('every subclass can be selected in isolation, even for a full party', () => {
  const keys = classes.flatMap((c) => c.subclasses.map((s) => classKey(c.name, s)))
  for (const key of keys) {
    const excluded = keys.filter((k) => k !== key)
    const p = rollParty(22, { excluded })
    for (const c of p) {
      const k = c.classes[0]
      assert.equal(k.levels, 12)
      assert.equal(classKey(k.name, k.subclass), key)
      validate(c)
    }
    assert.throws(() => rollParty(22, { excluded, count: 2 }), /Enable at least/)
  }
})

test('lineage, primary class, and weight restrictions apply', () => {
  for (const r of races)
    for (const race of [r.name, ...r.subraces]) {
      const c = rollCharacter(999, { race, primary: 'Cleric', weights: [0, 0, 0] })
      assert.equal(c.ancestry, r.name)
      if (r.name !== race) assert.equal(c.race, race)
      assert.equal(c.classes[0].name, 'Cleric')
      validate(c)
    }
  const p = rollParty(13, { weights: [0, 0, 100] })
  for (const c of p) assert(['Paladin', 'Ranger'].includes(c.classes[0].name))
  assert.throws(() => rollParty(88, { weights: [0, 0, 0] }), /primary class/)
})

test('audit rejects bad timing, duplicates, race mismatches, stats and impossible spells', () => {
  for (const mutate of [
    (c) => c.steps[1].choices.push('Feat · Alert'),
    (c) => (c.steps[7].choices = [...c.steps[3].choices]),
    (c) => (c.steps[1].choices = []),
    (c) => c.steps[0].choices.push('Learn · Fireball'),
    (c) => (c.ancestry = 'Elf'),
    (c) => c.scores[0].value++,
    (c) => (c.steps[9].classLevel = 1),
    (c) => (c.classes[0].levels = 13),
  ]) {
    const c = rollCharacter(17, { count: 1, primary: 'Wizard', race: 'Human' })
    validate(c)
    mutate(c)
    assert.throws(() => validate(c))
  }
})

test('audit real party sheets across all supported class counts', () => {
  for (let i = 0; i < 250; i++) for (const c of rollParty(i * 4, { count: i % 5 })) validate(c)
})
