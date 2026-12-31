import {
  ancestors, aspects, deities, disciplines, enemies, explorers, hearts, instruments, invocations,
  lands, manoeuvres, metamagic, pacts, prey, shots, styles, swarms, tactics,
} from './ruleSources.js'

// The same visible subclass name (Wild Magic) exists under two different classes.
// Always key a build by class AND subclass. Unlocks are class levels.
export const classes = [
  { name: 'Barbarian', unlock: 3, subclasses: ['Berserker', 'Giant', 'Wild Magic', 'Wildheart'] },
  { name: 'Bard', unlock: 3, subclasses: ['College of Glamour', 'College of Lore', 'College of Swords', 'College of Valour'] },
  { name: 'Cleric', unlock: 1, subclasses: [
    'Death Domain', 'Knowledge Domain', 'Life Domain', 'Light Domain',
    'Nature Domain', 'Tempest Domain', 'Trickery Domain', 'War Domain',
  ] },
  { name: 'Druid', unlock: 2, subclasses: [
    'Circle of the Land', 'Circle of the Moon', 'Circle of the Spores', 'Circle of the Stars',
  ] },
  { name: 'Fighter', unlock: 3, subclasses: ['Arcane Archer', 'Battle Master', 'Champion', 'Eldritch Knight'] },
  { name: 'Monk', unlock: 3, subclasses: [
    'Way of the Drunken Master', 'Way of the Four Elements', 'Way of the Open Hand', 'Way of Shadow',
  ] },
  // Oathbreaker is a story outcome, not a starting oath.
  { name: 'Paladin', unlock: 1, subclasses: [
    'Oath of the Ancients', 'Oath of Devotion', 'Oath of Vengeance', 'Oath of the Crown',
  ] },
  { name: 'Ranger', unlock: 3, subclasses: ['Beast Master', 'Gloom Stalker', 'Hunter', 'Swarmkeeper'] },
  { name: 'Rogue', unlock: 3, subclasses: ['Arcane Trickster', 'Assassin', 'Swashbuckler', 'Thief'] },
  { name: 'Sorcerer', unlock: 1, subclasses: ['Draconic Bloodline', 'Shadow Magic', 'Storm Sorcery', 'Wild Magic'] },
  { name: 'Warlock', unlock: 1, subclasses: ['The Archfey', 'The Fiend', 'The Great Old One', 'The Hexblade'] },
  { name: 'Wizard', unlock: 2, subclasses: [
    'Abjuration School', 'Bladesinging', 'Conjuration School', 'Divination School', 'Enchantment School',
    'Evocation School', 'Illusion School', 'Necromancy School', 'Transmutation School',
  ] },
]

export const races = [
  { name: 'Human', subraces: [] },
  { name: 'Elf', subraces: ['High Elf', 'Wood Elf'] },
  { name: 'Drow', subraces: ['Lolth-Sworn Drow', 'Seldarine Drow'] },
  { name: 'Half-Elf', subraces: ['High Half-Elf', 'Wood Half-Elf', 'Drow Half-Elf'] },
  { name: 'Half-Orc', subraces: [] },
  { name: 'Halfling', subraces: ['Lightfoot Halfling', 'Strongheart Halfling'] },
  { name: 'Dwarf', subraces: ['Gold Dwarf', 'Shield Dwarf', 'Duergar'] },
  { name: 'Gnome', subraces: ['Forest Gnome', 'Deep Gnome', 'Rock Gnome'] },
  { name: 'Tiefling', subraces: ['Asmodeus Tiefling', 'Mephistopheles Tiefling', 'Zariel Tiefling'] },
  { name: 'Githyanki', subraces: [] },
  { name: 'Dragonborn', subraces: [
    'Black Dragonborn', 'Blue Dragonborn', 'Brass Dragonborn', 'Bronze Dragonborn', 'Copper Dragonborn',
    'Gold Dragonborn', 'Green Dragonborn', 'Red Dragonborn', 'Silver Dragonborn', 'White Dragonborn',
  ] },
]

// No follow-up decisions or ability/proficiency prerequisites in this pool.
const universal = ['Alert', 'Lucky', 'Mobile', 'Tough']
const melee = ['Mage Slayer', 'Savage Attacker', 'Sentinel']
export const feats = [
  ...universal, ...melee, 'Dual Wielder', 'Great Weapon Master', 'Sharpshooter', 'War Caster',
]

function featOptions(name, subclass, style, dexBased) {
  const options = [...universal]
  if (['Bard', 'Cleric', 'Druid', 'Sorcerer', 'Warlock', 'Wizard'].includes(name)) {
    options.push('War Caster')
  }
  if (style === 'Archery' || subclass === 'Arcane Archer') return [...options, 'Sharpshooter']
  if (name === 'Monk') return [...options, 'Mage Slayer', 'Sentinel']
  if (name === 'Rogue') return [...options, ...melee, 'Sharpshooter']
  if (style || name === 'Barbarian' || ['Bladesinging', 'The Hexblade'].includes(subclass)) {
    options.push(...melee)
  }
  if (style === 'Two-Weapon Fighting') options.push('Dual Wielder')
  if (style === 'Great Weapon Fighting' || (name === 'Barbarian' && !dexBased)) {
    options.push('Great Weapon Master')
  }
  return options
}

function styleOptions(name, subclass, dexBased, used) {
  const available = styles[name].filter(style => !used.has(style))
  if (name === 'Bard') return available
  // Keep at least one legal pick open for a later College of Swords level.
  const reserved = styles.Bard.some(style => used.has(style))
    ? available.filter(style => !styles.Bard.includes(style))
    : available
  const pool = reserved.length ? reserved : available
  if (subclass === 'Arcane Archer' && pool.includes('Archery')) return ['Archery']
  const preferred = pool.filter(style => style !== (dexBased ? 'Great Weapon Fighting' : 'Archery'))
  return preferred.length ? preferred : pool
}

