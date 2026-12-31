import assert from 'node:assert/strict'
import { classes, races, feats } from '../src/rules.js'
import { backgrounds, highCantrips } from '../src/generator.js'
import { verifySpellPicks } from './spells-wiki.js'
import { validateRuleChoices } from './rule-check.js'

export const featLevels = (name) =>
  [4, 8, 12, ...(name === 'Fighter' ? [6] : name === 'Rogue' ? [10] : [])].sort((a, b) => a - b)

export function validate(c) {
  const race = races.find((r) => r.name === c.ancestry)
  assert(
    race && (race.subraces.length ? race.subraces.includes(c.race) : c.race === c.ancestry),
    'Unknown race or subrace',
  )
  assert(backgrounds.includes(c.background))
  assert(c.title && c.challenge && ['combat', 'roleplay', 'gear'].includes(c.category))
  assert.equal(c.steps.length, 12)
  assert.deepEqual(
    c.scores.map((s) => s.name),
    ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'],
  )
  assert.deepEqual(c.scores.map((s) => s.bonus).sort(), [0, 0, 0, 0, 1, 2])
  assert.equal(
    c.scores.reduce((sum, s) => sum + [0, 1, 2, 3, 4, 5, 7, 9][s.value - s.bonus - 8], 0),
    27,
    'Point buy',
  )
  assert.equal(new Set(c.classes.map((k) => k.name)).size, c.classes.length)
  assert(c.classes.length >= 1 && c.classes.length <= 4)
  const used = new Set()
  let index = 0
  for (const k of c.classes) {
    const base = classes.find((b) => b.name === k.name)
    assert(base && Number.isInteger(k.levels) && k.levels > 0)
    assert(
      k.levels >= base.unlock ? base.subclasses.includes(k.subclass) : k.subclass === null,
      'Subclass mismatch',
    )
    const rows = c.steps.slice(index, index + k.levels)
    verifySpellPicks(
      k,
      rows.map((s) => s.choices),
    )
    for (const [i, step] of rows.entries()) {
      assert.equal(step.name, k.name)
      assert.equal(step.classLevel, i + 1)
      const selected = (label) =>
        step.choices.filter((p) => p.startsWith(label + ' · ')).map((p) => p.split(' · ')[1])
      const bonus = selected('Ancestry cantrip')
      assert.equal(bonus.length, Number(index === 0 && ['High Elf', 'High Half-Elf'].includes(c.race)))
      if (bonus.length) assert(highCantrips.includes(bonus[0]))
      assert.deepEqual(selected('Subclass'), i + 1 === base.unlock ? [k.subclass] : [])
      const picks = selected('Feat')
      assert.equal(picks.length, Number(featLevels(k.name).includes(i + 1)), 'Wrong feat level')
      for (const feat of picks) {
        assert(feats.includes(feat) && !used.has(feat), 'Invalid or duplicate feat: ' + feat)
        used.add(feat)
      }
      index++
    }
  }
  assert.equal(
    c.classes.reduce((sum, k) => sum + k.levels, 0),
    12,
  )
  validateRuleChoices(c)
}
