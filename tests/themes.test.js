import test from 'node:test'
import assert from 'node:assert/strict'
import { classes, races } from '../src/rules.js'
import { rollParty, rollCharacter } from '../src/generator.js'
import { quirksFor, themeFor, titleFor } from '../src/themes.js'
import { suffixes, titleWords } from '../src/titleWords.js'
import { combat } from '../src/quirks/combat.js'

const paths = classes.flatMap(({ name, subclasses }) =>
  subclasses.map((subclass) => ({ name, subclass, levels: 12 })),
)
const giant = paths.find((p) => p.subclass === 'Giant')
const sequence = (...numbers) => () => numbers.shift() ?? 0

test('the Giant in the architecture walkthrough rolls the original screenshot title and line', () => {
  const [c] = rollParty(924, { size: 1, count: 1, primary: 'Barbarian' })
  assert.deepEqual(c.classes, [giant])
  assert.equal(c.title, 'Nudist Storm Berserker')
  assert.equal(c.description, 'Go into battle wearing nothing but a grin. Armor just slows you down.')
})

test('all 500 distinct prefix and line pairs appear in real rolls, with no repeated title words', () => {
  const pairs = new Map()
  for (let seed = 0; seed < 15000; seed++) {
    const { title, description } = rollCharacter(seed)
    const words = title.split(' ')
    assert.match(title, /^\S+( \S+){2,3}$/)
    assert.equal(new Set(words).size, words.length, title)
    assert(title.length <= 41, title)
    assert(description.length > 0 && description.length <= 175)
    assert.doesNotMatch(title + description, /[<>]/)
    if (pairs.has(words[0])) assert.equal(pairs.get(words[0]), description)
    pairs.set(words[0], description)
  }
  assert.equal(pairs.size, 500)
  assert.equal(new Set(pairs.values()).size, 500)
})

test('Nudist and everyday antics are open to every subclass, ancestry quirks follow subraces', () => {
  assert.equal(quirksFor([], '').shared.length, 277)
  for (const c of paths) {
    const { shared } = quirksFor([c], 'Human')
    assert(shared.some(([word]) => word === 'Nudist'))
    assert(!shared.includes(combat.throwing[0]))
  }
  for (const { name, subraces } of races) {
    const { personal } = quirksFor([], name)
    assert.equal(personal.length, 1)
    for (const subrace of subraces) assert.deepEqual(quirksFor([], subrace).personal, personal)
  }
})

test('signature names from the example cards remain possible across classes and styles', () => {
  const examples = [
    ['Lonewolf', ['Way of the Open Hand'], 'Lonewolf Lotus Fist Skirmisher'],
    ['Heroic', ['Bladesinging'], 'Heroic Grimoire Arcanist Spellweaver'],
    ['Raiding', ['Oath of Devotion', null, 'Life Domain'], 'Raiding Radiance Templar Spellblade'],
  ]
  for (const [word, subclasses, expected] of examples) {
    const path = subclasses.map((subclass, i) => ({
      ...(subclass ? paths.find((p) => p.subclass === subclass) : { name: 'Fighter', subclass: null }),
      levels: subclasses.length === 1 ? 12 : [5, 2, 5][i],
    }))
    const { shared } = quirksFor(path, 'Human')
    const index = shared.findIndex(([prefix]) => prefix === word)
    assert(index >= 0)
    const random = sequence(0.9, (index + 0.5) / shared.length, 0.9, 0, 0)
    assert.equal(themeFor({ classes: path, race: 'Human', random }).title, expected)
  }
})

test('only unlocked abilities and subclasses supply personal quirks', () => {
  const fighter = (levels) =>
    quirksFor([{ name: 'Fighter', levels, subclass: null }]).personal
      .map(([, line]) => line)
      .join(' ')
  assert.doesNotMatch(fighter(1), /Action Surge/)
  assert.match(fighter(2), /Action Surge/)
  assert.doesNotMatch(fighter(2), /arrow/)
})

function groups(path, { spells, styles, feats } = {}) {
  const { matched } = quirksFor(path, 'Human', {
    known: new Set(spells), styles: new Set(styles), feats: new Set(feats),
  })
  assert.equal(new Set(matched.map(([word]) => word)).size, matched.length)
  return Object.keys(combat).filter((tag) => matched.includes(combat[tag][0])).sort()
}

