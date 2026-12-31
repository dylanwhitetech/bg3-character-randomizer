import test from 'node:test'
import assert from 'node:assert/strict'
import { classes, races } from '../src/rules.js'
import { rollParty } from '../src/generator.js'
import { quirksFor, themeFor } from '../src/themes.js'

const paths = classes.flatMap(({ name, subclasses }) =>
  subclasses.map((subclass) => ({ name, subclass, levels: 12 })),
)

function draw(path, rolls, usedDescriptions = new Set()) {
  const result = themeFor({ classes: path, race: 'Human', random: () => rolls.shift() ?? 0, usedDescriptions })
  assert.match(result.title, /^\S+( \S+){2,3}$/)
  assert(result.title.length <= 41)
  assert(result.description.length > 0 && result.description.length <= 175)
  assert.deepEqual(Object.keys(result).sort(), ['description', 'title'])
  return result
}

test('the screenshot example is reachable through normal party generation', () => {
  const [c] = rollParty(105, { size: 1, count: 1, primary: 'Barbarian' })
  assert.deepEqual(c.classes, [{ name: 'Barbarian', levels: 12, subclass: 'Giant' }])
  assert.equal(c.title, 'Nudist Storm Berserker')
  assert.equal(c.description, 'Refuse to wear armor or clothes - it only slows you down!')
})

test('each quirk has a unique prefix and line, including both Wild Magic subclasses', () => {
  const pairs = new Map()
  const check = (word, line) => {
    if (pairs.has(word)) assert.equal(pairs.get(word), line)
    pairs.set(word, line)
  }
  for (const c of paths) {
    const pool = quirksFor([c], 'Human')
    for (const [i, [word, line]] of pool.entries()) {
      const result = draw([c], [0, (i + 0.5) / pool.length])
      assert.equal(result.title.split(' ')[0], word)
      assert.equal(result.description, line)
      check(word, line)
    }
    for (let i = 0; i < 36; i++) {
      const result = draw([c], [0.99, (i + 0.5) / 36])
      check(result.title.split(' ')[0], result.description)
    }
  }
  for (const { name, subraces } of races) {
    const [pair] = quirksFor([], name)
    check(...pair)
    for (const subrace of subraces) assert.deepEqual(quirksFor([], subrace), [pair])
  }
  assert.equal(pairs.size, 140)
  assert.equal(new Set(pairs.values()).size, 140)
})

test('only unlocked abilities and subclasses supply quirks', () => {
  const fighter = (levels) =>
    quirksFor([{ name: 'Fighter', levels, subclass: null }])
      .map(([, line]) => line)
      .join(' ')
  assert.doesNotMatch(fighter(1), /Action Surge/)
  assert.match(fighter(2), /Action Surge/)
  assert.doesNotMatch(fighter(2), /arrow/)
})

test('class mix changes title words, while the quirk stays paired with its line', () => {
  const main = { name: 'Barbarian', subclass: 'Giant', levels: 9 }
  const ranger = { name: 'Ranger', subclass: 'Hunter', levels: 3 }
  const a = draw([main, ranger], [0, 0, 0, 0.9])
  const b = draw([main, ranger], [0, 0, 0.9, 0.9])
  assert.equal(a.title, 'Ballistic Trail Berserker')
  assert.equal(b.title, 'Ballistic Storm Berserker')
  assert.equal(a.description, b.description)
  assert.match(a.description, /Force \+ Piercing/)
})

test('a party of identical subclasses still gets four distinct titles and lines', () => {
  for (const main of paths) {
    const used = new Set()
    const titles = new Set()
    for (let i = 0; i < 4; i++) {
      const result = draw([main], [], used)
      used.add(result.description)
      titles.add(result.title)
    }
    assert.equal(used.size, 4)
    assert.equal(titles.size, 4)
  }
})
