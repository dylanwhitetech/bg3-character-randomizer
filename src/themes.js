import { races } from './rules.js'
import { adventure } from './quirks/adventure.js'
import { roleplay } from './quirks/roleplay.js'
import { combat } from './quirks/combat.js'
import { titleWords, suffixes } from './titleWords.js'

// Each subclass provides a motif and a role for the title, then a quirk and its matching line.
// The words are flavor. They never select an additional subclass or spend a level.
const identities = {
  Barbarian: {
    Berserker: [
      'Frenzy',
      'Brawler',
      'Furniture-Flipping',
      'Throw the nearest chair. If someone is sitting in it, that’s a package deal.',
    ],
    Giant: [
      'Storm',
      'Berserker',
      'Ballistic',
      'Build around a Force + Piercing damage identity. Try to make both damage types matter in most major fights.',
    ],
    Wildheart: [
      'Primal',
      'Howler',
      'Territorial',
      'Growl at anyone who sits on your favorite rock. Pick a new favorite rock at every camp.',
    ],
    'Wild Magic': [
      'Chaos',
      'Brute',
      'Blameless',
      'Whatever happens when you rage, point at the wizard and look horrified.',
    ],
  },
  Bard: {
    'College of Glamour': [
      'Velvet',
      'Siren',
      'Irresistible',
      'Flirt your way out of trouble. Flirt your way back in if the conversation gets dull.',
    ],
    'College of Lore': [
      'Ink',
      'Minstrel',
      'Heckling',
      'Save your sharpest insults for anyone with an impressive title and a very silly hat.',
    ],
    'College of Swords': [
      'Blade',
      'Dancer',
      'Showboating',
      'Pick the flashiest flourish available. The audience paid good money to be robbed.',
    ],
    'College of Valour': [
      'Banner',
      'Skald',
      'Ghostwriting',
      'Give your allies all the credit in public. Keep the publishing rights.',
    ],
  },
  Cleric: {
    'Death Domain': [
      'Grave',
      'Reaper',
      'Undertaking',
      'Measure up the opposition for coffins before negotiations. Call it a free consultation.',
    ],
    'Knowledge Domain': [
      'Rune',
      'Sage',
      'Pedantic',
      'Correct every historical inaccuracy you hear, especially during death threats.',
    ],
    'Life Domain': [
      'Mercy',
      'Healer',
      'Overprotective',
      'Treat the smallest scratch as a medical emergency. Ask who let the patient hold a sword.',
    ],
    'Light Domain': [
      'Dawn',
      'Beacon',
      'Blinding',
      'Light every candle in the room. Your god has very strong opinions about mood lighting.',
    ],
    'Nature Domain': [
      'Thorn',
      'Keeper',
      'Weed-Worshipping',
      'Preach to the weeds. They’re the only congregation that keeps growing.',
    ],
    'Tempest Domain': [
      'Thunder',
      'Herald',
      'Weatherproof',
      'Stand out in the rain with your arms spread. Thunder is just applause from upstairs.',
    ],
    'Trickery Domain': ['Veil', 'Prophet', 'Counterfeit', 'Pass off every successful lie as a minor miracle.'],
    'War Domain': ['Siege', 'Chaplain', 'Warmongering', 'Give peace a chance. About six seconds seems fair.'],
  },
  Druid: {
    'Circle of the Land': [
      'Grove',
      'Warden',
      'Homesick',
      'Choose the terrain that reminds you most of home. Complain that the dirt here tastes wrong.',
    ],
    'Circle of the Moon': [
      'Moon',
      'Shifter',
      'Housebroken',
      'Turn into an animal whenever the conversation turns to who broke the furniture.',
    ],
    'Circle of the Spores': ['Spore', 'Shepherd', 'Mouldy', 'Keep the rotten food. Those are your children.'],
    'Circle of the Stars': [
      'Star',
      'Seer',
      'Astrological',
      'Blame every missed attack on the position of the stars. Indoors counts.',
    ],
  },
  Fighter: {
    'Arcane Archer': [
      'Rune',
      'Archer',
      'Pen-Pal',
      'Think of every arrow as a strongly worded letter. Send a follow-up if necessary.',
    ],
    'Battle Master': [
      'Iron',
      'Marshal',
      'Bossy',
      'Give tactical advice to everyone in sight, including the enemy. They clearly need it.',
    ],
    Champion: [
      'Arena',
      'Gladiator',
      'Competitive',
      'Turn every argument into a contest of strength. Insist that opening jars counts.',
    ],
    'Eldritch Knight': [
      'Arcane',
      'Knight',
      'Possessive',
      'Bind your favorite weapon and give it a name. Introduce it before introducing yourself.',
    ],
  },
  Monk: {
    'Way of the Drunken Master': [
      'Ale',
      'Boxer',
      'Punch-Drunk',
      'Order a round before a fight. If the fight goes well, order one for the floor too.',
    ],
    'Way of the Four Elements': [
      'Ember',
      'Fist',
      'Indecisive',
      'Change your favorite element whenever someone starts to dress for the weather.',
    ],
    'Way of the Open Hand': [
      'Lotus',
      'Fist',
      'Slap-Happy',
      'Settle disputes with an open palm. You’re always willing to give the other cheek a turn.',
    ],
    'Way of Shadow': [
      'Shadow',
      'Walker',
      'Bashful',
      'Put out the lights before doing anything impressive. Compliments make you nervous.',
    ],
  },
  Paladin: {
    'Oath of the Ancients': [
      'Verdant',
      'Knight',
      'Tree-Hugging',
      'Protect all living things. Start with the tree and work your way down to the lumberjack.',
    ],
    'Oath of Devotion': [
      'Radiance',
      'Templar',
      'Painfully-Honest',
      'Tell the truth even when a perfectly good lie would save everyone a long walk.',
    ],
    'Oath of Vengeance': [
      'Wrath',
      'Avenger',
      'Petty',
      'Keep a list of those who wronged you. The merchant who rounded up is still on it.',
    ],
    'Oath of the Crown': [
      'Crown',
      'Sentinel',
      'Bureaucratic',
      'Ask to see the villain’s permit. There’s no way this lair is up to code.',
    ],
  },
  Ranger: {
    'Beast Master': [
      'Pack',
      'Warden',
      'Outranked',
      'Consult your beast companion before any major decision. A sneeze means veto.',
    ],
    'Gloom Stalker': [
      'Dusk',
      'Hunter',
      'Antisocial',
      'Make the first move from the darkest corner. Return there if anyone tries small talk.',
    ],
    Hunter: [
      'Trail',
      'Hunter',
      'Trophy-Hungry',
      'Keep a souvenir from every worthy opponent. A suspiciously nice spoon will do.',
    ],
    Swarmkeeper: [
      'Hive',
      'Keeper',
      'Crowded',
      'Refer to yourself as “we.” Allow a moment for the swarm to reach a majority vote.',
    ],
  },
  Rogue: {
    'Arcane Trickster': [
      'Phantom',
      'Trickster',
      'Hands-Off',
      'Let Mage Hand handle the dirty work. Keep both of your own hands conspicuously clean.',
    ],
    Assassin: [
      'Night',
      'Blade',
      'Punctual',
      'Arrive at every ambush early. It’s rude to keep a victim waiting.',
    ],
    Swashbuckler: ['Salt', 'Corsair', 'Seasick', 'Talk like a pirate. Take the bridge whenever possible.'],
    Thief: [
      'Silk',
      'Cutpurse',
      'Kleptomaniac',
      'Steal one utterly useless thing just to prove you could. Now find a buyer for that bucket.',
    ],
  },
  Sorcerer: {
    'Draconic Bloodline': [
      'Scale',
      'Scion',
      'Hoarding',
      'Sleep on a pile of treasure. Four coins and a shiny button are a perfectly respectable start.',
    ],
    'Shadow Magic': [
      'Umbral',
      'Mystic',
      'Nocturnal',
      'Treat daylight as a personal insult and every cellar as a welcome change of scenery.',
    ],
    'Storm Sorcery': [
      'Gale',
      'Caller',
      'Airborne',
      'Fly past the stairs at every opportunity. Stairs are a tax on people without magic.',
    ],
    'Wild Magic': [
      'Flux',
      'Weaver',
      'Uninsured',
      'Cast first. Figure out which member of the party needs an apology afterward.',
    ],
  },
  Warlock: {
    'The Archfey': [
      'Briar',
      'Envoy',
      'Literal',
      'Follow the exact wording of every promise. The spirit of the agreement can hire its own lawyer.',
    ],
    'The Fiend': [
      'Hellfire',
      'Binder',
      'Commissioned',
      'Ask what each soul is worth before you start negotiating. You’re on commission.',
    ],
    'The Great Old One': [
      'Void',
      'Whisperer',
      'Distracted',
      'Pause in the middle of conversations to let the voice behind the stars finish its thought.',
    ],
    'The Hexblade': [
      'Hex',
      'Duelist',
      'Jealous',
      'Consult your weapon before equipping another one. It takes these things personally.',
    ],
  },
  Wizard: {
    'Abjuration School': ['Ward', 'Keeper', 'Paranoid', 'Check the door for traps. Check the trap for doors.'],
    Bladesinging: [
      'Grimoire',
      'Arcanist',
      'Off-Key',
      'Sing through every sword fight. Anyone trying to silence you goes first.',
    ],
    'Conjuration School': [
      'Portal',
      'Mage',
      'Rainmaking',
      'Bring your own rain to the fight. Nobody ever suspects the puddle.',
    ],
    'Divination School': [
      'Fate',
      'Seer',
      'Smug',
      'Say you saw it coming, especially when you’re the one lying face down in the mud.',
    ],
    'Enchantment School': [
      'Mind',
      'Weaver',
      'Persuasive',
      'Talk your way into places you have absolutely no reason to be. Improvise the reason once inside.',
    ],
    'Evocation School': [
      'Blast',
      'Mage',
      'Explosive',
      'Estimate the blast radius by eye. Round up whenever the furniture looks expensive.',
    ],
    'Illusion School': [
      'Mirror',
      'Mage',
      'Imaginary',
      'Introduce your imaginary friend to everyone. Use Minor Illusion if they want a closer look.',
    ],
    'Necromancy School': [
      'Bone',
      'Caller',
      'Recycling',
      'Look at a battlefield and see a promising recruitment fair.',
    ],
    'Transmutation School': [
      'Quicksilver',
      'Alchemist',
      'Experimental',
      'Offer the first potion to a volunteer. If they ask what it does, explain that’s why you need a volunteer.',
    ],
  },
}

