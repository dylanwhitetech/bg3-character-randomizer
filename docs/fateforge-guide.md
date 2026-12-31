# How Fateforge works

[First roll](#roll-your-first-character) · [Controls](#controls-and-defaults) · [Reading a sheet](#how-to-read-a-character-sheet) · [Generation rules](#how-fateforge-builds-a-party) · [Storage](#where-the-app-runs-and-what-it-saves) · [Validation](#what-the-checks-establish)

## Roll your first character

<!-- quick-help:start -->

### Built on dice rolls and game rules

Your browser rolls from local tables of classes, spells and feats, then picks a fitting line from **500 quirks** written in advance. We test sample builds against rules from [BG3.wiki](https://bg3.wiki/).

AI helped develop Fateforge and write the quirks. **Fateforge uses no AI to generate characters.** Every roll happens locally, without accounts or tracking.

### Roll one character or a party

Your first visit rolls a party automatically. Scroll below **Roll settings** on a narrow screen. Use **Party overview** (the group icon) to compare builds or select a class tab to see a sheet.

Choose **Party size** and select **Roll character** or **Roll party** to apply your settings. On [Explorer difficulty](https://bg3.wiki/wiki/Classes#Multiclassing), set **Class mix** to **Single class**. The circular arrows replace just the selected member using the original settings.

### Follow the sheet

Start a custom character with the listed ancestry, background and first class. The starting scores already include the +2 and +1 bonuses. Follow one row per level. Choose skills, expertise, prepared spells, replacements and any unlisted options yourself.

### Keep a favorite

**Roll history** restores past parties in this browser. **Export PNG** saves an exact copy of the selected sheet to keep or share on Discord.

[Explore the source code](https://github.com/dylanwhitetech/bg3-character-randomizer)

<!-- quick-help:end -->

## Controls and defaults

With **Party size** set to 4 and **Class mix** set to **Two classes**, you get four multiclass characters. The same filters apply to every member.

| Control | Default | What changes |
| --- | --- | --- |
| Party size | 4 | Generates one to four sheets. |
| Class mix | Any mix | Set the number of classes on each sheet or let it vary across the party. |
| Primary class | Any class | Fixes the starting class for everyone. Other classes can still appear in later levels. |
| Race | Any race | Leave it open, select a race and let Fateforge choose its subrace, or select an exact ancestry such as High Half-Elf. |
| Advanced settings → Primary class weights | [Group weights](#how-primary-class-weights-work) | Sets relative odds for the starting class group. Choosing a specific primary class overrides these weights. |
| Advanced settings → Subclass pool | All selected | Only checked subclasses can appear. Unchecking every subclass of a class removes that class entirely, even from short multiclass paths. |

**Want a specific subclass?** For an Enchantment Wizard, set **Primary class** to **Wizard**. Open **Advanced settings → Subclass pool** and uncheck every Wizard option except **Enchantment School**. Keep other classes enabled if you want to multiclass. Choose **Apply selection**, then roll. You’ll take the subclass when its level comes up.

Editing the form leaves the current sheets intact. **Reset** restores the default filters. Roll again when you’re ready to use them.

## How to read a character sheet

> **Persuasive Mind Weaver**<br>
> High Half-Elf · Folk Hero · Wizard 10 (Enchantment School) / Fighter 2<br>
> Talk your way into places you have absolutely no reason to be. Improvise the reason once inside.

[Open the full example sheet (PNG)](persuasive-mind-weaver.png). The class line shows the finished level 12 build in play order. Start as a Wizard, take ten Wizard levels in total, then switch to Fighter.

To try a similar build, choose **Two classes**, **Wizard** and **High Half-Elf**. The second class, level split, background and quirk can all vary.

### Where the starting scores come from

To recreate this sheet, start with 14 Intelligence and 15 Dexterity before bonuses. Apply +2 to Intelligence and +1 to Dexterity to reach 16 in both.

| Ability | Before bonuses | Points spent | Bonus | Starting score |
| --- | ---: | ---: | ---: | ---: |
| Strength | 10 | 2 | — | 10 |
| Dexterity | 15 | 9 | +1 | 16 |
| Constitution | 14 | 7 | — | 14 |
| Intelligence | 14 | 7 | +2 | 16 |
| Wisdom | 10 | 2 | — | 10 |
| Charisma | 8 | 0 | — | 8 |
| **Total spent** | | **27** | | |

[BG3’s point-buy rules](https://bg3.wiki/wiki/Character_creation#Ability_scores) start each ability at 8. Each increase through 13 costs one point. Reaching 14 and then 15 costs two more points each time. The bonuses come after the 27 points are spent.

Fateforge always assigns the same six final values, **16, 16, 14, 10, 10 and 8**. The primary class and certain subclasses determine which abilities receive the two 16s. Constitution and the priorities of later classes help place the remaining scores. Rerolling can change where the numbers go, but the six values stay the same.

### When to switch classes

Read the left-hand number as your **character level**. The number beside a class counts only the levels you have taken **in that class**. Follow the classes in the order shown.

| Character level | Class level | What to do on the example sheet |
| --- | --- | --- |
| 1 | Wizard 1 | Take Mage Hand as your ancestry cantrip. Choose the three Wizard cantrips and learn the six spells listed separately. |
| 2 | Wizard 2 | Choose Enchantment School. Learn Find Familiar and Magic Missile. |
| 4 and 8 | Wizard 4 and 8 | Take Mobile at 4 and War Caster at 8, along with the listed spell choices. |
| 10 | Wizard 10 | Take the last Wizard level in this build. |
| 11 | Fighter 1 | Use **Add Class** to start Fighter. Choose Defence as your fighting style. |
| 12 | Fighter 2 | Gain Action Surge automatically. |

Why is there no Fighter subclass or third feat? Fighter stops at 2 and Wizard stops at 10. Neither class reaches its next decision. See the [class reference](rules.md#level-requirements) for the unlock schedule.

### What the labels mean

**Automatic** highlights a feature you gain on a row with no rolled decisions. The sheet omits many automatic benefits. **No rolled choice** means Fateforge has no selection to suggest for that level. Follow any prompts the game gives you.

The [spell reference](spells.md#reading-the-sheet) explains **Learn**, **Any school**, **Secret** and the other spell labels.

## How Fateforge builds a party

With **Any mix**, the [generator](../src/generator.js) chooses how many classes to use, then picks one of the supported splits for that count with equal odds. With fewer classes enabled, it drops impossible counts and redistributes their odds proportionally.

| Classes per character | Any mix odds with all classes enabled | Supported level splits in play order |
| ---: | ---: | --- |
| 1 | 32% | 12 |
| 2 | 46% | 6/6, 7/5, 8/4, 9/3, 10/2, 11/1 |
| 3 | 18% | 5/4/3, 6/3/3, 6/4/2, 7/3/2, 8/3/1 |
| 4 | 4% | 5/3/2/2, 6/3/2/1, 5/4/2/1, 5/3/3/1 |

Each class appears at most once per character. Later classes that share a key ability with the primary class get better odds. Two party members who start with the same class are more likely to get different subclasses.

With **Any race**, each race has equal odds. Fateforge then picks a subrace where applicable, so individual subraces have different odds. Background is rolled separately. See [character coverage](rules.md#character-coverage) for the available options.

### How primary class weights work

| Group | Classes | Default weight |
| --- | --- | ---: |
| Martial | Barbarian, Fighter, Monk, Rogue | 25 |
| Caster | Bard, Cleric, Druid, Sorcerer, Warlock, Wizard | 35 |
| Hybrid | Paladin, Ranger | 40 |

The generator first looks for unused starting classes, then picks an eligible group by weight and a class within that group. The weights apply to the group as a whole. **Hybrid** here means a Paladin or Ranger start. A single-class Ranger qualifies.

Setting Martial to zero prevents a random Fighter start, but a Wizard can still take Fighter levels. To exclude Fighter everywhere, uncheck all Fighter subclasses.

If a roll fails, check that you have enabled at least as many **different classes** as your selected mix requires. Then check that the selected primary class is enabled, or that at least one enabled group has positive weight when using **Any class**.

### How the title and description fit together

The first word of the title tells you which quirk you rolled. In **Persuasive Mind Weaver**, *Persuasive* supplies the line about talking your way into places. Each quirk has its own line. Party members always get different ones.

The [theme generator](../src/themes.js) picks a group of quirks after all game choices are complete. If that group has no unused lines, it falls back to the shared group.

| First pick | What can come up |
| --- | --- |
| 25% · Class, subclass or ancestry | **Extravagant** requires at least two [Sorcerer](https://bg3.wiki/wiki/Sorcerer) levels. “Spend your sorcery points like somebody else is paying for them.” |
| 40% · Combat or performance | [These habits](../src/quirks/combat.js) use your training, fighting styles, feats and spells. For example, [Chromatic Orb](https://bg3.wiki/wiki/Chromatic_Orb) opens up fire, cold and lightning quirks. |
| 35% · Shared | Any build can draw from 277 ideas, including **Nudist**, [camp habits](../src/quirks/adventure.js) and [story choices](../src/quirks/roleplay.js). Some lines hint at campaign decisions. |

The remaining [title words](../src/titleWords.js) come from your classes. Your second subclass can lend a word, and some titles get an extra ending like *Spellblade*. Even when a nickname sounds like a subclass, follow the class line for your actual build. The [Barbarian example](architecture.md#follow-a-real-roll) shows how that happens. The quirk is optional and never changes your abilities or level choices.

## Where the app runs and what it saves

Use the [local installation instructions](../README.md#run-locally) on the host computer. Friends can open exported images on their phones without installing Fateforge.

When browser storage is available, the app keeps up to 20 rolls, including individual rerolls. On your next visit it opens the most recent party. Select an entry in **Roll history** to restore that party and its settings. Clearing site data removes the history.

History [recreates each roll](architecture.md#party-rolls-and-history), so app updates can change an old sheet. For a lasting copy, export each character separately. The image is 1,760 pixels wide and adjusts in height to fit all 12 levels.

## What the checks establish

A roll follows Fateforge’s supported choices. The odds, level splits, ability priorities and roleplay suggestions are design decisions. You’ll still need to judge party balance, find any suggested equipment and follow the prompts in the game.

See [how verification works](architecture.md#how-verification-works) for coverage and [Validate and develop](../README.md#validate-and-develop) for the commands.

<details>
<summary>Reproduce the example sheet from the project folder</summary>

```sh
node --input-type=module -e "import { rollParty } from './src/generator.js'; console.dir(rollParty(3490, { size: 1, count: 2, primary: 'Wizard', race: 'High Half-Elf' })[0], { depth: null })"
```

</details>