// Avoid spending a Natural Explorer slot on an innate resistance.
const innateResistance = {
  Fire: ['Asmodeus Tiefling', 'Mephistopheles Tiefling', 'Zariel Tiefling', 'Red Dragonborn', 'Gold Dragonborn', 'Brass Dragonborn'],
  Cold: ['White Dragonborn', 'Silver Dragonborn'],
  Poison: ['Strongheart Halfling', 'Green Dragonborn', 'Gold Dwarf', 'Shield Dwarf', 'Duergar'],
}

export function levelPicks({
  name, subclass, levels, random, race, usedFeats = new Set(), usedStyles = new Set(),
  dexBased = ['Ranger', 'Rogue', 'Monk', 'Bard'].includes(name) || subclass === 'Arcane Archer',
}) {
  const plan = Array.from({ length: levels }, () => [])

  // Selections with the same label draw without replacement unless explicitly reset.
  const selections = new Map([['Feat', usedFeats], ['Fighting style', usedStyles]])
  function pick(level, label, options, count = 1) {
    if (level > levels) return
    const taken = selections.get(label) ?? new Set()
    selections.set(label, taken)
    const pool = options.filter(option => !taken.has(option))
    if (pool.length < count) throw new Error(`Insufficient choices for ${name} ${level} · ${label}`)
    const chosen = []
    for (let i = 0; i < count; i++) {
      const [value] = pool.splice(Math.floor(random() * pool.length), 1)
      taken.add(value)
      chosen.push(value)
    }
    plan[level - 1].push(`${label} · ${chosen.join(', ')}`)
    return chosen[0]
  }

  const styleAt = level => pick(level, 'Fighting style', styleOptions(name, subclass, dexBased, usedStyles))
  let style
  switch (name) {
    case 'Barbarian':
      if (subclass === 'Wildheart') {
        pick(3, 'Bestial heart', hearts)
        pick(6, 'Animal aspect', aspects)
        pick(10, 'Animal aspect', aspects)
      }
      break
    case 'Bard':
      pick(1, 'Instrument', instruments)
      if (subclass === 'College of Swords') style = styleAt(3)
      break
    case 'Cleric':
      pick(1, 'Deity', race === 'Lolth-Sworn Drow' ? ['Lolth'] : deities[subclass])
      break
    case 'Druid':
      if (subclass === 'Circle of the Land') {
        for (const level of [3, 5, 7, 9]) {
          selections.delete('Land') // Each terrain grants a new pair of spells at every tier.
          pick(level, 'Land', lands)
        }
      }
      break
    case 'Fighter':
      style = styleAt(1)
      if (subclass === 'Champion') styleAt(10)
      if (subclass === 'Battle Master') {
        pick(3, 'Manoeuvres', manoeuvres, 3)
        pick(7, 'Manoeuvres', manoeuvres, 2)
        pick(10, 'Manoeuvres', manoeuvres, 2)
      }
      if (subclass === 'Arcane Archer') {
        pick(3, 'Arcane shots', shots, 3)
        pick(7, 'Arcane shots', shots)
        pick(10, 'Arcane shots', shots)
      }
      break
    case 'Monk':
      if (subclass === 'Way of the Four Elements') {
        pick(3, 'Disciplines', disciplines[3], 3)
        pick(6, 'Disciplines', disciplines[6])
        pick(9, 'Disciplines', disciplines[6])
        pick(11, 'Disciplines', disciplines[11])
      }
      break
    case 'Paladin':
      style = styleAt(2)
      break
    case 'Ranger': {
      const innate = Object.keys(innateResistance).find(type => innateResistance[type].includes(race))
      const terrains = explorers.filter(option => option !== 'Wasteland Wanderer: ' + innate)
      for (const level of [1, 6, 10]) {
        pick(level, 'Favoured enemy', enemies)
        pick(level, 'Natural explorer', terrains)
      }
      style = styleAt(2)
      if (subclass === 'Hunter') {
        pick(3, "Hunter's prey", prey)
        pick(7, 'Defensive tactics', tactics)
      }
      if (subclass === 'Swarmkeeper') pick(3, 'Swarm', swarms)
      break
    }
    case 'Sorcerer':
      if (subclass === 'Draconic Bloodline') pick(1, 'Draconic ancestry', ancestors)
      pick(2, 'Metamagic', metamagic[2], 2)
      pick(3, 'Metamagic', metamagic[3])
      pick(10, 'Metamagic', [...metamagic[2], ...metamagic[3]])
      break
    case 'Warlock': {
      // spellPicks ensures Eldritch Blast is known before either blast invocation.
      const useful = value => race !== 'Forest Gnome' || value !== 'Beast Speech'
      pick(2, 'Invocations', invocations[2].filter(useful), 2)
      pick(3, 'Pact boon', pacts)
      for (const level of [5, 7, 9]) pick(level, 'Invocations', invocations[level])
      pick(12, 'Invocations', Object.values(invocations).flat().filter(useful))
      break
    }
  }

  const featLevels = [4, 8, 12]
  if (name === 'Fighter') featLevels.splice(1, 0, 6)
  if (name === 'Rogue') featLevels.splice(2, 0, 10)
  for (const level of featLevels) {
    if (level <= levels) pick(level, 'Feat', featOptions(name, subclass, style, dexBased))
  }
  return plan
}