// Class quirks can come from a secondary class. The third value is a minimum class level.
const habits = {
  Barbarian: [
    ['Doorbreaker', 'Try your shoulder before you try the handle.'],
    ['Reckless', 'Treat the words “I dare you” as a legally binding contract.', 2],
  ],
  Bard: [
    ['Melodramatic', 'Play a funeral dirge whenever someone drops dinner.'],
    ['Busking', 'Play for spare change in the least appropriate places you can find.'],
    ['Vain', 'Choose gear by how good it looks under stage lighting.'],
  ],
  Cleric: [
    ['Evangelical', 'Work your deity into every conversation, including price negotiations.'],
    ['Tithing', 'Put a little gold aside for your god. Nobody needs to know which pocket the temple is in.'],
    ['Exorcising', 'Turn Undead at the first sign of a skeleton. Apologize to any living witnesses.', 2],
  ],
  Druid: [
    ['Feral', 'Use Wild Shape to get out of social obligations.', 2],
    ['Organic', 'Trust a mushroom you just met more than a potion with a label.'],
    ['Animal-Loving', 'Ask the animals for their side of the story before trusting the locals.'],
  ],
  Fighter: [
    ['Spiteful', 'Save Action Surge for the first person rude enough to make you miss.', 2],
    ['Overequipped', 'Bring a spare weapon for your spare weapon.'],
    ['Chivalrous', 'Challenge the biggest enemy to a duel. Hope the little ones respect the arrangement.'],
  ],
  Monk: [
    ['Fisticuff', 'Bring your fists to a sword fight. Bring them to a magic fight too.'],
    ['Zen', 'Meditate on every insult until you find the perfect comeback, usually two camps later.'],
    ['Barefoot', 'Trust your feet more than any pair of enchanted boots. Avoid the broken glass.'],
  ],
  Paladin: [
    ['Self-Righteous', 'Announce your verdict before anyone has time to explain what happened.'],
    ['Smiting', 'Save a Divine Smite for anyone who interrupts your speech.', 2],
    ['Oathbound', 'Quote your oath whenever someone asks why you can’t just pick the lock.'],
  ],
  Ranger: [
    ['Lost', 'Volunteer to lead the way. Pick whichever path looks least familiar.'],
    ['Camping', 'Judge every scenic vista by the number of bedrolls you could fit on it.'],
    ['Tracking', 'Follow suspicious footprints. Stop if you catch up with yourself.'],
  ],
  Rogue: [
    ['Pickpocketing', 'Treat every handshake as a business opportunity.'],
    ['Sneaky', 'Sneak into meetings you were invited to. The front door feels like a trap.'],
    ['Borrowing', 'Borrow anything shiny. The return date is a matter of considerable debate.'],
  ],
  Sorcerer: [
    ['Showy', 'Use magic for the smallest inconveniences. That candle is nearly an arm’s length away.'],
    ['Gifted', 'Remind every wizard that you slept through your entire magical education.'],
    ['Extravagant', 'Spend your sorcery points like somebody else is paying for them.', 2],
  ],
  Warlock: [
    ['Contractual', 'Read the fine print on everything. Once was enough.'],
    ['Blasting', 'Consider Eldritch Blast a perfectly reasonable answer to a locked door.'],
    ['Moonlighting', 'Take every job that might get you out of your current contract.'],
  ],
  Wizard: [
    ['Bookish', 'Loot the bookshelves first. Gold is heavy and rarely has a plot.'],
    ['Plagiarizing', 'Copy every spell you can afford. Call it independent research.'],
    ['Academic', 'Explain the theory behind every spell. Keep explaining while everyone runs for cover.'],
  ],
}

