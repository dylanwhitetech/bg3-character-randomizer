# What makes a roll feel like a character?

The strongest part of [Jokaah’s generator](https://bg3randombuild.streamlit.app/) is the invitation to play differently. The heading names a fantasy, the split gives it a chassis, and the sentence underneath gives the player something to try. A complete level plan should follow those three pieces. Readers sharing a screenshot should be able to recognise the challenge before they read their first feat.

## What I checked

I generated two batches in the live Streamlit app, one with themes and one without. I also traced generation through [commit 54730ba](https://github.com/jokaah/bg3_random_build/tree/54730bafa345fd74a52ed497b2541c1d93f5f092). The live interface and outputs matched the source behaviour described below. Streamlit did not identify the exact deployed revision.

- A themed four-character roll offered a weapon performance challenge, a two-damage-type build, an unusual hammer and a radiant theme. The first one paired a Paladin, Barbarian and Warlock. A named item gave those three classes a shared goal.
- Turning the theme checkbox off cleared the current results. The next four builds kept short fantasy titles and class totals, with no challenge text. One rolled eight levels of Barbarian and four of Rogue without naming either subclass.
- In the supplied screenshot the challenge could equally be a personal code, a story decision or a damage pairing. That breadth is important. A challenge should sometimes change a conversation, sometimes a shopping list, sometimes the next turn in combat.

## Controls and hidden defaults

| Surface | Behaviour in the original |
| --- | --- |
| [Number of builds](https://github.com/jokaah/bg3_random_build/blob/54730bafa345fd74a52ed497b2541c1d93f5f092/streamlit_app.py) | 1–20 in steps of one, initially four. |
| Theme checkbox | On by default. Off suppresses the theme adjective and explanatory sentence. |
| Subclass picker | Twelve grouped multiselects, initially all selected. Clear a class to exclude it. An empty pool blocks generation. Some entries are bare parent classes. |
| Advanced weights | Relative nonnegative weights in steps of 0.05. Martial 0.25, caster 0.35, hybrid 0.40. At least one must be positive. They apply to the components of an individual build. |
| Generate | Renders a bordered card per build with the title, alphabetically sorted split and optional challenge. The output gives no level order, ancestry, feat picks, spell choices or image download. |
| [Configuration](https://github.com/jokaah/bg3_random_build/blob/54730bafa345fd74a52ed497b2541c1d93f5f092/bg3_random_build/config.py) | Level cap 12. Initial weights for one, two, three or four classes are 5%, 45%, 40% and 10%. Rejected candidates change the final distribution. |
| [Command line](https://github.com/jokaah/bg3_random_build/blob/54730bafa345fd74a52ed497b2541c1d93f5f092/bg3_random_build/cli.py) | Also accepts seed, CSV paths, level cap, explicit parent labels and Extra Attack settings. The website’s grouped picker acts on the loaded data. CLI users can supply a different CSV. |

## How a batch is built

1. **Index the options.** The [breakpoint CSV](https://github.com/jokaah/bg3_random_build/blob/54730bafa345fd74a52ed497b2541c1d93f5f092/breakpoints.csv) has 63 data rows expanding into 152 suggested class levels. Five rows represent bare Barbarian, Fighter, Paladin, Rogue and Wizard entries. Each row’s capabilities apply to every level in it. The [loader](https://github.com/jokaah/bg3_random_build/blob/54730bafa345fd74a52ed497b2541c1d93f5f092/bg3_random_build/data_io.py) checks required columns, duplicates and level bounds.
2. **Draw the composition.** [Selection](https://github.com/jokaah/bg3_random_build/blob/54730bafa345fd74a52ed497b2541c1d93f5f092/bg3_random_build/logic.py#L82-L141) samples distinct subclass labels, rejects repeated parents and checks broad composition. Barbarian, Fighter, Monk, Paladin, Ranger and Rogue are martial. Other parents are casters. Hybrid needs at least one of each. Extra breakpoint rows confer no selection advantage. Classes with more eligible subclass labels get more opportunities.
3. **Choose milestones and fill.** Pick a listed level per component whose sum fits the cap. [Distribute leftover levels](https://github.com/jokaah/bg3_random_build/blob/54730bafa345fd74a52ed497b2541c1d93f5f092/bg3_random_build/logic.py#L144-L218) toward the nearest requested Extra Attack milestone, then even up odd totals, distribute pairs and resolve any last point. Final levels can fall outside the CSV. Martial builds must reach Extra Attack. Hybrid attempts request it 70% of the time. The configured level-five and level-six thresholds align with [Extra Attack](https://bg3.wiki/wiki/Extra_Attack). A solo Rogue cannot pass this martial filter despite being a playable character.
4. **Match a challenge.** The [theme CSV](https://github.com/jokaah/bg3_random_build/blob/54730bafa345fd74a52ed497b2541c1d93f5f092/themes.csv) contains 166 prompts, 29 unrestricted. The [matcher](https://github.com/jokaah/bg3_random_build/blob/54730bafa345fd74a52ed497b2541c1d93f5f092/bg3_random_build/logic.py#L229-L311) pools the chosen rows’ tags. A plus joins requirements that must all hold. A semicolon separates alternatives. A martial tag also requires Rogue 4+ or actual Extra Attack. The executable rule is stricter than the nearby comment about a Rogue level. The current loader uses capabilities, superseding the parent-class examples in the original README.
5. **Write the title.** The [naming code](https://github.com/jokaah/bg3_random_build/blob/54730bafa345fd74a52ed497b2541c1d93f5f092/bg3_random_build/logic.py#L339-L454) combines the challenge adjective, by default one motif from the two largest class investments, a role from the dominant class and a second composition role on roughly 45% of draws. The adjective and sentence share one theme ID. That link makes an otherwise unpredictable title legible.
6. **Keep the batch varied.** The [batch loop](https://github.com/jokaah/bg3_random_build/blob/54730bafa345fd74a52ed497b2541c1d93f5f092/bg3_random_build/logic.py#L457-L627) reserves every subclass tied for most levels and each visible theme. Different subclasses of one parent are allowed. Bounded retries eventually fail if no unused option can be found. With a single allowed subclass, four distinct primary picks are impossible.

## What to keep and what to change

**Keep the short story above the numbers.** Here is a possible output from [our theme deck](../src/themes.js).

> **Silent Palm of Falling Oaks**<br>
> Way of the Open Hand · Monk 12<br>
> Find the tallest foe in reach. Try to knock them flat with Flurry of Blows and leave the next strike to a friend.

The subclass supplies the role. A single record supplies both the epithet and its playable instruction. The [Open Hand](https://bg3.wiki/wiki/Way_of_the_Open_Hand) unlock makes the Topple variant available. An unsuccessful attempt still honours the challenge.

**Make the split playable in order.** A generic entry such as Fighter 2 can represent a real dip. Adding a third Fighter level requires a subclass. The original filling step can carry a bare label past that point. Our [generator](../src/generator.js) builds from level splits, resolves subclass choices against each class’s own level, and orders the choices from 1 to 12. [Class rules](https://bg3.wiki/wiki/Classes) distinguish class from character level and restrict multiclassing on Explorer. [Oathbreaker](https://bg3.wiki/wiki/Oathbreaker) requires an oath to have been broken, so we roll from [starting oaths](https://bg3.wiki/wiki/Paladin). Parent-qualified names keep both versions of Wild Magic distinct.

**Treat weights as design choices.** The local generator favours a core of at least five levels and chooses from a curated set of splits. Its archetype weights apply to the primary class. Paladin and Ranger form the hybrid group here. Secondary classes may cross groups. Automatic class counts favour one or two classes more often than the original. These are sampling preferences, with no claim of complete or uniform coverage. A small local ruleset can generate, replay and validate a path directly. An approximate vector search would still need the same exact unlock checks.

**Give every party member a different reason to play.** The local party limit is four. We prefer fresh primary classes and subclasses, with repeats allowed when filters are narrow. Earlier challenges are removed from the pool. The 140 original prompts comprise 57 subclass signatures, 36 class prompts, 11 ancestry prompts and 36 general challenges. Mixed mode first chooses combat, roleplay or gear with equal probability. Individual class prompts check class level. Signatures rely on the generator only assigning an unlocked subclass. [Tests](../tests/themes.test.js) cover every role and ancestry, short dips, four-member uniqueness and text bounds.

## What counts as evidence

The titles and voluntary objectives are original fiction. Class abilities come from the [class and subclass index](https://bg3.wiki/wiki/Classes#Playable_classes) and the linked progression pages. For example, a single level in [Fighter](https://bg3.wiki/wiki/Fighter) cannot trigger an Action Surge challenge. A secondary [Storm Sorcerer](https://bg3.wiki/wiki/Storm_Sorcery) unlocks flight after a levelled spell. A companion, item or event mentioned in a prompt is a goal to seek, never a guaranteed part of a roll. A particular route can lock the party out of an item or encounter. The automated checks cover generation rules and text structure. They cannot predict dialogue choices, loot availability or combat success.

| Prompt family | BG3 Wiki references |
| --- | --- |
| Tactics | [Throw](https://bg3.wiki/wiki/Throw), [Shove](https://bg3.wiki/wiki/Shove), [Jump](https://bg3.wiki/wiki/Jump), [high ground](https://bg3.wiki/wiki/High_Ground_Rules), [non-lethal melee](https://bg3.wiki/wiki/Non-Lethal_Attacks), [Concentration](https://bg3.wiki/wiki/Concentration), [Mage Hand](https://bg3.wiki/wiki/Mage_Hand) |
| Surfaces | [Grease Bottle](https://bg3.wiki/wiki/Grease_Bottle), [Water](https://bg3.wiki/wiki/Water), [Wet](https://bg3.wiki/wiki/Wet_%28Condition%29) |
| Mobility and defence | [Haste Helm](https://bg3.wiki/wiki/Haste_Helm), [Boots of Speed](https://bg3.wiki/wiki/Boots_of_Speed), [Amulet of Misty Step](https://bg3.wiki/wiki/Amulet_of_Misty_Step), [Bracers of Defence](https://bg3.wiki/wiki/Bracers_of_Defence) |
| Weapons and offensive gear | [Caustic Band](https://bg3.wiki/wiki/Caustic_Band), [Returning Pike](https://bg3.wiki/wiki/Returning_Pike), [Ring of Flinging](https://bg3.wiki/wiki/Ring_of_Flinging), [Bow of the Banshee](https://bg3.wiki/wiki/Bow_of_the_Banshee), [The Spellsparkler](https://bg3.wiki/wiki/The_Spellsparkler) |
| Support and supplies | [The Whispering Promise](https://bg3.wiki/wiki/The_Whispering_Promise), [Gloves of Thievery](https://bg3.wiki/wiki/Gloves_of_Thievery), [Scroll of Magic Missile](https://bg3.wiki/wiki/Scroll_of_Magic_Missile), [Scroll of Fireball](https://bg3.wiki/wiki/Scroll_of_Fireball), [alchemy](https://bg3.wiki/wiki/Alchemy), [dyes](https://bg3.wiki/wiki/Dyes) |
| Roleplay | [Races](https://bg3.wiki/wiki/Races), [tiefling refugees](https://bg3.wiki/wiki/Tiefling_refugees), [Speak with Animals](https://bg3.wiki/wiki/Speak_with_Animals), [musical instruments](https://bg3.wiki/wiki/Instruments), [Inspiration](https://bg3.wiki/wiki/Inspiration) |
