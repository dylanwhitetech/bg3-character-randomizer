import { races } from './rules.js'

// Each subclass supplies a role and one matching [style, epithet, description].
const signatures = {
  Barbarian: {
    Berserker: [
      'Bloodhowl',
      'combat',
      'of Broken Plates',
      'The Bent Spoon still keeps a tally of the crockery lost the night this berserker asked for seconds.',
    ],
    Giant: [
      'Mountain Breaker',
      'combat',
      'of the Avalanche',
      'The mountain folk swear they once heard laughter just before the snow came down.',
    ],
    'Wild Magic': [
      'Chaos Reaver',
      'combat',
      'of the Maelstrom',
      'A veteran of a hundred brawls, occasionally surprised to discover what color the world is when the fury passes.',
    ],
    Wildheart: [
      'Fangbearer',
      'roleplay',
      'of Beast Tongues',
      'Raised on stories told by wolves, this wanderer finds most human accounts of the hunt rather one-sided.',
    ],
  },
  Bard: {
    'College of Glamour': [
      'Velvet Siren',
      'combat',
      'of the Masquerade',
      'Half the court fell in love with a masked stranger. The other half is still trying to remember why they applauded.',
    ],
    'College of Lore': [
      'Taleweaver',
      'combat',
      'of Sharp Tongues',
      'Three noble houses have offered good money for the missing verse of a particularly unkind ballad.',
    ],
    'College of Swords': [
      'Blade Dancer',
      'combat',
      'of Three Dances',
      'The first dance earned a rose, the second a scar, and the third a standing invitation to the dueling hall.',
    ],
    'College of Valour': [
      'War Poet',
      'combat',
      'of the Chorus',
      'Veterans who have forgotten the names of their generals still remember every word of the chorus.',
    ],
  },
  Cleric: {
    'Death Domain': [
      'Grave Bell',
      'combat',
      'of Twin Shadows',
      'Two shadows follow this priest at sundown. One always turns back toward the graveyard.',
    ],
    'Knowledge Domain': [
      'Archivist',
      'roleplay',
      'of Lost Histories',
      'An expert in lost civilizations with a particular fondness for the rude things their citizens scratched into walls.',
    ],
    'Life Domain': [
      'Mercy Singer',
      'combat',
      'of Mended Bones',
      'The old field hospital is gone, but wounded soldiers still hum the tune they heard through the fever.',
    ],
    'Light Domain': [
      'Sun Prophet',
      'combat',
      'of the Sunburst',
      'A childhood spent tending a lighthouse left this priest with a soft spot for anyone far from shore.',
    ],
    'Nature Domain': [
      'Briar Priest',
      'roleplay',
      'of Wild Chapels',
      'A little temple grows wherever this priest stays long enough for the cuttings to take root.',
    ],
    'Tempest Domain': [
      'Storm Herald',
      'combat',
      'of Forked Lightning',
      'The family insists the storm split an oak in two on the night of the birth. The priest insists it was three.',
    ],
    'Trickery Domain': [
      'Masked Saint',
      'combat',
      'of the Diversion',
      'While the bishop watched the sermon, a dozen hungry children slipped out the back with the banquet.',
    ],
    'War Domain': [
      'Battle Cantor',
      'combat',
      'of Iron Tides',
      'The marching hymn starts low enough to feel through the soles of a pair of iron boots.',
    ],
  },
  Druid: {
    'Circle of the Land': [
      'Rootbinder',
      'roleplay',
      'of Quiet Springs',
      'An old spring beneath the roots of a willow still bears the shape of two hands cupped for a drink.',
    ],
    'Circle of the Moon': [
      'Moonclaw',
      'combat',
      'of Long Nights',
      'On moonlit nights the camp dogs leave a space in their circle for an old friend with a changing face.',
    ],
    'Circle of the Spores': [
      'Bloom Keeper',
      'combat',
      'of Final Breaths',
      'A pocketful of spores from a beloved forest has found a second home in the lining of a traveling cloak.',
    ],
    'Circle of the Stars': [
      'Star Reader',
      'combat',
      'of the Archer',
      'The constellation of the Archer was the first familiar face this traveler found so far from home.',
    ],
  },
  Fighter: {
    'Arcane Archer': [
      'Rune Archer',
      'combat',
      'of Grim Tidings',
      'Each arrow carries a tiny inscription. The most recent one reads “To whom it may concern.”',
    ],
    'Battle Master': [
      'Field Marshal',
      'combat',
      'of the Vanguard',
      'An old company banner hangs above a quiet hearth, every patch sewn by a different survivor.',
    ],
    Champion: [
      'Arena Champion',
      'gear',
      'of Keen Edges',
      'The arena crowd remembers the winning blow. The swordsmith remembers the six hours spent honing the blade.',
    ],
    'Eldritch Knight': [
      'Rune Knight',
      'gear',
      'of Flying Spears',
      'The spear has a name, a distinguished military career and a terrible habit of turning up at dinner.',
    ],
  },
  Monk: {
    'Way of the Drunken Master': [
      'Tavern Sage',
      'gear',
      'of Last Rounds',
      'A master of the ancient art of looking too unsteady to be dangerous. The broken tables suggest otherwise.',
    ],
    'Way of the Four Elements': [
      'Tempest Fist',
      'combat',
      'of Four Winds',
      'Four rival teachers each claim sole credit for the peculiar way this monk throws a punch.',
    ],
    'Way of the Open Hand': [
      'Silent Palm',
      'combat',
      'of Falling Oaks',
      'The monastery still tells the story of the day its smallest pupil put the biggest oak in the courtyard on its back.',
    ],
    'Way of Shadow': [
      'Night Walker',
      'combat',
      'of False Footsteps',
      'A childhood among creaking floorboards taught this monk exactly how much a footstep can lie.',
    ],
  },
  Paladin: {
    'Oath of the Ancients': [
      'Verdant Knight',
      'combat',
      'of Spring Tides',
      'The first green shoots after the flood marked the place where a young knight swore to protect the valley.',
    ],
    'Oath of Devotion': [
      'Dawn Knight',
      'combat',
      'of Sacred Fire',
      'A small bronze lantern has burned beside this knight’s bedroll since the first morning of the oath.',
    ],
    'Oath of Vengeance': [
      'Iron Judge',
      'combat',
      'of the Inquisition',
      'A quiet witness at trials, this knight remembers the names of the missing long after the magistrates forget.',
    ],
    'Oath of the Crown': [
      'Royal Guard',
      'roleplay',
      'of the Realm',
      'The royal seal is worn smooth from years of settling arguments over bridges, borders and one particularly valuable goat.',
    ],
  },
  Ranger: {
    'Beast Master': [
      'Pack Leader',
      'combat',
      'of Twin Tracks',
      'The villagers noticed two sets of tracks after the winter rescue. Only one belonged to someone wearing boots.',
    ],
    'Gloom Stalker': [
      'Dusk Hunter',
      'combat',
      'of First Blood',
      'An old superstition among caravan guards says the first danger of the night is usually dead before the bell rings.',
    ],
    Hunter: [
      'Trail Hound',
      'combat',
      'of Trophies',
      'The finest trophy in a lifetime of hunting is a single tuft of fur from the quarry that got away.',
    ],
    Swarmkeeper: [
      'Hive Keeper',
      'combat',
      'of the Swarm',
      'Traveling alone is a difficult business when several hundred companions have opinions about the route.',
    ],
  },
  Rogue: {
    'Arcane Trickster': [
      'Mirage Thief',
      'combat',
      'of Hidden Hands',
      'A pickpocket with an impeccable alibi. Both hands were plainly visible throughout the entire performance.',
    ],
    Assassin: [
      'Nightblade',
      'combat',
      'of Unseen Knives',
      'The knives have never appeared in a witness statement. The immaculate gloves come up surprisingly often.',
    ],
    Swashbuckler: [
      'Corsair',
      'combat',
      'of Salt Winds',
      'A childhood aboard a listing ship left this duelist with excellent balance and a deep suspicion of dry land.',
    ],
    Thief: [
      'Rooftop Fox',
      'combat',
      'of Quick Steps',
      'Every chimney in the lower city has a nickname, and every rooftop cat is owed a favor.',
    ],
  },
  Sorcerer: {
    'Draconic Bloodline': [
      'Dragon Heir',
      'gear',
      'of Hidden Scales',
      'A family portrait in a locked attic shows the same unmistakable scales beneath a much older pair of eyes.',
    ],
    'Shadow Magic': [
      'Umbral Seer',
      'combat',
      'of Dark Places',
      'The cellar was once the scariest room in the house. Now it is the only place that feels quite bright enough.',
    ],
    'Storm Sorcery': [
      'Sky Caller',
      'combat',
      'of the Updraft',
      'The weather vane on the family home still points toward the roof where the flying lessons began.',
    ],
    'Wild Magic': [
      'Chaos Weaver',
      'combat',
      'of Loaded Dice',
      'The dice have been inspected by six guild officials. So far nobody has thought to inspect the sorcerer.',
    ],
  },
  Warlock: {
    'The Archfey': [
      'Fey Envoy',
      'combat',
      'of Fairy Rings',
      'A childhood bargain with a stranger in a ring of mushrooms has matured into a very complicated social calendar.',
    ],
    'The Fiend': [
      'Hellbound Herald',
      'combat',
      'of Borrowed Life',
      'Every close escape feels like another small advance against an account that will eventually come due.',
    ],
    'The Great Old One': [
      'Void Listener',
      'combat',
      'of Sudden Dread',
      'The whispers from beyond the stars went quiet once. That was by far the worst night.',
    ],
    'The Hexblade': [
      'Cursed Blade',
      'gear',
      'of Black Iron',
      'The first words the blade ever spoke were a correction to the way its new owner held it.',
    ],
  },
  Wizard: {
    'Abjuration School': [
      'Ward Keeper',
      'gear',
      'of Woven Wards',
      'The first protective spell went around a much-loved teacup. It survived the collapse of the tower.',
    ],
    Bladesinging: [
      'Singing Steel',
      'combat',
      'of the Duet',
      'The fencing master heard a rhythm in steel. The apprentice heard a second voice singing along.',
    ],
    'Conjuration School': [
      'Gate Mage',
      'combat',
      'of the Downpour',
      'A promising career in indoor weather ended abruptly at the annual meeting of the archivists’ guild.',
    ],
    'Divination School': [
      'Oracle',
      'combat',
      'of Ill Omens',
      'The local fortune tellers have stopped taking bets on which ominous dream will come true first.',
    ],
    'Enchantment School': [
      'Mind Weaver',
      'combat',
      'of Still Hours',
      'A lecturer once paused halfway through a question. By the time the silence broke, every candle had burned down.',
    ],
    'Evocation School': [
      'Siege Mage',
      'gear',
      'of the Firebrand',
      'The scorch mark above the academy gate has become something of a pilgrimage site for ambitious students.',
    ],
    'Illusion School': [
      'Mirror Mage',
      'combat',
      'of False Echoes',
      'The innkeeper charges for one room despite the regular appearance of a second guest in the mirror.',
    ],
    'Necromancy School': [
      'Bone Scribe',
      'combat',
      'of Stolen Years',
      'A careful ledger records every year borrowed from the grave and every good intention behind the loan.',
    ],
    'Transmutation School': [
      'Alchemist',
      'gear',
      'of the Crucible',
      'The laboratory has three rules, two surviving windows and a surprisingly profitable sideline in stain removal.',
    ],
  },
}