const ancestry = {
  Dragonborn: ['Draconic', 'Claim a distant family connection to every dragon you hear about.'],
  Drow: ['Sunburnt', 'Complain about the sun. Complain even louder when someone hands you a torch.'],
  Dwarf: ['Stonewise', 'Inspect the masonry in every dungeon. Ask who signed off on those arches.'],
  Elf: ['Ancient', 'Describe anything less than a century old as a passing fad.'],
  Githyanki: [
    'Astral',
    'Collect ordinary objects as exotic souvenirs of the Material Plane. Start with a fork.',
  ],
  Gnome: ['Tinkering', 'Push the button before anyone finishes reading the warning.'],
  'Half-Elf': ['Diplomatic', 'Offer to mediate every dispute. Accidentally start a third side.'],
  'Half-Orc': ['Gentle', 'Use your best manners while looking absolutely terrifying.'],
  Halfling: [
    'Hungry',
    'Ask about lunch before agreeing to save anyone. Ask about second lunch before naming a price.',
  ],
  Human: ['Short-Lived', 'Tell the elves to hurry up. Some of us have a schedule.'],
  Tiefling: ['Horned', 'Choose hats by how difficult they look to put on.'],
}

const open = [
  ['Nudist', 'Refuse to wear armor or clothes - it only slows you down!'],
  ['Heroic', 'Save as many people as the game reasonably allows, even when it is inconvenient.'],
  ['Lonewolf', 'Minimize companion recruitment and handle things yourself. Do not put anyone else in danger.'],
  ['Raiding', 'Side against the Grove or otherwise take the crueler Act 1 route.'],
  ['Greedy', 'Ask for payment up front. Ask again afterward in case they forgot.'],
  ['Merciful', 'Knock your enemies out when you can. Let them wake up with a story and no boots.'],
  ['Romantic', 'Fall hopelessly in love with the first person who is even slightly nice to you.'],
  ['Frugal', 'Hoard your best potions for a real emergency. Being on fire is still up for debate.'],
  ['Wormy', 'Trust the tadpole. It’s the only member of the party who really knows what you’re thinking.'],
  ['Stubborn', 'Stick with the first bad decision. Changing your mind would make it a mistake.'],
  ['Loud', 'Announce every ambush. It’s only sporting.'],
  ['Chaotic', 'Choose the dialogue option you’d least like to explain to your companions.'],
  ['Cowardly', 'Send the bravest person in first. Volunteer to guard the exit.'],
  ['Superstitious', 'Carry one lucky spoon. Blame every bad roll on the wrong spoon.'],
  ['Nosy', 'Read every letter you find, especially the ones marked private.'],
  ['Barrelmancer', 'Collect explosive barrels. Interior decorating is all about placement.'],
  ['Cheesemonger', 'Spend your first fortune on cheese. Smell is a perfectly good way to value an investment.'],
  ['Torchbearer', 'Bring a torch to every argument. Make a very bright point.'],
  ['Pyromaniacal', 'Set something on fire whenever negotiations stall. Preferably something insured.'],
  ['Frostbitten', 'Favor ice arrows, cold spells and slippery floors. Pretend every fall was intentional.'],
  ['Voltaic', 'Carry water and a source of lightning. Introduce them to your enemies in that order.'],
  ['Corrosive', 'Collect acid vials and arrows. Treat armor as a temporary inconvenience.'],
  ['Venomous', 'Put poison on anything sharp. Keep the cutlery in a separate bag.'],
  ['Throwing', 'Throw whatever’s handy. When all else fails, throw the bag you keep it in.'],
  ['Improvised', 'Give ordinary household objects a second career as weapons.'],
  ['Bonking', 'Pick a blunt weapon and let the sound it makes inform your next decision.'],
  ['Shoving', 'Look for the nearest ledge before you look at the enemy.'],
  ['Fashionable', 'Dress for the occasion. Change outfits when a fight turns into a date.'],
  ['Hatless', 'Refuse to cover your hair. You paid good money for that haircut.'],
  ['Sentimental', 'Keep the first weapon you find. Introduce it to every upgrade before making a decision.'],
  ['Collector', 'Take one trophy from each boss. Prioritize embarrassing personal belongings.'],
  ['Suspicious', 'Assume every chest is a mimic and every innocent sheep is a wizard.'],
  [
    'Forgetful',
    'Walk into every room like you own the place. Wait for someone to remind you why you’re there.',
  ],
  ['Polite', 'Apologize every time you land a critical hit. You meant to hit them a normal amount.'],
  ['Sleepy', 'Call for a long rest as soon as the road starts going uphill.'],
  ['Vengeful', 'Hunt down whoever hurt your favorite companion. The list includes that one ladder.'],
  ['Pacifist', 'Talk your way out of every fight you can. Run very convincingly from the rest.'],
  ...adventure,
  ...roleplay,
  // Common actions, including attacks with suitable equipment, are available across classes.
  ...combat.throwing,
  ...combat.melee,
  ...combat.ranged,
  ...combat.unarmed,
  ...combat.stealth,
]

