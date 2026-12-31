import test from 'node:test'
import assert from 'node:assert/strict'
import { classes, races } from '../src/rules.js'
import { themeFor } from '../src/themes.js'

const modes = ['combat', 'roleplay', 'gear']
const paths = classes.flatMap(({ name, unlock, subclasses }) =>
  subclasses.map((subclass) => ({ name, subclass, levels: Math.max(unlock, 2) })),
)

// Control both draws to exercise every branch of a single-class roll.
function draw(main, mode, pool, index, race = 'Human') {
  const rolls = [pool, index]
  const result = themeFor({ classes: [main], race, mode, random: () => rolls.shift() })
  assert.equal(result.category, mode)
  assert.match(result.title, /^\S+( \S+){1,4}$/)
  assert.ok(result.title.length < 42, result.title)
  assert.ok(result.challenge.length <= 175, result.challenge)
  assert.match(result.challenge, /^[^.!?]+[.!?]( [^.!?]+[.!?])?$/)
  return result
}

test('every subclass contributes a distinct title and a signature challenge', () => {
  const titles = new Set()
  const challenges = new Set()
  for (const main of paths) {
    const personal = new Set()
    titles.add(draw(main, 'gear', 1 - Number.EPSILON, 0).title)
    for (const mode of modes) {
      for (let i = 0; i < 12; i++) {
        personal.add(draw(main, mode, 0, i / 12).challenge)
      }
    }
    // Three class prompts, one subclass prompt and one ancestry prompt.
    assert.equal(personal.size, 5, main.name + '/' + main.subclass)
    for (const challenge of personal) challenges.add(challenge)
  }
  assert.equal(titles.size, paths.length)
  assert.equal(challenges.size, paths.length + 3 * classes.length + 1)
})

test('every ancestry has a distinct roleplay prompt shared across its subraces', () => {
  const prompts = new Set()
  for (const { name, subraces } of races) {
    const prompt = draw(paths[0], 'roleplay', 0, 0.99, name).challenge
    prompts.add(prompt)
    for (const subrace of subraces) {
      assert.equal(draw(paths[0], 'roleplay', 0, 0.99, subrace).challenge, prompt)
    }
  }
  assert.equal(prompts.size, races.length)
})

test('class-level requirements apply to dips and unrelated classes cannot contribute prompts', () => {
  const drawCombat = (levels) => {
    const classes = [
      { name: 'Rogue', subclass: 'Thief', levels: 12 - levels },
      { name: 'Fighter', subclass: null, levels },
    ]
    const rolls = [0, 0.99]
    return themeFor({ classes, random: () => rolls.shift(), mode: 'combat' })
  }
  assert.doesNotMatch(drawCombat(1).challenge, /Action Surge/)
  assert.match(drawCombat(2).challenge, /Action Surge/)
  assert.match(drawCombat(2).title, /^Rooftop Fox /)
})

test('even identical builds can roll four distinct challenges in each mode', () => {
  for (const main of paths) {
    for (const mode of [...modes, 'mixed']) {
      const challenges = new Set()
      const titles = new Set()
      for (let i = 0; i < 4; i++) {
        const result = themeFor({
          classes: [main],
          race: 'Duergar',
          random: () => 0,
          mode,
          excludeChallenges: challenges,
        })
        assert.ok(modes.includes(result.category))
        challenges.add(result.challenge)
        titles.add(result.title)
      }
      assert.equal(challenges.size, 4)
      assert.equal(titles.size, 4)
    }
  }
})

test('open challenges fit every subclass title and each has a dedicated epithet', () => {
  const prompts = new Map()
  for (const main of paths) {
    for (const mode of modes) {
      for (let i = 0; i < 12; i++) {
        const { challenge, title } = draw(main, mode, 0.99, i / 12)
        prompts.set(challenge, title.split(' of ')[1])
      }
    }
  }
  assert.equal(prompts.size, 36)
  assert.equal(new Set(prompts.values()).size, 36)
})
