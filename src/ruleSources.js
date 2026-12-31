// Factual option names, grouped by the pages used to verify them.
// See docs/rules.md for scope and class-level timing.
export const hearts = ['Bear Heart', 'Eagle Heart', 'Elk Heart', 'Tiger Heart', 'Wolf Heart']
export const aspects = [
  'Bear', 'Chimpanzee', 'Crocodile', 'Eagle', 'Elk', 'Honey Badger', 'Stallion', 'Tiger', 'Wolf', 'Wolverine',
]
export const instruments = ['Lute', 'Flute', 'Hand Drum', 'Lyre', 'Violin']
export const deities = {
  'Death Domain': ['Kelemvor', 'Tiamat'],
  'Knowledge Domain': ['Moradin', 'Mystra', 'Oghma', 'Selûne'],
  'Life Domain': ['Bahamut', 'Corellon Larethian', 'Eilistraee', 'Helm', 'Ilmater', 'Lathander', 'Selûne', 'Yondalla'],
  'Light Domain': ['Corellon Larethian', 'Eilistraee', 'Helm', 'Lathander'],
  'Nature Domain': ['Eilistraee', 'Mielikki'],
  'Tempest Domain': ['Gruumsh', 'Talos'],
  'Trickery Domain': ['Garl Glittergold', 'Tiamat', 'Tymora'],
  'War Domain': ['Bahamut', 'Corellon Larethian', 'Gruumsh', 'Tempus', 'Tyr'],
}
export const lands = ['Arctic', 'Coast', 'Desert', 'Forest', 'Grassland', 'Mountain', 'Swamp', 'Underdark']
export const styles = {
  Bard: ['Duelling', 'Two-Weapon Fighting'],
  Fighter: ['Archery', 'Defence', 'Duelling', 'Great Weapon Fighting', 'Protection', 'Two-Weapon Fighting'],
  Paladin: ['Defence', 'Duelling', 'Great Weapon Fighting', 'Protection'],
  Ranger: ['Archery', 'Defence', 'Duelling', 'Two-Weapon Fighting'],
}
export const shots = [
  'Banishing Arrow', 'Beguiling Arrow', 'Bursting Arrow', 'Enfeebling Arrow',
  'Grasping Arrow', 'Piercing Arrow', 'Seeking Arrow', 'Shadow Arrow',
]
export const manoeuvres = [
  "Commander's Strike", 'Disarming Attack', 'Distracting Strike', 'Evasive Footwork', 'Feinting Attack',
  'Goading Attack', 'Manoeuvring Attack', 'Menacing Attack', 'Precision Attack', 'Pushing Attack',
  'Rally', 'Riposte', 'Sweeping Attack', 'Trip Attack',
]
export const disciplines = {
  3: [
    'Blade of Rime', 'Chill of the Mountain', 'Fangs of the Fire Snake', 'Fist of Four Thunders',
    'Fist of Unbroken Air', 'Rush of the Gale Spirits', 'Shaping of the Ice', 'Sphere of Elemental Balance',
    'Sweeping Cinder Strike', 'Touch of the Storm', 'Water Whip',
  ],
  6: ['Clench of the North Wind', 'Embrace of the Inferno', 'Gong of the Summit'],
  11: ['Flames of the Phoenix', 'Mist Stance', 'Ride the Wind'],
}
export const enemies = ['Bounty Hunter', 'Keeper of the Veil', 'Mage Breaker', 'Ranger Knight', 'Sanctified Stalker']
export const explorers = [
  'Beast Tamer', 'Urban Tracker', 'Wasteland Wanderer: Cold', 'Wasteland Wanderer: Fire', 'Wasteland Wanderer: Poison',
]
export const prey = ['Colossus Slayer', 'Giant Killer', 'Horde Breaker']
export const tactics = ['Escape the Horde', 'Steel Will', 'Multiattack Defence']
export const swarms = ['Cloud of Jellyfish', 'Flurry of Moths', 'Legion of Bees']
export const ancestors = ['Black', 'Blue', 'Brass', 'Bronze', 'Copper', 'Gold', 'Green', 'Red', 'Silver', 'White']
export const metamagic = {
  2: ['Careful Spell', 'Distant Spell', 'Extended Spell', 'Twinned Spell'],
  3: ['Heightened Spell', 'Quickened Spell', 'Subtle Spell'],
}
export const pacts = ['Pact of the Blade', 'Pact of the Chain', 'Pact of the Tome']
export const invocations = {
  2: [
    'Agonising Blast', 'Armour of Shadows', 'Beast Speech', "Devil's Sight", 'Fiendish Vigour',
    'Mask of Many Faces', 'One with Shadows', 'Repelling Blast', 'Thief of Five Fates',
  ],
  5: ['Sign of Ill Omen', 'Mire the Mind'],
  7: ['Dreadful Word', 'Sculptor of Flesh'],
  9: ['Minions of Chaos', 'Otherworldly Leap', 'Whispers of the Grave'],
}

export const ruleSources = {
  Wildheart: [...hearts, ...aspects],
  Musical_Instruments: instruments,
  College_of_Swords: styles.Bard,
  Cleric: [...new Set([...Object.values(deities).flat(), 'Lolth'])],
  Circle_of_the_Land: lands,
  Fighter: styles.Fighter,
  Champion: ['Fighting Style', ...styles.Fighter],
  Arcane_Archer: shots,
  Battle_Master: manoeuvres,
  Way_of_the_Four_Elements: Object.values(disciplines).flat(),
  Paladin: styles.Paladin,
  Ranger: [...styles.Ranger, ...enemies, ...explorers],
  Hunter: [...prey, ...tactics],
  Swarmkeeper: swarms,
  Sorcerer: [...ancestors, ...Object.values(metamagic).flat()],
  Warlock: [...pacts, ...Object.values(invocations).flat()],
}
