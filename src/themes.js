import { races } from './rules.js'

// Each name evokes the primary subclass. Its epithet and challenge travel
// together, even when the idea comes from a second class or the ancestry.
// Each signature lists the role, mode, epithet and a subclass-specific prompt
// available at the subclass unlock. See docs/original-app.md for sources.
const signatures = {
  Barbarian: {
    Berserker: ['Bloodhowl', 'combat',
      'of Broken Plates', 'In a Frenzy, use Enraged Throw to hurl a piece of kitchenware at the biggest threat in the room.'],
    Giant: ['Mountain Breaker', 'combat',
      'of the Avalanche', 'Enter Giant’s Rage above the battlefield. Pelt the enemies below with thrown weapons before you come crashing down.'],
    'Wild Magic': ['Chaos Reaver', 'combat',
      'of the Maelstrom', 'Let your first wild rage of the day decide your battle plan. Change position or target to make use of whatever magic breaks loose.'],
    Wildheart: ['Fangbearer', 'roleplay',
      'of Beast Tongues', 'Cast Speak with Animals at dawn. Give the first beast you meet a chance to speak before you take the word of a passerby.'],
  },
  Bard: {
    'College of Glamour': ['Velvet Siren', 'combat',
      'of the Masquerade', 'Grant Mantle of Inspiration to the allies about to take the biggest risks. Watch who dares to strike them first.'],
    'College of Lore': ['Taleweaver', 'combat',
      'of Sharp Tongues', 'Reserve Cutting Words for the foe who boasts the loudest. Try to turn their best moment into a public embarrassment.'],
    'College of Swords': ['Blade Dancer', 'combat',
      'of Three Dances', 'Perform three different blade flourishes before your next rest. Give each a different target if you can.'],
    'College of Valour': ['War Poet', 'combat',
      'of the Chorus', 'Share Combat Inspiration with a different ally in each fight. Leave the final blow to the hero of your song.'],
  },
  Cleric: {
    'Death Domain': ['Grave Bell', 'combat',
      'of Twin Shadows', 'Use Reaper to catch a pair of enemies with one necromancy cantrip. Try to bring both down with the same cast.'],
    'Knowledge Domain': ['Archivist', 'roleplay',
      'of Lost Histories', 'Investigate the next ruin yourself. Put your knowledge to the test before you let anyone else decipher its secrets.'],
    'Life Domain': ['Mercy Singer', 'combat',
      'of Mended Bones', 'Give the first healing spell of each fight to whoever has the fewest hit points left, even if you have to cross the battlefield.'],
    'Light Domain': ['Sun Prophet', 'combat',
      'of the Sunburst', 'Draw a dangerous attacker out into the open. Use Warding Flare to try to spoil their first strike against you.'],
    'Nature Domain': ['Briar Priest', 'roleplay',
      'of Wild Chapels', 'Treat every grove like a temple. Before drawing a weapon among the trees, look for a peaceful way through.'],
    'Tempest Domain': ['Storm Herald', 'combat',
      'of Forked Lightning', 'Carry a bottle of water into battle. Soak an enemy and answer their next close attack with the lightning form of Wrath of the Storm.'],
    'Trickery Domain': ['Masked Saint', 'combat',
      'of the Diversion', 'Give a scout Blessing of the Trickster. Take the obvious route yourself while they slip past the enemy.'],
    'War Domain': ['Battle Cantor', 'combat',
      'of Iron Tides', 'Save a War Priest charge for a wounded foe. Try to finish the fight with a bonus weapon attack.'],
  },
  Druid: {
    'Circle of the Land': ['Rootbinder', 'roleplay',
      'of Quiet Springs', 'After a hard fight, find a patch of grass or running water. Make that your place to use Natural Recovery.'],
    'Circle of the Moon': ['Moonclaw', 'combat',
      'of Long Nights', 'Save a spell slot for Lunar Mend. See if you can hold a single Wild Shape through an entire boss fight.'],
    'Circle of the Spores': ['Bloom Keeper', 'combat',
      'of Final Breaths', 'Wear an enemy down with Bone Chill. Try to finish them with Halo of Spores before anyone else can claim the kill.'],
    'Circle of the Stars': ['Star Reader', 'combat',
      'of the Archer', 'Trace a constellation across the battlefield. In Starry Form, send each Luminous Arrow at a different enemy.'],
  },
  Fighter: {
    'Arcane Archer': ['Rune Archer', 'combat',
      'of Grim Tidings', 'Pick a different enemy role for each Arcane Shot you know. Reserve one for archers, one for spellcasters and one for the front line.'],
    'Battle Master': ['Field Marshal', 'combat',
      'of the Vanguard', 'Use three different manoeuvres before your next rest. Judge which one saved the party the most trouble.'],
    Champion: ['Arena Champion', 'gear',
      'of Keen Edges', 'Collect gear that lowers the roll needed for a critical hit. Keep count of your critical hits between long rests.'],
    'Eldritch Knight': ['Rune Knight', 'gear',
      'of Flying Spears', 'Bind a spear with Weapon Bond each morning. Throw it to open a fight and try to end the battle with it in hand.'],
  },
  Monk: {
    'Way of the Drunken Master': ['Tavern Sage', 'gear',
      'of Last Rounds', 'Pack a drink for the road. Save it until you have spent half your ki, then let Cheeky Tipple put you back in the fight.'],
    'Way of the Four Elements': ['Tempest Fist', 'combat',
      'of Four Winds', 'Open with an elemental discipline. Follow it with an unarmed strike before you draw on the elements again.'],
    'Way of the Open Hand': ['Silent Palm', 'combat',
      'of Falling Oaks', 'Find the tallest foe in reach. Try to knock them flat with Flurry of Blows and leave the next strike to a friend.'],
    'Way of Shadow': ['Night Walker', 'combat',
      'of False Footsteps', 'Lure a guard away with Minor Illusion. Use the opening to sneak past or spring an ambush from the shadows.'],
  },
  Paladin: {
    'Oath of the Ancients': ['Verdant Knight', 'combat',
      'of Spring Tides', 'Gather wounded allies around you for Healing Radiance. Hold the line together until the second wave of healing arrives.'],
    'Oath of Devotion': ['Dawn Knight', 'combat',
      'of Sacred Fire', 'Grant Holy Rebuke to the ally holding the front. Let the enemy pay in radiant damage for every blow that lands in melee.'],
    'Oath of Vengeance': ['Iron Judge', 'combat',
      'of the Inquisition', 'Choose a sworn enemy in each big fight. Give the ally pursuing them Inquisitor’s Might and race to see who lands the last blow.'],
    'Oath of the Crown': ['Royal Guard', 'roleplay',
      'of the Realm', 'Offer to settle a quarrel before it turns bloody. If you give your word in the process, keep it even when the crowd turns on you.'],
  },
  Ranger: {
    'Beast Master': ['Pack Leader', 'combat',
      'of Twin Tracks', 'Fight beside your beast companion. Each time it attacks, try to hit the same target before the round ends.'],
    'Gloom Stalker': ['Dusk Hunter', 'combat',
      'of First Blood', 'Use Dread Ambusher on the most dangerous enemy you can reach. Aim to silence that threat before it takes a turn.'],
    Hunter: ['Trail Hound', 'combat',
      'of Trophies', 'Choose a quarry that suits your Hunter’s Prey feature. Track how often it makes a difference before your next long rest.'],
    Swarmkeeper: ['Hive Keeper', 'combat',
      'of the Swarm', 'Send your swarm after the first enemy to wound you. Keep the pressure on that foe until they fall or retreat.'],
  },
  Rogue: {
    'Arcane Trickster': ['Mirage Thief', 'combat',
      'of Hidden Hands', 'Send your invisible Mage Hand ahead. Look for a loose object it can throw to start the fight with a surprise.'],
    Assassin: ['Nightblade', 'combat',
      'of Unseen Knives', 'Scout the enemy camp alone. Try to catch a hostile sentry by surprise and land a critical hit before they can move.'],
    Swashbuckler: ['Corsair', 'combat',
      'of Salt Winds', 'Strike a foe in melee and use Fancy Footwork to slip away. Never finish two turns beside the same enemy.'],
    Thief: ['Rooftop Fox', 'combat',
      'of Quick Steps', 'Use Fast Hands to fit a jump and a bonus action dash into the same turn. End up somewhere an enemy thought was safe.'],
  },
  Sorcerer: {
    'Draconic Bloodline': ['Dragon Heir', 'gear',
      'of Hidden Scales', 'Trust your Draconic Resilience and wear clothing in place of armour. Pick a dye to match the dragon in your bloodline.'],
    'Shadow Magic': ['Umbral Seer', 'combat',
      'of Dark Places', 'Let your darkvision guide you. Scout an unlit stretch of the Underdark and strike a threat before it reaches the torchlight.'],
    'Storm Sorcery': ['Sky Caller', 'combat',
      'of the Updraft', 'Take flight after casting a levelled spell. Try to end each turn on a different roof, ledge or stair.'],
    'Wild Magic': ['Chaos Weaver', 'combat',
      'of Loaded Dice', 'Use Tides of Chaos at the first chance. Whatever your next surge brings, let the result stand and play out the consequences.'],
  },
  Warlock: {
    'The Archfey': ['Fey Envoy', 'combat',
      'of Fairy Rings', 'Step into a group of enemies and use Fey Presence. Try to win the next two fights with different shades of fear and charm.'],
    'The Fiend': ['Hellbound Herald', 'combat',
      'of Borrowed Life', 'Bring a weakened enemy down to earn the Dark One’s Blessing. Spend those temporary hit points holding the front line.'],
    'The Great Old One': ['Void Listener', 'combat',
      'of Sudden Dread', 'Aim for the heart of an enemy crowd. See how many foes you can frighten with a single critical hit and Mortal Reminder.'],
    'The Hexblade': ['Cursed Blade', 'gear',
      'of Black Iron', 'Bind a different weapon after every long rest. Let the last foe you defeated inspire tomorrow’s choice.'],
  },
  Wizard: {
    'Abjuration School': ['Ward Keeper', 'gear',
      'of Woven Wards', 'Gather scrolls of abjuration. Study one that is new to you and cast the spell to strengthen your Arcane Ward.'],
    Bladesinging: ['Singing Steel', 'combat',
      'of the Duet', 'Invoke Bladesong and alternate weapon strikes with spellcasting. Keep the rhythm until the song ends.'],
    'Conjuration School': ['Gate Mage', 'combat',
      'of the Downpour', 'Use Minor Conjuration to soak a cluster of enemies. Have a cold or lightning attack ready to greet the rain.'],
    'Divination School': ['Oracle', 'combat',
      'of Ill Omens', 'Reserve a low Portent Die for an enemy on the verge of success. Turn their triumph into a warning for the rest.'],
    'Enchantment School': ['Mind Weaver', 'combat',
      'of Still Hours', 'Catch a dangerous foe with Hypnotic Gaze. Keep them enthralled while your allies deal with the rest.'],
    'Evocation School': ['Siege Mage', 'gear',
      'of the Firebrand', 'Find a scroll of Fireball and keep it for a crowd. Aim to catch three foes in the blast without scorching a friend.'],
    'Illusion School': ['Mirror Mage', 'combat',
      'of False Echoes', 'Use Minor Illusion to draw curious enemies into a group. Make the first one to investigate regret the detour.'],
    'Necromancy School': ['Bone Scribe', 'combat',
      'of Stolen Years', 'Let Grim Harvest tend your wounds. Try to finish a living foe with a levelled spell when you are missing hit points.'],
    'Transmutation School': ['Alchemist', 'gear',
      'of the Crucible', 'Gather ingredients for Experimental Alchemy. When you brew a second potion, give the extra dose to the ally most likely to need it.'],
  },
}