test('combat prompts follow training, weapon choices and spells from the whole build', () => {
  const path = (sub) => [paths.find((c) => c.subclass === sub)]
  assert.deepEqual(groups([giant]), ['melee', 'throwing'])
  assert.deepEqual(groups(path('Hunter'), { styles: ['Archery'] }), ['magic', 'ranged'])
  assert.deepEqual(groups(path('Assassin')), ['stealth'])
  assert.deepEqual(groups(path('Assassin'), { feats: ['Sharpshooter'] }), ['ranged', 'stealth'])
  assert.deepEqual(groups(path('Way of the Open Hand')), ['unarmed'])
  assert.deepEqual(groups([giant], { spells: ['Bone Chill'] }), ['melee', 'throwing'])
  assert.deepEqual(groups(path('Bladesinging'), { spells: ['Fireball', 'Chromatic Orb'] }),
    ['cold', 'fire', 'lightning', 'magic', 'melee'])
  assert.deepEqual(groups([{ ...giant, levels: 11 }, { name: 'Paladin', levels: 1 }]),
    ['healing', 'melee', 'throwing'])
  assert.deepEqual(groups([{ name: 'Bard', levels: 1 }], { spells: ['Healing Word'] }),
    ['healing', 'magic', 'performance'])
  assert(groups(path('Beast Master')).includes('summoning'))
  assert(groups(path('Thief'), { spells: ['Find Familiar'] }).includes('summoning'))
})

test('the reviewed party keeps the sorcery line and ties the other hooks to the builds', () => {
  const [hunter, assassin, sorcerer, monk] = rollParty(3528698803)
  assert.match(hunter.description, /your bow/)
  assert.match(assassin.description, /sentry/)
  assert.equal(sorcerer.title, 'Extravagant Ash Savant Spellblade')
  assert.equal(sorcerer.description, 'Spend your sorcery points like somebody else is paying for them.')
  assert.match(monk.description, /first punch/)
  for (const c of [hunter, assassin, monk]) assert.equal(c.title.split(' ').length, 3)
  const hasPoints = (levels) => quirksFor([{ name: 'Sorcerer', levels, subclass: 'Wild Magic' }])
    .personal.some(([word]) => word === 'Extravagant')
  assert(!hasPoints(1))
  assert(hasPoints(2))
})

test('every class has 12 motifs and 10 roles, and each style has 12 optional endings', () => {
  for (const { name } of classes) {
    const { motifs, roles } = titleWords[name]
    assert.equal(new Set(motifs).size, 12)
    assert.equal(new Set(roles).size, 10)
  }
  for (const group of ['martial', 'caster', 'hybrid']) assert.equal(new Set(suffixes[group]).size, 12)
})

test('a Human Giant exceeds the original 36,036 titles even before optional endings', () => {
  const { personal, matched, shared } = quirksFor([giant], 'Human')
  const titles = new Set()
  for (const [word] of [...personal, ...matched, ...shared]) {
    for (let m = 0; m < 12; m++) {
      for (let r = 0; r < 10; r++) {
        const title = titleFor(word, [giant], sequence(0, (m + 0.5) / 12, (r + 0.5) / 10, 0.99))
        assert.equal(title.split(' ').length, 3)
        assert(title.length <= 41)
        titles.add(title)
      }
    }
  }
  assert(titles.size > 36036)
})

test('multiclass titles can borrow a motif while keeping the primary role and quirk', () => {
  const path = [{ ...giant, levels: 9 }, { name: 'Ranger', subclass: 'Hunter', levels: 3 }]
  const draw = (source) => themeFor({ classes: path, race: 'Human', random: sequence(0, 0, source, 0.9, 0.9) })
  const a = draw(0)
  const b = draw(0.9)
  assert.equal(a.title, 'Ballistic Trail Berserker')
  assert.equal(b.title, 'Ballistic Storm Berserker')
  assert.equal(a.description, b.description)
  assert.match(a.description, /javelin/)
})

test('a party of identical subclasses skips used descriptions in every pool', () => {
  for (const main of paths) {
    for (const roll of [0, 0.5, 0.99]) {
      const usedDescriptions = new Set()
      const titles = new Set()
      for (let i = 0; i < 4; i++) {
        const result = themeFor({ classes: [main], race: 'Human', random: sequence(roll), usedDescriptions })
        usedDescriptions.add(result.description)
        titles.add(result.title)
      }
      assert.equal(usedDescriptions.size, 4)
      assert.equal(titles.size, 4)
    }
  }
})