const open = {
  combat: [
    [
      'of High Places',
      'A former bell ringer with a head for heights and an excellent view of everyone else’s secrets.',
    ],
    [
      'of Falling Stars',
      'Born during a meteor shower, this traveler still gets a little homesick whenever a light crosses the night sky.',
    ],
    [
      'of Blood Debts',
      'A faded list of names sits close to the heart. Some debts have been paid in full, others only in promises.',
    ],
    [
      'of the Threshold',
      'Once the last person through a closing gate, now the familiar face waiting on the other side.',
    ],
    [
      'of Broken Glass',
      'The tavern’s stained-glass window tells a beautiful story. A small scar tells a slightly different one.',
    ],
    [
      'of the Undertow',
      'A childhood on the docks taught a healthy respect for the quiet stretch of water just before the current turns.',
    ],
    [
      'of Broken Spells',
      'The family heirloom is half a wand and a very emphatic letter from its previous owner.',
    ],
    [
      'of Distant Prey',
      'The horizon has always held more interest than the road directly underfoot, much to the delight of local pickpockets.',
    ],
    [
      'of Three Strikes',
      'A veteran of the fighting pits who still hears the old three-beat rhythm in a busy kitchen.',
    ],
    ['of Second Chances', 'An act of mercy at a lonely crossroads turned a wanted name into a welcome one.'],
    [
      'of the Redoubt',
      'The last survivor of a little hilltop fort still sleeps best with a stone wall close by.',
    ],
    [
      'of Flying Chairs',
      'The regulars at the tavern have a saying about this particular guest. The good chairs go upstairs.',
    ],
  ],
  roleplay: [
    [
      'of Broken Chains',
      'A bent shackle hangs from a cord around the neck of someone who still remembers the sound of a key turning.',
    ],
    [
      'of Open Roads',
      'A map of the coast is slowly disappearing beneath inked detours, new friendships and excellent places to eat.',
    ],
    [
      'of Last Requests',
      'An old promise has carried this traveler farther than any king’s summons ever could.',
    ],
    [
      'of Few Coins',
      'The purse is usually light. The welcome in a dozen little villages more than makes up for it.',
    ],
    [
      'of Many Faces',
      'Three towns celebrate the same hero under three different names. The portraits agree only on the smile.',
    ],
    [
      'of Blood Ties',
      'A sprawling family of cousins, old rivals and people met in taverns stretches all the way to the coast.',
    ],
    [
      'of Iron Will',
      'An exceptionally stubborn soul who once spent an entire winter refusing to admit a door was locked.',
    ],
    [
      'of Rusted Gold',
      'The first coin ever earned has gone green with age. The story of how it was earned gets richer every year.',
    ],
    [
      'of Crooked Dice',
      'A disastrous night at the gaming table left behind a fine coat, a mysterious deed and a lifelong friend.',
    ],
    [
      'of First Light',
      'The first pot of tea is usually ready before the rest of the camp has even begun to argue with the sunrise.',
    ],
    [
      'of Lost Shrines',
      'The gods of a dozen forgotten shrines have at least one visitor who still remembers their names.',
    ],
    [
      'of Near Misses',
      'The margins of an old journal hold a growing collection of remarkably unlikely last words.',
    ],
  ],
  gear: [
    [
      'of Seven Leagues',
      'A cobbler once promised these boots would outlast their owner. Both parties have taken that personally.',
    ],
    [
      'of Mist',
      'A familiar figure on foggy mornings, usually gone by the time the ferryman comes to collect the fare.',
    ],
    [
      'of Biting Acid',
      'A faint hiss from the bottom of the pack explains the alarming number of replacement buckles.',
    ],
    [
      'of Swift Winds',
      'A tattered scarf from the fastest courier in the city still smells faintly of rain and hot chimney smoke.',
    ],
    ['of Iron Rain', 'A blacksmith’s child who grew up falling asleep to the sound of iron striking iron.'],
    [
      'of Past Glories',
      'The battered old weapon has been repaired so often that only the name remains of the original.',
    ],
    [
      'of Lost Friends',
      'One plain ring bears the initials of a friend whose seat at the fire is still kept warm.',
    ],
    [
      'of One Colour',
      'A childhood encounter with a runaway dye cart left an enduring fondness for a very particular shade of blue.',
    ],
    [
      'of Tarnished Gold',
      'A once magnificent coat has faded to a soft yellow, its pockets still full of invitations to long-forgotten balls.',
    ],
    [
      'of the Bazaar',
      'Every merchant in the market knows that a friendly greeting is the opening move in a very long negotiation.',
    ],
    [
      'of Hollow Crowns',
      'The crown was made of tin and the kingdom was a back alley. The loyalty of its subjects was quite real.',
    ],
    [
      'of Dusty Roads',
      'The road dust on these boots comes from both sides of the mountains and at least one very confused wedding party.',
    ],
  ],
}