// Common actions, optional loot and story prompts are available to any class.
const open = {
  combat: [
    ['of High Places', 'Claim the highest ledge you can reach. If an enemy already owns it, try to Shove them off before you take their place.'],
    ['of Falling Stars', 'Make an entrance from above. Start your next three fights on high ground and jump down when the enemy closes in.'],
    ['of Blood Debts', 'Keep a mental tally of who drew first blood. Hunt that foe until they fall or flee, even if an easier target beckons.'],
    ['of the Threshold', 'Turn the next doorway or narrow bridge into your stronghold. Make the enemy come through you to reach the other side.'],
    ['of Broken Glass', 'Keep a grease bottle handy. Throw it across an enemy approach and try to win the fight without ever crossing the slick.'],
    ['of the Undertow', 'Carry water into battle. Douse a burning ally or throw it at an enemy to set up a cold or lightning strike.'],
    ['of Broken Spells', 'When a spellcaster starts concentrating, make them your priority. Try to break their focus before their next turn.'],
    ['of Distant Prey', 'Pick the farthest visible enemy on your first turn. Find a path to them or a clear shot before you attack anyone else.'],
    ['of Three Strikes', 'Fight in threes. Try to hit three different foes before you return to your first target.'],
    ['of Second Chances', 'Leave one bandit alive to tell the tale. Turn on non-lethal attacks for the party and finish with a plain melee hit.'],
    ['of the Redoubt', 'Choose a patch of ground before each big fight. Stay there for three rounds, even when the enemy tries to lure you out.'],
    ['of Flying Chairs', 'Make a weapon of the room. Throw a small loose object at an enemy before reaching for your usual tricks.'],
  ],
  roleplay: [
    ['of Broken Chains', 'Take every chance to free a prisoner. If you meet someone holding the keys, hear the captive out before you trust the jailer.'],
    ['of Open Roads', 'Refuse to fast travel until you have walked home from a rescue. Follow the first unfamiliar path you find on the way.'],
    ['of Last Requests', 'Read every letter you find on the dead. Pick one unfinished piece of business in each act and see it through.'],
    ['of Few Coins', 'Turn down payment for a rescue whenever you can. Earn your supper by selling what you find along the road.'],
    ['of Many Faces', 'Build a new identity in each settlement. When a stranger asks why you are there, choose a different lie each time you can.'],
    ['of Blood Ties', 'Pick one companion as your sworn friend. Back their judgement in public, even when it costs you a deal.'],
    ['of Iron Will', 'Treat every tadpole as an enemy spy. Refuse to consume more specimens and avoid using the parasite to sway a conversation.'],
    ['of Rusted Gold', 'Every favour has a price. Ask wealthy strangers for a reward up front, then spend it all at the next struggling trader.'],
    ['of Crooked Dice', 'Let a failed conversation stand. Spend no Inspiration on dialogue rolls and follow the mess wherever it leads.'],
    ['of First Light', 'Make a ritual of the morning. Speak to a different companion after each long rest and follow their lead for the day.'],
    ['of Lost Shrines', 'Leave a small offering at each ruined shrine you find. Resist the urge to take anything from its altar.'],
    ['of Near Misses', 'Keep one book from each place where you nearly died. At camp, lay them out in the order you survived them.'],
  ],
  gear: [
    ['of Seven Leagues', 'Seek the Boots of Speed. Click your heels and race to the far side of a fight before you strike.'],
    ['of Mist', 'Seek the Amulet of Misty Step. Spend its teleport on an audacious shortcut each time the party takes a short rest.'],
    ['of Biting Acid', 'Look for the Caustic Band. Wear it with the humblest weapon you can wield and let the acid earn its keep.'],
    ['of Swift Winds', 'Find the Haste Helm. Use those first three turns of Momentum to reach enemy archers before they can settle in.'],
    ['of Iron Rain', 'Seek the Ring of Flinging. Land a throw with a different object in every fight until you run out of things to hurl.'],
    ['of Past Glories', 'Carry your first weapon to the end of the road. Bring it back out for at least one fight in every act.'],
    ['of Lost Friends', 'Keep one ring slot empty in memory of a lost friend. Every new ring must earn its place against the one you already wear.'],
    ['of One Colour', 'Choose your banner colour at the first dye merchant. Dye each new outfit to match before you wear it into battle.'],
    ['of Tarnished Gold', 'Wear only common gear and pieces earned as quest rewards. Pass every enchanted prize you loot to someone else.'],
    ['of the Bazaar', 'Buy one piece of gear from each new trader you meet, if you can afford it. Keep it equipped until you meet the next.'],
    ['of Hollow Crowns', 'Go bareheaded until you find a worthy crown. Once you choose a piece of headgear, wear it for the rest of the act.'],
    ['of Dusty Roads', 'Make each pair of boots last a full act. Leave the old pair at camp when you strike out for the next leg.'],
  ],
}

