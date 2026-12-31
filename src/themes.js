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
      'Start every tavern brawl by throwing the nearest stool. That’s why they keep so many by the bar.',
    ],
    Giant: [
      'Storm',
      'Berserker',
      'Ballistic',
      'Hurl a javelin at anyone who thinks the safe end of a fight is the far end.',
    ],
    Wildheart: [
      'Primal',
      'Howler',
      'Territorial',
      'Pick the weakest member of your pack and maul the first fool who tries to single them out.',
    ],
    'Wild Magic': [
      'Chaos',
      'Brute',
      'Blameless',
      'Rage in the thick of the enemy ranks so they get the first taste of whatever magic spills out.',
    ],
  },
  Bard: {
    'College of Glamour': [
      'Velvet',
      'Siren',
      'Irresistible',
      'Charm your way past the guards, then go back for the one who didn’t fall for you.',
    ],
    'College of Lore': [
      'Ink',
      'Minstrel',
      'Heckling',
      'Save your Cutting Words for the loudest braggart in the room, especially if they’re winning.',
    ],
    'College of Swords': [
      'Blade',
      'Dancer',
      'Showboating',
      'Save a flourish for the killing blow. Nobody pays to hear a ballad about a tidy little stab.',
    ],
    'College of Valour': [
      'Banner',
      'Skald',
      'Ghostwriting',
      'Inspire the least likely hero in the party. You’ve already written the ballad and it needs an ending.',
    ],
  },
  Cleric: {
    'Death Domain': [
      'Grave',
      'Reaper',
      'Grim',
      'Let your enemies feel the chill of the grave before you send them there with necrotic magic.',
    ],
    'Knowledge Domain': [
      'Rune',
      'Sage',
      'Pedantic',
      'Read every last inscription in a ruin before you let anyone pull a lever.',
    ],
    'Life Domain': [
      'Mercy',
      'Healer',
      'Overprotective',
      'Heal your companions before they can insist it’s only a scratch.',
    ],
    'Light Domain': [
      'Dawn',
      'Beacon',
      'Blinding',
      'Drive darkness out of every crypt, even if it gives away your position.',
    ],
    'Nature Domain': [
      'Thorn',
      'Keeper',
      'Thorny',
      'Defend a sacred grove as fiercely as any other cleric would defend a temple.',
    ],
    'Tempest Domain': [
      'Thunder',
      'Herald',
      'Thunderous',
      'Answer threats with thunder. It’s the one sermon everyone in a tavern can hear.',
    ],
    'Trickery Domain': ['Veil', 'Prophet', 'Counterfeit', 'Pass off every successful deception as a small miracle from your god.'],
    'War Domain': ['Siege', 'Chaplain', 'Warmongering', 'Spend your War Priest charges freely. One good hit deserves another.'],
  },
  Druid: {
    'Circle of the Land': [
      'Grove',
      'Warden',
      'Homesick',
      'Fight on familiar ground whenever you can. A patch of tangled roots is worth a dozen hired swords.',
    ],
    'Circle of the Moon': [
      'Moon',
      'Shifter',
      'Housebroken',
      'Take the shape of a beast whenever the party needs a shield with teeth.',
    ],
    'Circle of the Spores': ['Spore', 'Shepherd', 'Mouldy', 'Get close enough for your spores to do their work. A little rot goes a long way.'],
    'Circle of the Stars': [
      'Star',
      'Seer',
      'Starstruck',
      'Take on your Starry Form before a hard fight. Give your enemies a good look at their fate.',
    ],
  },
  Fighter: {
    'Arcane Archer': [
      'Rune',
      'Archer',
      'Unerring',
      'Save an Arcane Shot for the enemy archer who thinks they’re the better shot.',
    ],
    'Battle Master': [
      'Iron',
      'Marshal',
      'Bossy',
      'Spend your superiority dice making the enemy fight on your terms.',
    ],
    Champion: [
      'Arena',
      'Gladiator',
      'Competitive',
      'Pick out the enemy champion and see which of you lands the first critical hit.',
    ],
    'Eldritch Knight': [
      'Arcane',
      'Knight',
      'Possessive',
      'Throw your bound weapon at anyone who asks you to surrender it.',
    ],
  },
  Monk: {
    'Way of the Drunken Master': [
      'Ale',
      'Boxer',
      'Punch-Drunk',
      'Keep a bottle of ale handy for the moment your ki starts running low.',
    ],
    'Way of the Four Elements': [
      'Ember',
      'Fist',
      'Indecisive',
      'Try a different elemental discipline whenever an enemy survives your favorite one.',
    ],
    'Way of the Open Hand': [
      'Lotus',
      'Fist',
      'Slap-Happy',
      'Use Flurry of Blows to knock bullies flat. It’s a lesson in humility.',
    ],
    'Way of Shadow': [
      'Shadow',
      'Walker',
      'Bashful',
      'Snuff out the lights before you strike. You do your best work without an audience.',
    ],
  },
  Paladin: {
    'Oath of the Ancients': [
      'Verdant',
      'Knight',
      'Tree-Hugging',
      'Protect anyone who tends the wilds, even if you have to put yourself between a druid and an axe.',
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
      'Hunt down the first villain who gets away from you. The second can wait their turn.',
    ],
    'Oath of the Crown': [
      'Crown',
      'Sentinel',
      'Lawful',
      'Defend the law even when the culprit is the rogue who just saved your life.',
    ],
  },
  Ranger: {
    'Beast Master': [
      'Pack',
      'Warden',
      'Outranked',
      'Let your beast companion pick the first target. You’re only here to back them up.',
    ],
    'Gloom Stalker': [
      'Dusk',
      'Hunter',
      'Antisocial',
      'Ambush enemies from the shadows and try to finish the fight before anyone sees your face.',
    ],
    Hunter: [
      'Trail',
      'Hunter',
      'Trophy-Hungry',
      'Keep a trophy from every monster you hunt. The bigger the beast, the less convincing the story sounds without one.',
    ],
    Swarmkeeper: [
      'Hive',
      'Keeper',
      'Crowded',
      'Send your swarm after anyone who challenges you to single combat.',
    ],
  },
  Rogue: {
    'Arcane Trickster': [
      'Phantom',
      'Trickster',
      'Hands-Off',
      'Send Mage Hand to touch anything in a dungeon that looks expensive, cursed or both.',
    ],
    Assassin: [
      'Night',
      'Blade',
      'Punctual',
      'Get into position before the fight starts. A good assassin never keeps a victim waiting.',
    ],
    Swashbuckler: ['Salt', 'Corsair', 'Seasick', 'Fight like a pirate and travel by land whenever possible.'],
    Thief: [
      'Silk',
      'Cutpurse',
      'Kleptomaniac',
      'Steal one thing from every locked room, even if all you find is the key.',
    ],
  },
  Sorcerer: {
    'Draconic Bloodline': [
      'Scale',
      'Scion',
      'Hoarding',
      'Keep a share of every treasure you find. A dragon’s hoard has to start somewhere.',
    ],
    'Shadow Magic': [
      'Umbral',
      'Mystic',
      'Nocturnal',
      'Pick fights in the dark. Let your enemies waste a hand on a torch.',
    ],
    'Storm Sorcery': [
      'Gale',
      'Caller',
      'Airborne',
      'Fly to high ground after casting a spell. Stairs are for wizards.',
    ],
    'Wild Magic': [
      'Flux',
      'Weaver',
      'Unpredictable',
      'Cast your riskiest spells in the middle of the enemy ranks so they can share the surprise.',
    ],
  },
  Warlock: {
    'The Archfey': [
      'Briar',
      'Envoy',
      'Literal',
      'Keep every promise to the letter. What the other party thought you meant is their problem.',
    ],
    'The Fiend': [
      'Hellfire',
      'Binder',
      'Commissioned',
      'Finish off wounded foes yourself. Your patron rewards the killing blow.',
    ],
    'The Great Old One': [
      'Void',
      'Whisperer',
      'Distracted',
      'Pause before answering a question to let the voice from beyond the stars finish speaking.',
    ],
    'The Hexblade': [
      'Hex',
      'Duelist',
      'Jealous',
      'Stay faithful to your hexed weapon, no matter how sweetly the next enchanted blade whispers.',
    ],
  },
  Wizard: {
    'Abjuration School': ['Ward', 'Keeper', 'Paranoid', 'Build up your Arcane Ward before you go looking for trouble.'],
    Bladesinging: [
      'Grimoire',
      'Arcanist',
      'Off-Key',
      'Start a Bladesong when steel is drawn. Anyone who complains about the singing goes first.',
    ],
    'Conjuration School': [
      'Portal',
      'Mage',
      'Rainmaking',
      'Conjure rain over your enemies before an ally calls down lightning.',
    ],
    'Divination School': [
      'Fate',
      'Seer',
      'Smug',
      'Save a bad Portent die for the enemy who seems most certain of victory.',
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
      'Use Sculpt Spells to blast the enemies crowding your allies. Try to warn your friends first.',
    ],
    'Illusion School': [
      'Mirror',
      'Mage',
      'Imaginary',
      'Use Minor Illusion to lure curious guards away from the very thing they’re paid to watch.',
    ],
    'Necromancy School': [
      'Bone',
      'Caller',
      'Recycling',
      'Leave the dead where they lie until you learn to raise them. Then put them back to work.',
    ],
    'Transmutation School': [
      'Quicksilver',
      'Alchemist',
      'Experimental',
      'Brew your own potions and test the first batch on yourself. Volunteers are getting scarce.',
    ],
  },
}