const callings = {
  Barbarian: {
    combat: [
      'of Red Mist',
      'The last thing the raiders remembered was a laugh somewhere inside the red haze.',
      2,
    ],
    roleplay: [
      'of the Thunderhead',
      'A generous heart and a temper that the neighbors used to time by the distance between thunderclaps.',
    ],
    gear: [
      'of the Boomerang',
      'The village still debates whether the returning weapon or the expression on the target’s face was funnier.',
    ],
  },
  Bard: {
    combat: [
      'of the Encore',
      'One performance ran so late that the final encore became the opening act of the next day’s festival.',
    ],
    roleplay: [
      'of Tall Tales',
      'Every story begins with a grain of truth. Some have since grown into quite magnificent forests.',
    ],
    gear: [
      'of Many Strings',
      'A collection of mismatched strings preserves the sound of half a dozen long-lost instruments.',
    ],
  },
  Cleric: {
    combat: [
      'of Last Rites',
      'There is a gentle voice that even the roughest soldiers remember from the long hours before dawn.',
      2,
    ],
    roleplay: [
      'of Wayside Altars',
      'A trail of tiny roadside altars marks the places where a weary traveler once found unexpected kindness.',
    ],
    gear: ['of Golden Promises', 'A promise made beside a sickbed has outlasted the gold ring that sealed it.'],
  },
  Druid: {
    combat: [
      'of Many Skins',
      'The local children recognize their favorite visitor by a familiar tilt of the head, whatever shape the ears happen to be.',
      2,
    ],
    roleplay: [
      'of Wild Tongues',
      'The squirrels consider this traveler an excellent listener. The crows have registered several objections.',
    ],
    gear: [
      'of Hidden Gardens',
      'A neglected patch of earth behind an old inn now grows herbs from the farthest corners of the coast.',
    ],
  },
  Fighter: {
    combat: [
      'of the Reprisal',
      'The old fencing master called the first miss a mistake. By the end of the duel, it looked suspiciously like an invitation.',
      2,
    ],
    roleplay: [
      'of Lost Legions',
      'A threadbare scrap of uniform is the last surviving piece of a company that vanished from the official rolls.',
    ],
    gear: [
      'of the Armoury',
      'The quartermaster’s favorite pupil can identify a dozen kinds of steel by the sound they make hitting the floor.',
    ],
  },
  Monk: {
    combat: [
      'of Empty Cups',
      'A quiet regular at the tea house where even the most heated arguments end with an empty cup.',
    ],
    roleplay: [
      'of Still Waters',
      'Years beside a mountain lake left a stillness that makes a sudden movement all the more startling.',
    ],
    gear: [
      'of Bare Knuckles',
      'The leather wraps came from the gloves of a prizefighter who never quite understood how the match ended.',
    ],
  },
  Paladin: {
    combat: [
      'of the Reckoning',
      'A childhood spent watching the powerful escape justice gave this knight a very long memory.',
      2,
    ],
    roleplay: [
      'of Sacred Words',
      'The oldest words of the oath are written in a shaky hand on the inside of a much-repaired shield.',
    ],
    gear: [
      'of First Oaths',
      'A simple promise to a frightened child came years before the ceremony, the armor and the witnesses.',
    ],
  },
  Ranger: {
    combat: [
      'of the Ridgeline',
      'The goats on the high pass barely look up when their oldest traveling companion comes over the ridge.',
    ],
    roleplay: [
      'of Hidden Trails',
      'A knack for finding forgotten paths began with an urgent need to get home before supper.',
    ],
    gear: [
      'of Pale Terrors',
      'An old hunting story about a white shape in the woods has frightened generations of very attentive campers.',
    ],
  },
  Rogue: {
    combat: [
      'of Blind Corners',
      'The city watch still has a sketch of the back of a coat disappearing around a corner.',
    ],
    roleplay: [
      'of Hidden Doors',
      'An unusual education in architecture began with a locked pantry and a loose brick.',
    ],
    gear: [
      'of Silver Pins',
      'Two silver hairpins have opened more doors in polite society than a dozen letters of introduction.',
    ],
  },
  Sorcerer: {
    combat: [
      'of Many Sparks',
      'A family tradition of spectacular birthday candles ended the year the cake took flight.',
      2,
    ],
    roleplay: [
      'of Wild Gifts',
      'Nobody in the family agrees on where the magic came from. Everyone agrees on who inherited the temper.',
    ],
    gear: [
      'of Glass Storms',
      'A little vial of sand fused into glass is all that remains of a spectacular first lesson in magic.',
    ],
  },
  Warlock: {
    combat: [
      'of the Bargain',
      'The price of a childhood wish is still being paid in small, increasingly peculiar installments.',
    ],
    roleplay: [
      'of Fine Print',
      'A beautifully bound contract follows this traveler everywhere. Recently it has begun to acquire new footnotes.',
    ],
    gear: [
      'of Secret Tithes',
      'Something small and precious goes missing from the pack every full moon. The patron insists it is a coincidence.',
    ],
  },
  Wizard: {
    combat: [
      'of Many Pages',
      'A traveling library with a person attached, usually visible somewhere beneath the bookmarks.',
    ],
    roleplay: [
      'of Forbidden Lore',
      'The academy’s restricted section still has a little brass plaque commemorating an exceptionally inventive expulsion.',
    ],
    gear: [
      'of Living Ink',
      'The handwriting in an old spellbook grows noticeably more sarcastic whenever its owner makes a mistake.',
    ],
  },
}