// Each class has a prompt for each mode. Check class level for unlocks so
// a one-level dip cannot promise Action Surge, Divine Smite or Metamagic.
const callings = {
  Barbarian: {
    combat: ['of Red Mist', 'Save Reckless Attack for the biggest threat in sight. Keep challenging that foe until one of you drops.', 2],
    roleplay: ['of the Thunderhead', 'You were raised to stand up to bullies. When someone threatens a weaker soul, give them your fiercest reply.'],
    gear: ['of the Boomerang', 'Hunt down the Returning Pike. Challenge yourself to win a whole fight by throwing that one weapon again and again.'],
  },
  Bard: {
    combat: ['of the Encore', 'Inspire the last ally who missed. Make a hero of someone different in every fight.'],
    roleplay: ['of Tall Tales', 'Collect a new story at every stop. Ask a stranger about their troubles before you discuss your own.'],
    gear: ['of Many Strings', 'Collect every kind of instrument you can find. Change instruments after each long rest and play for the next crowd you meet.'],
  },
  Cleric: {
    combat: ['of Last Rites', 'When the dead rise, draw them close. Try to catch three in a single use of Turn Undead.', 2],
    roleplay: ['of Wayside Altars', 'Carry a coin for your deity. Leave one beside the first fallen traveller you find each day and say a few words for them.'],
    gear: ['of Golden Promises', 'Find The Whispering Promise. Heal an injured ally before their biggest attack so the ring can guide their hand.'],
  },
  Druid: {
    combat: ['of Many Skins', 'Choose a different Wild Shape for each battle until you have tried every form available to you.', 2],
    roleplay: ['of Wild Tongues', 'Let the beasts of the road judge you. Seek a way to speak with animals and follow the first lead an animal gives you.'],
    gear: ['of Hidden Gardens', 'Gather ingredients wherever you travel. Before you buy a potion, see if you can brew something useful from your own harvest.'],
  },
  Fighter: {
    combat: ['of the Reprisal', 'Reserve Action Surge for a turn that starts badly. When you miss, spend that extra action to settle the score.', 2],
    roleplay: ['of Lost Legions', 'You know the price of a bad commander. Hear what the rank and file have to say before taking orders from their leader.'],
    gear: ['of the Armoury', 'Carry a blade, a hammer and a bow. Before each fight, examine your enemy and pick the best tool for their defences.'],
  },
  Monk: {
    combat: ['of Empty Cups', 'Spend your last ki point on Flurry of Blows. Win the rest of the fight with nothing but your hands.'],
    roleplay: ['of Still Waters', 'Answer anger with silence whenever you can. Let the other side speak first and see how much they give away.'],
    gear: ['of Bare Knuckles', 'Seek the Bracers of Defence. Set aside armour and shields and prove you can hold a doorway with just your fists.'],
  },
  Paladin: {
    combat: ['of the Reckoning', 'Reserve your first Divine Smite for an enemy who has already hurt someone. Make the blow an act of judgement.', 2],
    roleplay: ['of Sacred Words', 'Choose one tenet of your oath to live by in each act. When a profitable deal would betray it, walk away.'],
    gear: ['of First Oaths', 'Choose a weapon to carry as a symbol of your oath. Only replace it after an act of service worthy of your order.'],
  },
  Ranger: {
    combat: ['of the Ridgeline', 'Scout for a firing line before anyone charges. Loose the first arrow from high ground whenever the terrain allows.'],
    roleplay: ['of Hidden Trails', 'Each time the road forks, leave the beaten path first. Look for a hidden way into every stronghold you visit.'],
    gear: ['of Pale Terrors', 'Seek the Bow of the Banshee. When a shot leaves a foe Frightened, press the advantage and hunt that target down.'],
  },
  Rogue: {
    combat: ['of Blind Corners', 'Keep a finesse weapon ready. Slip up beside a foe already fighting an ally and try to land a melee Sneak Attack.'],
    roleplay: ['of Hidden Doors', 'Find a secret entrance to each guarded place before you talk your way through the front door. Keep the route in mind for a hasty exit.'],
    gear: ['of Silver Pins', 'Find the Gloves of Thievery. Try to pick every unowned locked chest you come across before looking for a key.'],
  },
  Sorcerer: {
    combat: ['of Many Sparks', 'Give each Metamagic option a turn in the spotlight. Try every one you know before repeating a favourite.', 2],
    roleplay: ['of Wild Gifts', 'Trust the power in your blood. Take the Sorcerer reply when offered, even when a little humility would go further.'],
    gear: ['of Glass Storms', 'Seek The Spellsparkler and a scroll of Magic Missile. Try to build Lightning Charges with a single volley.'],
  },
  Warlock: {
    combat: ['of the Bargain', 'Spend your last Pact Magic slot as if your patron were watching. Save it for the enemy who poses the greatest threat.'],
    roleplay: ['of Fine Print', 'Every bargain reminds you of your patron. Ask what the other side stands to gain before you promise anything.'],
    gear: ['of Secret Tithes', 'Give your patron a cut of every haul. Set aside one treasure from each dungeon at camp and never sell it.'],
  },
  Wizard: {
    combat: ['of Many Pages', 'Cast a different spell on each turn until the fight ends. If you run out of tricks, start the sequence again.'],
    roleplay: ['of Forbidden Lore', 'Read every warning before you touch a strange artefact. Keep a copy of the most ominous text you find in each act.'],
    gear: ['of Living Ink', 'Save gold for ink. Learn a new Wizard spell from a scroll and test it in the field before you transcribe another.'],
  },
}

