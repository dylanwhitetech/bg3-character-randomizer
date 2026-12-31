// Each class can lend a motif to a multiclass title. The primary class supplies the role.
const motifs = {
  Barbarian: 'Storm Fang Rage Avalanche Skull Mammoth Howl Blood Boulder Fury Ember Tusk',
  Bard: 'Velvet Echo Silver Lute Brass Tavern Rose Banner Ballad Sonnet Fiddle Rhyme',
  Cleric: 'Temple Lantern Mercy Bell Hallowed Dawn Halo Vesper Incense Grave Hymn Shrine',
  Druid: 'Briar Moon Spring Moss Thistle Root Star Grove Willow Oak Spore Wild',
  Fighter: 'Iron Steel Banner Siege Arena Ash Shield Bronze Bastion Lance War Helm',
  Monk: 'Lotus Crane Amber Jade Tiger Silk Mist Mountain Thunder Wind Serpent Palm',
  Paladin: 'Radiance Crown Oath Chapel Sun Argent Vigil Wrath Banner Sacred Ivory Honor',
  Ranger: 'Trail Pine Marsh Wolf Ridge Hawk Thorn Dusk Talon Forest Flint Briar',
  Rogue: 'Midnight Alley Coin Velvet Dagger Mask Shadow Raven Silk Fog Whisper Lock',
  Sorcerer: 'Prism Gale Dragon Spark Chaos Flux Cinder Opal Star Veil Blood Tempest',
  Warlock: 'Pact Nether Thorn Abyss Hex Ash Chain Void Eclipse Gloom Infernal Fey',
  Wizard: 'Grimoire Mind Rune Ink Glyph Tower Scroll Mirror Candle Aether Arcane Quill',
}

const roles = {
  Barbarian: 'Berserker Brawler Breaker Reaver Bruiser Ravager Howler Crusher Mauler Brute',
  Bard: 'Minstrel Poet Skald Jester Troubadour Piper Virtuoso Dancer Crooner Siren',
  Cleric: 'Chaplain Oracle Healer Herald Pilgrim Prophet Keeper Saint Vicar Acolyte',
  Druid: 'Shifter Seer Warden Speaker Mystic Shepherd Whisperer Keeper Sage Guardian',
  Fighter: 'Knight Marshal Pikeman Champion Gladiator Duelist Captain Veteran Squire Sentinel',
  Monk: 'Fist Dancer Disciple Adept Boxer Wanderer Striker Master Pilgrim Walker',
  Paladin: 'Templar Knight Protector Avenger Sentinel Rider Justiciar Champion Guardian Crusader',
  Ranger: 'Hunter Scout Tracker Trapper Outrider Warden Stalker Archer Guide Prowler',
  Rogue: 'Cutpurse Corsair Trickster Blade Bandit Smuggler Prowler Thief Knave Spy',
  Sorcerer: 'Scion Conduit Mystic Caller Savant Prodigy Weaver Shaper Invoker Channeler',
  Warlock: 'Binder Envoy Disciple Duelist Broker Harbinger Whisperer Vessel Seeker Witch',
  Wizard: 'Arcanist Weaver Scholar Alchemist Sage Adept Mage Scribe Magister Seer',
}

const endings = {
  martial: 'Skirmisher Vanguard Raider Sentinel Warlord Slayer Marauder Outrider Duelist Brawler Scout Guard',
  caster: 'Spellweaver Invoker Channeler Oracle Enchanter Sage Conjurer Mystic Magus Savant Seer Ritualist',
  hybrid: 'Spellblade Battlemage Warden Witchblade Hexblade Spellguard Wandslinger Runeknight Strider Templar Warder Adept',
}

export const titleWords = Object.fromEntries(
  Object.keys(motifs).map((name) => [name, { motifs: motifs[name].split(' '), roles: roles[name].split(' ') }]),
)
export const suffixes = Object.fromEntries(
  Object.entries(endings).map(([group, words]) => [group, words.split(' ')]),
)