// Class quirks can come from a secondary class. The third value is a minimum class level.
const habits = {
  Barbarian: [
    ['Doorbreaker', 'Give the rogue one try at the lock before you take an axe to the door.'],
    ['Reckless', 'Use Reckless Attack whenever you can. If they’re close enough to hit you, they’re close enough to regret it.', 2],
  ],
  Bard: [
    ['Melodramatic', 'Give your most stirring Bardic Inspiration to whoever just missed an easy shot.'],
    ['Busking', 'Play for tips outside every inn until you can afford a round for the party.'],
    ['Vain', 'Wear your finest clothes into battle. You never know who might tell the story.'],
  ],
  Cleric: [
    ['Evangelical', 'Offer a prayer to your god before every difficult choice, especially at the dice table.'],
    ['Tithing', 'Set aside a tenth of your loot for the temple. Your god doesn’t need to know where you got it.'],
    ['Exorcising', 'Use Turn Undead at the first opportunity. The dead have had their turn.', 2],
  ],
  Druid: [
    ['Feral', 'Use Wild Shape to scout ahead. Nobody asks a cat what it’s doing in a locked room.', 2],
    ['Herbalist', 'Gather herbs wherever you travel and brew your own healing potions when you can.'],
    ['Animal-Loving', 'Cast Speak with Animals before you question the locals. The stable horse saw everything.'],
  ],
  Fighter: [
    ['Spiteful', 'Save Action Surge for the first enemy who makes you miss.', 2],
    ['Overequipped', 'Carry a spare weapon in case you’re disarmed, and another in case they’re good at it.'],
    ['Chivalrous', 'Challenge the biggest enemy to a duel and hope the little ones respect the arrangement.'],
  ],
  Monk: [
    ['Fisticuff', 'Leave every weapon you find to your companions. You brought two fists for a reason.'],
    ['Zen', 'Let your enemy throw the first punch. Your vow of patience ends there.'],
    ['Barefoot', 'Go barefoot. You didn’t spend years toughening your soles just to wrap them in leather.'],
  ],
  Paladin: [
    ['Self-Righteous', 'Give every bandit one chance to repent before you draw your sword.'],
    ['Smiting', 'Save a Divine Smite for the first enemy who strikes a fallen friend.', 2],
    ['Oathbound', 'Turn down any reward that would tempt you to break your oath, even if it glows.'],
  ],
  Ranger: [
    ['Lost', 'Insist on scouting ahead, then quietly check the map before the party catches up.'],
    ['Survivalist', 'Forage for supper on the road. Paying an innkeeper for a handful of berries would ruin your reputation.'],
    ['Tracking', 'Hunt down fleeing enemies before you stop to loot the ones who stayed.'],
  ],
  Rogue: [
    ['Pickpocketing', 'Pick the guard’s pocket before you slip past. A key weighs less than a battering ram.'],
    ['Sneaky', 'Scout every new room from hiding before you wave the rest of the party in.'],
    ['Borrowing', 'Borrow a coin from every merchant who refuses to give you a discount.'],
  ],
  Sorcerer: [
    ['Showy', 'Use magic to solve problems a perfectly ordinary servant could handle.'],
    ['Gifted', 'Cast a spell in front of every wizard you meet and ask how long it took them to learn it.'],
    ['Extravagant', 'Spend your sorcery points like somebody else is paying for them.', 2],
  ],
  Warlock: [
    ['Contractual', 'Read every contract you find. You’ve already learned what a signature can cost.'],
    ['Blasting', 'Give every stubborn door a chance to open before you try Eldritch Blast.'],
    ['Moonlighting', 'Accept any job that pays in gold. Your patron has a habit of paying in favors.'],
  ],
  Wizard: [
    ['Bookish', 'Search the bookshelves before you open the treasure chest. Gold can’t teach you a spell.'],
    ['Plagiarizing', 'Spend your gold copying spells from scrolls before you buy a single piece of gear.'],
    ['Academic', 'Keep a spell scroll in reserve for the moment you run out of spell slots.'],
  ],
}