const heritage = new Map(
  races.flatMap(({ name, subraces }) => [name, ...subraces].map((label) => [label, ancestry[name]])),
)
const martial = new Set(['Barbarian', 'Fighter', 'Monk', 'Paladin', 'Ranger', 'Rogue'])

// Match the completed character's spells, including ancestry and multiclass grants.
// Never add spells for flavor.
const spellTags = {
  fire: [
    'Fire Bolt', 'Burning Hands', 'Produce Flame', 'Hellish Rebuke', 'Searing Smite',
    'Flame Blade', 'Flaming Sphere', 'Scorching Ray', 'Fireball', 'Wall of Fire',
    'Fire Shield', 'Flame Strike', 'Chromatic Orb', 'Glyph of Warding',
  ],
  cold: [
    'Ray of Frost', 'Ice Knife', 'Armour of Agathys', 'Hunger of Hadar', 'Ice Storm',
    'Cone of Cold', 'Fire Shield', 'Chromatic Orb', 'Glyph of Warding',
  ],
  lightning: [
    'Shocking Grasp', 'Witch Bolt', 'Call Lightning', 'Lightning Bolt', 'Lightning Arrow',
    'Chain Lightning', 'Chromatic Orb', 'Glyph of Warding',
  ],
  healing: ['Healing Word', 'Mass Healing Word', 'Cure Wounds', 'Mass Cure Wounds', 'Warden of Vitality'],
  summoning: [
    'Find Familiar', 'Animate Dead', 'Create Undead', 'Conjure Minor Elemental',
    'Conjure Elemental', 'Flaming Sphere',
  ],
}