const ancestry = {
  Dragonborn: ['of Gemstones', 'Build a dragon’s hoard of gems. Bring a stone back from every major expedition and keep even the cheapest at camp.'],
  Drow: ['of Sunlit Roads', 'When a stranger judges you by your Drow heritage, seek one chance to surprise them before you part.'],
  Dwarf: ['of Deep Forges', 'Inspect every forge you find and seek out a master smith. Carry a piece of their work for the rest of the journey.'],
  Elf: ['of Long Memory', 'Keep a record of the fallen. Collect a letter or book from each ruined settlement and preserve it at camp.'],
  Githyanki: ['of Astral Shores', 'Treat Faerûn as a strange new world. Ask the most direct question available whenever a local custom puzzles you.'],
  Gnome: ['of Brass Keys', 'Examine every unusual device before you touch it. Take the long route through a puzzle at least once before you try to bypass it.'],
  'Half-Elf': ['of Two Worlds', 'Hear both sides of a feud before you take a side. Try to find a third path when both offers taste bitter.'],
  'Half-Orc': ['of Gentle Words', 'Try kindness first when a stranger expects a threat. Save your fiercest words for anyone who mistakes it for weakness.'],
  Halfling: ['of Full Tables', 'Pack a meal from every region you visit. Before a long rest, choose the most varied supper your supplies can provide.'],
  Human: ['of Short Summers', 'Life is short. Tell a companion how you feel at the first opportunity and never leave a goodbye unspoken.'],
  Tiefling: ['of Roadside Fires', 'Look for the tiefling refugees wherever you travel. Learn their names and check who made it to the next safe haven.'],
}