const ancestry = {
  Dragonborn: [
    'of Gemstones',
    'An eye for a fine gemstone runs in the family, along with several fiercely contested opinions about polishing.',
  ],
  Drow: [
    'of Sunlit Roads',
    'The first sunrise on the surface was painful, beautiful and quite impossible to describe in a letter home.',
  ],
  Dwarf: [
    'of Deep Forges',
    'The sound of a distant hammer striking an anvil still brings back the warmth of the family forge.',
  ],
  Elf: [
    'of Long Memory',
    'A favorite childhood tree has lived long enough to become the subject of three entirely different village legends.',
  ],
  Githyanki: [
    'of Astral Shores',
    'A collection of ordinary shells from this strange world is the envy of a few friends among the stars.',
  ],
  Gnome: [
    'of Brass Keys',
    'A ring of tiny brass keys rattles in one pocket. One of them has yet to find its invention.',
  ],
  'Half-Elf': [
    'of Two Worlds',
    'Two family traditions, two entirely different recipes for the same soup and a lifelong talent for diplomacy.',
  ],
  'Half-Orc': [
    'of Gentle Words',
    'A soft voice has ended more tavern fights than the impressive set of tusks ever started.',
  ],
  Halfling: [
    'of Full Tables',
    'There is always room at the family table, even if someone has to fetch a second table.',
  ],
  Human: [
    'of Short Summers',
    'A lifetime feels just long enough to see what lies over the next hill, provided nobody stops for directions.',
  ],
  Tiefling: [
    'of Roadside Fires',
    'A familiar tune and the smell of woodsmoke can turn almost any stretch of roadside into home.',
  ],
}

