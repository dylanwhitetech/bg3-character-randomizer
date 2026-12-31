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
  assert.match(result.title, /^\S+( \S+){1,4}$/)
  assert.ok(result.title.length < 42, result.title)
  assert.ok(result.description.length <= 175, result.description)
  assert.doesNotMatch(result.description, /\byou(r|rs|rself)?\b/i)
  assert.match(result.description, /^[^.!?]+[.!?]( [^.!?]+[.!?])?”?$/)
  return result
}

test('every subclass contributes a distinct title and a signature description', () => {
  const titles = new Set()
  const descriptions = new Set()
  for (const main of paths) {
    const personal = new Set()
    titles.add(draw(main, 'gear', 1 - Number.EPSILON, 0).title)
    for (const mode of modes) {
      for (let i = 0; i < 12; i++) {
        personal.add(draw(main, mode, 0, i / 12).description)
      }
    }
    // Three class descriptions, one subclass description and one ancestry description.
    assert.equal(personal.size, 5, main.name + '/' + main.subclass)
    for (const description of personal) descriptions.add(description)
  }
  assert.equal(titles.size, paths.length)
  assert.equal(descriptions.size, paths.length + 3 * classes.length + 1)
})

test('every ancestry has a distinct roleplay description shared across its subraces', () => {
  const descriptions = new Set()
  for (const { name, subraces } of races) {
    const description = draw(paths[0], 'roleplay', 0, 0.99, name).description
    descriptions.add(description)
    for (const subrace of subraces) {
      assert.equal(draw(paths[0], 'roleplay', 0, 0.99, subrace).description, description)
    }
  }
  assert.equal(descriptions.size, races.length)
})

test('class-level requirements apply to dips and unrelated classes cannot contribute descriptions', () => {
  const drawCombat = (levels) => {
    const classes = [
      { name: 'Rogue', subclass: 'Thief', levels: 12 - levels },
      { name: 'Fighter', subclass: null, levels },
    ]
    const rolls = [0, 0.99]
    return themeFor({ classes, random: () => rolls.shift(), mode: 'combat' })
  }
  assert.doesNotMatch(drawCombat(1).description, /fencing master/)
  assert.match(drawCombat(2).description, /fencing master/)
  assert.match(drawCombat(2).title, /^Rooftop Fox /)
})

test('even identical builds can roll four distinct descriptions in each mode', () => {
  for (const main of paths) {
    for (const mode of [...modes, 'mixed']) {
      const descriptions = new Set()
      const titles = new Set()
      for (let i = 0; i < 4; i++) {
        const result = themeFor({
          classes: [main],
          race: 'Duergar',
          random: () => 0,
          mode,
          usedDescriptions: descriptions,
        })
        descriptions.add(result.description)
        titles.add(result.title)
      }
      assert.equal(descriptions.size, 4)
      assert.equal(titles.size, 4)
    }
  }
})

test('open descriptions fit every subclass title and each has a dedicated epithet', () => {
  const descriptions = new Map()
  for (const main of paths) {
    for (const mode of modes) {
      for (let i = 0; i < 12; i++) {
        const { description, title } = draw(main, mode, 0.99, i / 12)
        descriptions.set(description, title.split(' of ')[1])
      }
    }
  }
  assert.equal(descriptions.size, 36)
  assert.equal(new Set(descriptions.values()).size, 36)
})