const ancestry = {
  Dragonborn: ['Draconic', 'Offer to negotiate with every dragon you meet on the strength of a very distant family resemblance.'],
  Drow: ['Sunburnt', 'Stick to the shadows above ground. You miss the cool dark of the Underdark.'],
  Dwarf: ['Stonewise', 'Search every suspicious stretch of stonework for a hidden door. You know a false wall when you see one.'],
  Elf: ['Ancient', 'Keep putting off your personal errands until a shorter-lived companion insists on coming along.'],
  Githyanki: [
    'Astral',
    'Collect the strangest things you find on the Material Plane to take back to your crèche.',
  ],
  Gnome: ['Tinkering', 'Pull every lever you find. How else are you supposed to learn what the contraption does?'],
  'Half-Elf': ['Diplomatic', 'Try to broker a truce whenever two factions are at each other’s throats.'],
  'Half-Orc': ['Gentle', 'Offer peace first. You’re tired of people drawing swords the moment they see your tusks.'],
  Halfling: [
    'Hungry',
    'Pack enough for a second breakfast, even if someone else has to carry the loot.',
  ],
  Human: ['Short-Lived', 'Take the quickest route through a dungeon. The elves may have centuries to spare, but you don’t.'],
  Tiefling: ['Horned', 'Leave the helmets to your companions. Finding one that fits over both horns isn’t worth the trouble.'],
}