const heritage = new Map(
  races.flatMap(({ name, subraces }) => [name, ...subraces].map((label) => [label, ancestry[name]])),
)

export function themeFor({ classes, race = '', random, mode = 'mixed', usedDescriptions = new Set() }) {
  const pick = (items) => items[Math.floor(random() * items.length)]
  const category = Object.hasOwn(open, mode) ? mode : pick(Object.keys(open))
  const main = classes[0]
  const role = signatures[main.name][main.subclass]?.[0] ?? main.name
  const personal = []
  for (const { name, levels, subclass } of classes) {
    const [epithet, description, minimum = 1] = callings[name][category]
    if (levels >= minimum) personal.push([epithet, description])
    const signature = signatures[name][subclass]
    if (signature?.[1] === category) personal.push(signature.slice(2))
  }
  if (category === 'roleplay' && heritage.has(race)) personal.push(heritage.get(race))

  const unused = ([, description]) => !usedDescriptions.has(description)
  const candidates = personal.filter(unused)
  // Keep class themes prominent without making every single-class roll identical.
  const pool =
    candidates.length && random() < candidates.length / (candidates.length + 2)
      ? candidates
      : open[category].filter(unused)
  const [epithet, description] = pick(pool)
  return { title: `${role} ${epithet}`, description }
}