const heritage = new Map(races.flatMap(({ name, subraces }) =>
  [name, ...subraces].map(label => [label, ancestry[name]])))

export function themeFor({ classes, race = '', random, mode = 'mixed', excludeChallenges = new Set() }) {
  const pick = (items) => items[Math.floor(random() * items.length)]
  const category = mode === 'mixed' ? pick(Object.keys(open)) : mode
  const main = classes[0]
  const role = signatures[main.name][main.subclass]?.[0] ?? main.name
  const personal = []
  for (const { name, levels, subclass } of classes) {
    const [epithet, challenge, minimum = 1] = callings[name][category]
    if (levels >= minimum) personal.push([epithet, challenge])
    const signature = signatures[name][subclass]
    if (signature?.[1] === category) personal.push(signature.slice(2))
  }
  if (category === 'roleplay' && heritage.has(race)) personal.push(heritage.get(race))

  const unused = ([, challenge]) => !excludeChallenges.has(challenge)
  const candidates = personal.filter(unused)
  // Keep class themes prominent without making every single-class roll identical.
  const pool = candidates.length && random() < candidates.length / (candidates.length + 2)
    ? candidates
    : open[category].filter(unused)
  const [epithet, challenge] = pick(pool)
  return { title: `${role} ${epithet}`, challenge, category }
}
