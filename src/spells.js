import { spellLists, expanded, bonusCantrips, secrets, dragonSpells, featureGrants } from './spell-data.js'

// Avoid paying twice for a spell granted by another feature, even if it would
// otherwise be available earlier (e.g. Storm Sorcery grants Thunderwave at 6).
const subclassGrants = {
  'Storm Sorcery': { 6: ['Thunderwave', 'Gust of Wind', 'Sleet Storm', 'Call Lightning'] },
  'Shadow Magic': { 3: ['Darkness'] },
  'Arcane Trickster': { 3: ['Mage Hand'] },
  'Illusion School': { 2: ['Minor Illusion'], 6: ['See Invisibility'] },
  'Necromancy School': { 6: ['Animate Dead'] },
  'Circle of the Stars': { 2: ['Guidance'] },
  'Circle of the Spores': { 2: ['Bone Chill'] },
  'Light Domain': { 1: ['Light'] },
  'Gloom Stalker': { 3: ['Disguise Self'], 5: ['Misty Step'], 9: ['Fear'] },
  Swarmkeeper: { 3: ['Mage Hand', 'Faerie Fire'], 5: ['Web'], 9: ['Gaseous Form'] },
}

function reserveGrants(subclass, levels, picks, known) {
  const grants = new Set()
  for (const [level, spells] of Object.entries(subclassGrants[subclass] ?? {})) {
    if (level <= levels) for (const spell of spells) grants.add(spell)
  }
  for (const line of picks.flat()) {
    const [kind, options] = line.split(' · ')
    if (kind === 'Draconic ancestry') grants.add(dragonSpells[options])
    if (!['Pact boon', 'Invocations', 'Favoured enemy', 'Natural explorer'].includes(kind)) continue
    for (const option of options.split(', ')) {
      for (const spell of featureGrants[option] ?? []) grants.add(spell)
      if (option === 'Pact of the Tome' && levels >= 5) {
        for (const spell of ['Animate Dead', 'Haste', 'Call Lightning']) grants.add(spell)
      }
    }
  }
  for (const spell of grants) known.add(spell)
  // Draconic Resilience already provides the equivalent armour class.
  if (subclass === 'Draconic Bloodline') grants.add('Mage Armour')
  return grants
}

// One thematic pick at the start. These are preferences, not game requirements.
const signature = {
  'Abjuration School': ['Shield'],
  Bladesinging: ['Shield'],
  'Conjuration School': ['Find Familiar', 'Grease'],
  'Enchantment School': ['Sleep', 'Charm Person'],
  'Evocation School': ['Magic Missile', 'Chromatic Orb'],
  'Illusion School': ['Colour Spray', 'Disguise Self'],
  'Necromancy School': ['Ray of Sickness', 'False Life'],
  'Transmutation School': ['Longstrider', 'Feather Fall'],
  'Storm Sorcery': ['Chromatic Orb', 'Witch Bolt'],
  'The Hexblade': ['Shield', 'Wrathful Smite'],
  'Eldritch Knight': ['Shield'],
  'Arcane Trickster': ['Disguise Self', "Tasha's Hideous Laughter"],
  Ranger: ["Hunter's Mark"],
  Bard: ['Healing Word', 'Dissonant Whispers'],
  Sorcerer: ['Magic Missile', 'Chromatic Orb', 'Shield'],
  Warlock: ['Hex', 'Armour of Agathys'],
  Wizard: ['Shield', 'Magic Missile'],
}

const attack = ['Fire Bolt', 'Ray of Frost', 'Bone Chill', 'Shocking Grasp']
const starter = {
  Wizard: attack,
  Sorcerer: attack,
  Cleric: ['Sacred Flame', 'Toll the Dead'],
  Druid: ['Thorn Whip', 'Produce Flame', 'Shillelagh'],
  Bard: ['Vicious Mockery'],
  Warlock: ['Eldritch Blast'],
  'Eldritch Knight': ['Booming Blade'],
  'Arcane Trickster': ['Booming Blade', 'Minor Illusion'],
}

// Let a later, more constrained class have first claim on its small lists.
// For example, a Wizard can otherwise take all five spells a Trickster
// needs to choose from. This is a preference, never a new eligibility rule.
function saveForLater(path, name) {
  const saved = new Set()
  for (const part of path.slice(path.findIndex(c => c.name === name) + 1)) {
    if (part.name === 'Druid' || part.name === 'Bard') {
      for (const spell of spellLists[part.name][0]) saved.add(spell)
    }
    for (const spell of bonusCantrips[part.subclass] ?? []) saved.add(spell)
    if (part.subclass === 'Arcane Trickster' || part.subclass === 'Eldritch Knight') {
      for (const spell of spellLists[part.subclass][1]) saved.add(spell)
    }
  }
  return saved
}