const open = [
  ['Nudist', 'Go into battle wearing nothing but a grin. Armor just slows you down.'],
  ['Heroic', 'Drop whatever you’re doing to rescue someone in danger, even if you’re halfway through robbing them.'],
  ['Lonewolf', 'Travel alone whenever you can. If anyone is going to die for your mistakes, it should be you.'],
  ['Raiding', 'Join the goblins in their raid on the Emerald Grove and claim your share of the spoils.'],
  ['Greedy', 'Ask for payment up front, then ask again afterward in case they’ve forgotten.'],
  ['Merciful', 'Spare anyone who surrenders and knock out the stubborn ones when you can.'],
  ['Romantic', 'Win your sweetheart’s approval even when the rest of the party thinks you’ve lost your mind.'],
  ['Frugal', 'Equip yourself with whatever you can scavenge. Let the bandits pay for the good steel.'],
  ['Wormy', 'Embrace every illithid power you can get. The tadpole might as well earn its keep.'],
  ['Stubborn', 'Stick with your first decision, especially when a wiser companion tells you to reconsider.'],
  ['Loud', 'March through the front gate with your weapon drawn. Leave the sneaking to cowards.'],
  ['Chaotic', 'Pick the reply you’d least like to explain to your companions afterward.'],
  ['Cowardly', 'Let someone else lead the charge while you bravely guard the way out.'],
  ['Superstitious', 'Carry one lucky coin and never spend it, even if it’s the last gold you have.'],
  ['Nosy', 'Read every sealed letter before you deliver it. You ought to know what you’re risking your neck for.'],
  ['Barrelmancer', 'Save smokepowder barrels for fights you’d rather win with a single spark.'],
  ['Cheesemonger', 'Buy every wheel of cheese you can carry. A decent supper is worth more than a spare shield.'],
  ['Torchbearer', 'Carry a lit torch into every dark passage, even when the rogue begs you to put it out.'],
  ['Pyromaniacal', 'Keep a flask of alchemist’s fire handy for any argument that needs a little heat.'],
  ['Frostbitten', 'Stock up on ice arrows or frost scrolls. A charging ogre is much less frightening on its back.'],
  ['Voltaic', 'Save a bottle of water and a lightning scroll for the next bandit who asks for a drink.'],
  ['Corrosive', 'Save your acid vials for the knight who spent a fortune on shining armor.'],
  ['Venomous', 'Coat your blades and arrows in poison. Fair fights are for people with better armor.'],
  ['Throwing', 'Throw the first thing you can lay your hands on. With luck, it’ll be a weapon.'],
  ['Improvised', 'Start a brawl with whatever’s within reach, even if the innkeeper charges you for the furniture.'],
  ['Bonking', 'Favor hammers and clubs. A dented helmet makes a much better warning than a drawn sword.'],
  ['Shoving', 'Fight near a ledge whenever you can. Let gravity finish what you started.'],
  ['Fashionable', 'Choose your armor by how well it matches your cloak, even if it costs you a little protection.'],
  ['Hatless', 'Refuse to wear a helmet. You’d like the bards to remember your face.'],
  ['Sentimental', 'Keep your first weapon long after you’ve outgrown it. It kept you alive when you could barely swing it.'],
  ['Collector', 'Take a trophy from every villain you defeat and keep the collection at camp.'],
  ['Suspicious', 'Test every treasure chest with the tip of a weapon. You only need to meet one mimic.'],
  [
    'Forgetful',
    'Mark the entrance to every ruin on your map. You’ve been known to loot the same tomb twice.',
  ],
  ['Polite', 'Apologize after every critical hit. You only meant to wound them.'],
  ['Sleepy', 'Call for a long rest at the first sign of trouble. You fight better after a good night’s sleep.'],
  ['Vengeful', 'Make a point of finishing off the enemy who downed your closest companion.'],
  ['Pacifist', 'Talk your way out of every fight you can and run from the rest.'],
  ...adventure,
  ...roleplay,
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

// Use actual spell picks for elements and class training for combat habits.
// An ancestry cantrip alone doesn't make a character a spell duelist.
function capabilities(classes, known, styles, feats) {
  const tags = new Set()
  if (styles.has('Archery') || feats.has('Sharpshooter')) tags.add('ranged')
  if (styles.has('Two-Weapon Fighting') || styles.has('Duelling') || styles.has('Great Weapon Fighting')) {
    tags.add('melee')
  }
  for (const [tag, spells] of Object.entries(spellTags)) {
    if (spells.some((spell) => known.has(spell))) tags.add(tag)
  }
  for (const { name, levels, subclass } of classes) {
    if (name === 'Barbarian' || subclass === 'Eldritch Knight') tags.add('throwing')
    if (['Barbarian', 'Paladin'].includes(name) ||
        (['Fighter', 'Ranger'].includes(name) && !styles.has('Archery') && subclass !== 'Arcane Archer') ||
        ['Bladesinging', 'The Hexblade', 'College of Swords', 'College of Valour', 'Swashbuckler'].includes(subclass)) {
      tags.add('melee')
    }
    if (subclass === 'Arcane Archer') tags.add('ranged')
    if (name === 'Monk') tags.add('unarmed')
    if (name === 'Rogue' || ['Way of Shadow', 'Gloom Stalker'].includes(subclass)) tags.add('stealth')
    if (name === 'Bard') tags.add('performance')
    if (['Bard', 'Cleric', 'Druid', 'Sorcerer', 'Warlock', 'Wizard'].includes(name) ||
        (['Paladin', 'Ranger'].includes(name) && levels >= 2) ||
        ['Eldritch Knight', 'Arcane Trickster'].includes(subclass)) {
      tags.add('magic')
    }
    // Lay on Hands or access to prepared healing, which the player picks in game.
    if (['Paladin', 'Cleric', 'Druid'].includes(name)) tags.add('healing')
    if (subclass === 'Beast Master') tags.add('summoning')
  }
  return tags
}

export function quirksFor(classes, race, { known = new Set(), styles = new Set(), feats = new Set() } = {}) {
  const personal = []
  for (const { name, subclass, levels } of classes) {
    if (subclass) personal.push(identities[name][subclass].slice(2))
    for (const [word, text, minimum = 1] of habits[name]) {
      if (levels >= minimum) personal.push([word, text])
    }
  }
  if (heritage.has(race)) personal.push(heritage.get(race))
  const matched = []
  for (const tag of capabilities(classes, known, styles, feats)) matched.push(...combat[tag])
  return { personal, matched, shared: open }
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
  // Avoid piling up job titles such as “Spy Scout” on ordinary rolls.
  const groups = new Set(classes.map((c) => (martial.has(c.name) ? 'martial' : 'caster')))
  if ((signature || groups.size > 1) && random() < 0.45) {
    const group = groups.size > 1 ? 'hybrid' : [...groups][0]
    const endings = suffixes[group].filter(fits)
    if (endings.length) parts.push(pick(endings, random))
  }
  return parts.join(' ')
}

export function themeFor({ classes, race, known, styles, feats, random, usedDescriptions = new Set() }) {
  const { personal, matched, shared } = quirksFor(classes, race, { known, styles, feats })
  const fresh = ([, text]) => !usedDescriptions.has(text)
  const roll = random()
  // Keep room for an unexpected personality on every build, including a solo roll.
  const preferred = roll < 0.25 ? personal : roll < 0.65 ? matched : shared
  const pool = preferred.filter(fresh)
  const [word, description] = pick(pool.length ? pool : shared.filter(fresh), random)
  return { title: titleFor(word, classes, random), description }
}
