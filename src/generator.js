import { classes, races, levelPicks } from './rules.js'
import { spellPicks } from './spells.js'
import { themeFor } from './themes.js'

export const backgrounds = [
  'Acolyte',
  'Charlatan',
  'Criminal',
  'Entertainer',
  'Folk Hero',
  'Guild Artisan',
  'Noble',
  'Outlander',
  'Sage',
  'Soldier',
  'Urchin',
]
export const highCantrips = ['Light', 'Minor Illusion', 'Blade Ward', 'Friends', 'Mage Hand']
const racialSpells = {
  Drow: ['Dancing Lights', 'Faerie Fire', 'Darkness'],
  'Forest Gnome': ['Speak with Animals'],
  'Asmodeus Tiefling': ['Produce Flame', 'Hellish Rebuke', 'Darkness'],
  'Mephistopheles Tiefling': ['Mage Hand', 'Burning Hands', 'Flame Blade'],
  'Zariel Tiefling': ['Thaumaturgy', 'Searing Smite', 'Branding Smite'],
  Githyanki: ['Mage Hand', 'Enhance Leap', 'Misty Step'],
  Duergar: ['Enlarge', 'Invisibility'],
}
export const defaults = {
  size: 4,
  count: 0,
  race: '',
  primary: '',
  weights: [25, 35, 40],
  excluded: [],
}
export const classKey = (name, sub) => name + '/' + sub
const martial = new Set(['Barbarian', 'Fighter', 'Monk', 'Rogue'])
const hybrid = new Set(['Paladin', 'Ranger'])
const kind = (name) => (martial.has(name) ? 0 : hybrid.has(name) ? 2 : 1)
const pick = (list, random) => list[Math.floor(random() * list.length)]