// One row per CLASS level. "known" is shared between a character's classes.
export function spellPicks({ name, subclass, levels, random, known = new Set(), picks = [], path = [] }) {
  const rows = Array.from({ length: levels }, () => [])
  const school = name === 'Fighter' || name === 'Rogue' ? subclass : name
  const list = spellLists[school]
  const used = reserveGrants(subclass, levels, picks, known)
  const saved = saveForLater(path, name)

  function choose(level, label, count, pool, prefer = []) {
    const chosen = []
    while (chosen.length < count) {
      const available = pool.filter(spell => !used.has(spell))
      if (!available.length) throw Error(`No ${label} remaining at ${school} ${level}`)
      const fresh = available.filter(spell => !known.has(spell))
      const free = saved.size ? fresh.filter(spell => !saved.has(spell)) : fresh
      const options = free.length ? free : fresh.length ? fresh : available
      const priority = chosen.length ? [] : options.filter(spell => prefer.includes(spell))
      // Some very small lists can be exhausted across multiple classes.
      // Keep all class choices, never repeating within a class.
      const candidates = priority.length ? priority : options
      const pick = candidates[Math.floor(random() * candidates.length)]
      chosen.push(pick)
      used.add(pick)
      known.add(pick)
    }
    rows[level - 1].push(label + ' · ' + chosen.join(', '))
  }

  if (subclass === 'Arcane Archer' && levels >= 3) {
    choose(3, 'Cantrip', 1, bonusCantrips[subclass])
  }
  if (!list) return rows
  if (name === 'Cleric' && bonusCantrips[subclass]) choose(1, 'Domain', 1, bonusCantrips[subclass])

  const restricted = school === 'Arcane Trickster' || school === 'Eldritch Knight'
  const first = restricted ? 3 : name === 'Ranger' ? 2 : 1
  for (let level = first; level <= levels; level++) {
    const opening = level === first
    if (name !== 'Ranger' && (opening || level === 10 || (!restricted && level === 4))) {
      const count = opening ? ({ Wizard: 3, Sorcerer: 4, Cleric: 3 }[name] ?? 2) : 1
      const focus = subclass === 'Bladesinging' ? ['Booming Blade'] : starter[school]
      choose(level, count > 1 ? 'Cantrips' : 'Cantrip', count, list[0], opening ? focus : [])
    }
    if (subclass === 'Circle of the Land' && level === 2) choose(level, 'Cantrip', 1, list[0])
    if (name === 'Cleric' || name === 'Druid') continue // All other spells prepared by player
    const focus = opening ? signature[subclass] ?? signature[name] : []
    if (restricted) {
      if ([3, 4, 7, 10, 11].includes(level)) {
        const count = opening || (level === 7 && school === 'Eldritch Knight') ? 2 : 1
        choose(level, 'Learn', count, list[level < 7 ? 1 : 2], focus)
      }
      if (level === 3 || level === 8) {
        const tier = level === 3 ? 1 : 2
        // Spend the flexible pick on something the restricted list cannot give.
        choose(level, 'Any school', 1, spellLists.Wizard[tier].filter(s => !list[tier].includes(s)))
      }
      continue
    }
    if (name === 'Ranger') {
      if (opening || level % 2) choose(level, 'Learn', opening ? 2 : 1, list[Math.ceil(level / 4)], focus)
      continue
    }
    const tier = Math.ceil(level / 2)
    if (name === 'Warlock') {
      // Mystic Arcanum is a separate pick. The normal spell can never exceed tier five.
      const pool = n => [...list[n], ...(expanded[subclass]?.[n] ?? [])]
      let choices = pool(Math.min(tier, 5))
      if (!choices.some(s => !used.has(s) && !known.has(s))) choices = [4, 3, 2, 1]
        .filter(n => n < tier).flatMap(pool).concat(choices)
      choose(level, 'Learn', opening ? 2 : 1, choices, focus)
      if (level === 11) choose(level, 'Arcanum', 1, list[6])
      continue
    }
    const count = name === 'Wizard' ? (opening ? 6 : 2) : opening ? (name === 'Bard' ? 4 : 2) : 1
    choose(level, 'Learn', count, list[tier], focus)
    if (name === 'Bard' && (level === 10 || (subclass === 'College of Lore' && level === 6))) {
      choose(level, 'Secret', 2, secrets[tier])
    }
  }
  return rows
}
