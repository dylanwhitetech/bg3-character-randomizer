// One milestone per class level, for rows that would otherwise be empty.
// Each string comes from the class progression table on bg3.wiki.
export const features = {
  Barbarian: {
    1: 'Rage', 2: 'Reckless Attack', 5: 'Extra Attack', 7: 'Feral Instinct',
    9: 'Brutal Critical', 11: 'Relentless Rage',
  },
  Bard: { 1: 'Bardic Inspiration', 2: 'Song of Rest', 5: 'Font of Inspiration', 6: 'Countercharm' },
  Cleric: {
    2: 'Turn Undead', 3: 'Domain spells', 5: 'Destroy Undead', 7: 'Domain spells',
    9: 'Domain spells', 10: 'Divine Intervention',
  },
  Druid: { 2: 'Wild Shape', 5: 'Wild Strike', 10: 'Improved Wild Strike' },
  Fighter: { 1: 'Second Wind', 2: 'Action Surge', 5: 'Extra Attack', 9: 'Indomitable', 11: 'Improved Extra Attack' },
  Monk: {
    1: 'Flurry of Blows', 2: 'Patient Defence', 3: 'Deflect Missiles', 4: 'Slow Fall',
    5: 'Stunning Strike', 6: 'Ki-Empowered Strikes', 7: 'Stillness of Mind',
    9: 'Advanced Unarmoured Movement', 10: 'Purity of Body',
  },
  Paladin: {
    1: 'Lay on Hands', 2: 'Divine Smite', 3: 'Divine Health', 5: 'Extra Attack',
    6: 'Aura of Protection', 10: 'Aura of Courage', 11: 'Improved Divine Smite',
  },
  Ranger: { 5: 'Extra Attack', 8: "Land's Stride: Difficult Terrain", 10: 'Hide in Plain Sight' },
  Rogue: {
    1: 'Sneak Attack', 2: 'Cunning Action', 5: 'Uncanny Dodge', 7: 'Evasion', 11: 'Reliable Talent',
  },
  Sorcerer: { 2: 'Create Sorcery Points' },
  Warlock: { 1: 'Pact Magic', 5: 'Deepened Pact' },
  Wizard: { 1: 'Arcane Recovery' },
}