// Mulberry32. Each party member has a separate seed so it can be rolled again.
function rng(seed) {
  return () => {
    let t = (seed = (seed + 0x6d2b79f5) >>> 0)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function weighted(values, weights, random) {
  const sum = weights.reduce((a, b) => a + b, 0)
  if (!sum) return pick(values, random)
  let roll = random() * sum
  return values.find((_, i) => (roll -= weights[i]) < 0) ?? values.at(-1)
}

// Keep a real core through at least level five. Short dips don't get early subclasses.
const splits = {
  1: [[12]],
  2: [
    [6, 6],
    [7, 5],
    [8, 4],
    [9, 3],
    [10, 2],
    [11, 1],
  ],
  3: [
    [5, 4, 3],
    [6, 3, 3],
    [6, 4, 2],
    [7, 3, 2],
    [8, 3, 1],
  ],
  4: [
    [5, 3, 2, 2],
    [6, 3, 2, 1],
    [5, 4, 2, 1],
    [5, 3, 3, 1],
  ],
}
const priority = {
  Barbarian: 'STR CON DEX WIS',
  Fighter: 'STR CON DEX WIS',
  Monk: 'DEX WIS CON STR',
  Ranger: 'DEX WIS CON STR',
  Rogue: 'DEX CON WIS CHA',
  Paladin: 'STR CHA CON DEX',
  Cleric: 'WIS CON DEX STR',
  Druid: 'WIS CON DEX INT',
  Wizard: 'INT DEX CON WIS',
  Warlock: 'CHA DEX CON WIS',
  Bard: 'CHA DEX CON WIS',
  Sorcerer: 'CHA DEX CON WIS',
}
const stats = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA']
function priorities({ name, subclass }) {
  if (subclass === 'Arcane Archer') return ['DEX', 'INT', 'CON', 'WIS']
  if (subclass === 'Eldritch Knight') return ['STR', 'CON', 'INT', 'DEX']
  if (subclass === 'Arcane Trickster') return ['DEX', 'INT', 'CON', 'WIS']
  return priority[name].split(' ')
}

function startingStats(path) {
  const order = priorities(path[0])
  const second = path.slice(1).flatMap((c) => priorities(c)[0])
  const ranked = [...new Set([...order.slice(0, 2), 'CON', ...second, ...order, ...stats])]
  const base = [14, 15, 14, 10, 10, 8]
  return stats.map((name) => {
    const index = ranked.indexOf(name)
    const bonus = [2, 1][index] ?? 0
    return { name, value: base[index] + bonus, bonus }
  })
}

export function poolFor(options) {
  return classes
    .map((c) => ({
      ...c,
      subclasses: c.subclasses.filter((s) => !options.excluded.includes(classKey(c.name, s))),
    }))
    .filter((c) => c.subclasses.length)
}

function rollPath(options, previous, random) {
  const pool = poolFor(options)
  const { weights, primary } = options
  const count =
    options.count || weighted([1, 2, 3, 4].slice(0, pool.length), [32, 46, 18, 4].slice(0, pool.length), random)
  if (count > pool.length) throw Error('Enable at least ' + count + ' different classes in the subclass pool.')
  let mains = pool.filter((c) => (primary ? c.name === primary : weights[kind(c.name)] > 0))
  if (!mains.length) throw Error('Enable a matching primary class or increase its weight.')
  const fresh = mains.filter((c) => !previous.some((p) => p.classes[0].name === c.name))
  if (fresh.length) mains = fresh
  const groups = [0, 1, 2].map((k) => mains.filter((c) => kind(c.name) === k))
  const first = primary
    ? mains[0]
    : pick(
        weighted(
          groups,
          groups.map((g, i) => (g.length ? weights[i] : 0)),
          random,
        ),
        random,
      )
  const chosen = []
  for (const levels of pick(splits[count], random)) {
    const available = pool.filter((c) => !chosen.some((p) => p.name === c.name))
    const core = priorities(chosen[0] ?? first)
    // Prefer another class that can make use of the same starting scores.
    const c = !chosen.length
      ? first
      : weighted(
          available,
          available.map((other) =>
            core.slice(0, 2).includes(priorities(other)[0]) ? 4 : other.name === 'Fighter' ? 2 : 1,
          ),
          random,
        )
    const unused = c.subclasses.filter(
      (s) => !previous.some((p) => p.classes[0].name === c.name && p.classes[0].subclass === s),
    )
    const subclass =
      levels < c.unlock ? null : pick(!chosen.length && unused.length ? unused : c.subclasses, random)
    chosen.push({ name: c.name, subclass, levels })
  }
  return chosen
}

export function rollCharacter(seed, settings = {}, previous = []) {
  const options = { ...defaults, ...settings }
  const random = rng(seed)
  const path = rollPath(options, previous, random)
  const ancestry =
    races.find((r) => r.name === options.race || r.subraces.includes(options.race)) ?? pick(races, random)
  const race = ancestry.subraces.includes(options.race)
    ? options.race
    : (pick(ancestry.subraces, random) ?? ancestry.name)
  const background = pick(backgrounds, random)
  const scores = startingStats(path)
  const known = new Set(racialSpells[race.includes('Drow') ? 'Drow' : race])
  const heritage = race === 'High Elf' || race === 'High Half-Elf' ? pick(highCantrips, random) : null
  if (heritage) known.add(heritage)
  const usedFeats = new Set()
  const usedStyles = new Set()
  const dexBased = scores[1].value > scores[0].value
  const steps = []
  for (const c of path) {
    const { unlock } = classes.find((x) => x.name === c.name)
    const picks = levelPicks({ ...c, race, random, usedFeats, usedStyles, dexBased })
    const spells = spellPicks({ ...c, random, known, picks, path })
    for (let i = 0; i < c.levels; i++) {
      const choices = []
      if (!steps.length && heritage) choices.push('Ancestry cantrip · ' + heritage)
      if (i + 1 === unlock) choices.push('Subclass · ' + c.subclass)
      choices.push(...picks[i], ...spells[i])
      steps.push({ name: c.name, classLevel: i + 1, choices })
    }
  }
  const usedDescriptions = new Set(previous.map((p) => p.description))
  // Draw flavor last so changing title or quirk options never changes a build.
  const theme = themeFor({ classes: path, race, known, styles: usedStyles, feats: usedFeats, random, usedDescriptions })
  return { seed, ancestry: ancestry.name, race, background, scores, classes: path, steps, ...theme }
}

export function rollParty(seed, settings = {}) {
  const { size } = { ...defaults, ...settings }
  if (!Number.isInteger(size) || size < 1 || size > 4) throw Error('Choose one to four characters.')
  const party = []
  for (let i = 0; i < size; i++) party.push(rollCharacter((seed + i) >>> 0, settings, party))
  return party
}