function capabilities(classes, known) {
  const tags = new Set()
  if (known.size) tags.add('magic')
  for (const [tag, spells] of Object.entries(spellTags)) {
    if (spells.some((spell) => known.has(spell))) tags.add(tag)
  }
  for (const { name, levels, subclass } of classes) {
    if (name === 'Bard') tags.add('performance')
    if (name === 'Paladin' && levels >= 2) tags.add('magic')
    // Lay on Hands or access to prepared healing, which the player picks in game.
    if (['Paladin', 'Cleric', 'Druid'].includes(name)) tags.add('healing')
    if (subclass === 'Beast Master') tags.add('summoning')
  }
  return tags
}

export function quirksFor(classes, race, known = new Set()) {
  const personal = []
  for (const { name, subclass, levels } of classes) {
    if (subclass) personal.push(identities[name][subclass].slice(2))
    for (const [word, text, minimum = 1] of habits[name]) {
      if (levels >= minimum) personal.push([word, text])
    }
  }
  if (heritage.has(race)) personal.push(heritage.get(race))
  const shared = [...open]
  for (const tag of capabilities(classes, known)) shared.push(...combat[tag])
  return { personal, shared }
}

const pick = (list, random) => list[Math.floor(random() * list.length)]

// Keep the familiar subclass pairing in rotation. Otherwise roll both words independently.
export function titleFor(word, classes, random) {
  const [main, second] = classes
  const source = second?.subclass && random() < 0.5 ? second : main
  const signature = random() >= 0.85
  const hook = identities[source.name][source.subclass][0]
  const motif = signature && hook !== word
    ? hook
    : pick(titleWords[source.name].motifs.filter((s) => s !== word), random)
  const parts = [word, motif]
  const fits = (s) => !parts.includes(s) && [...parts, s].join(' ').length <= 41
  const role = identities[main.name][main.subclass][1]
  parts.push(signature && fits(role) ? role : pick(titleWords[main.name].roles.filter(fits), random))
  if (random() < 0.45) {
    const groups = new Set(classes.map((c) => (martial.has(c.name) ? 'martial' : 'caster')))
    const group = groups.size > 1 ? 'hybrid' : [...groups][0]
    const endings = suffixes[group].filter(fits)
    if (endings.length) parts.push(pick(endings, random))
  }
  return parts.join(' ')
}

export function themeFor({ classes, race, known, random, usedDescriptions = new Set() }) {
  const { personal, shared } = quirksFor(classes, race, known)
  const fresh = ([, text]) => !usedDescriptions.has(text)
  const favored = random() < 0.15 ? personal.filter(fresh) : []
  const [word, description] = pick(favored.length ? favored : shared.filter(fresh), random)
  return { title: titleFor(word, classes, random), description }
}
