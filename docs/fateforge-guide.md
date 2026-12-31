# How Fateforge works

Roll one to four custom characters for Baldur’s Gate 3, pick a favorite and follow its sheet from level 1 to 12. Fateforge uses the unmodded Patch 8 rules. You can share the sheets with friends who don’t have the app.

[First roll](#roll-your-first-character) · [Controls](#controls-and-defaults) · [Reading a sheet](#how-to-read-a-character-sheet) · [Generation rules](#how-fateforge-builds-a-party) · [Storage](#where-the-app-runs-and-what-it-saves) · [Validation](#what-the-checks-establish)

### Built on dice rolls and game rules

Think of a roll as a series of dice tables. Your browser picks a class, checks which options are available as you level up, then draws a matching line from 500 prewritten quirks. The rules and tables ship with the app. You can [explore the source code](https://github.com/dylanwhitetech/bg3-character-randomizer) and see what goes into a roll.

AI helped develop Fateforge and write the roleplaying text. **Fateforge uses no AI when you play.** Rolling, restoring a party and exporting a sheet all happen locally, without prompts, accounts or tracking. Automated tests check sample builds against the rules we’ve recorded from [BG3.wiki](https://bg3.wiki/).

## Roll your first character

1. **Look at the first party.** Your first visit rolls four characters automatically. On a narrow screen, scroll past **Roll settings** to see them. Use **Party overview** (the group icon) to compare the builds and quirks. Select an entry or a class tab to read a sheet.
2. **Choose a new roll.** Set **Party size** to 1 for a single sheet or up to 4 for a group. Leave the other settings open for a surprise. Choose **Roll character** or **Roll party** to apply the settings.
3. **Keep the ones you like.** Select a character and use **Reroll this character** (the circular arrows) to replace just that member. This uses the settings from the original roll.
4. **Create a custom character in BG3.** Match the ancestry, background, first class and starting abilities. Follow row 1 at creation and the next row each time you level up. You choose appearance, skills, expertise, prepared spells, spell replacements and anything the sheet leaves open.
5. **Save or share.** Choose **Export PNG** to download the selected sheet with all 12 levels. Repeat for each character, then send the images to your group.

If you play on [Explorer difficulty](https://bg3.wiki/wiki/Classes#Multiclassing), choose **Single class**. The game disables multiclassing on that difficulty.

## Controls and defaults

**Party size counts characters. Class mix counts classes within each character.** A party size of 4 with **Two classes** gives you four separate multiclass characters. The same filters apply to every member.

| Control | Default | What changes |
| --- | --- | --- |
| Party size | 4 | Generates one to four sheets. |
| Class mix | Any mix | Set the number of classes on each sheet or let it vary across the party. |
| Primary class | Any class | Fixes the starting class for everyone. Other classes can still appear in later levels. |
| Race | Any race | Leave it open, select a race and let Fateforge choose its subrace, or select an exact ancestry such as High Half-Elf. |
| Advanced settings → Primary class weights | Martial 25, Caster 35, Hybrid 40 | Sets relative odds for the starting class group. Choosing a specific primary class overrides these weights. |
| Advanced settings → Subclass pool | All 57 selected | Only checked subclasses can appear. Unchecking every subclass of a class removes that class entirely, even from short multiclass paths. |

**Want a specific subclass?** For an Enchantment Wizard, set **Primary class** to **Wizard**. Open **Advanced settings → Subclass pool** and uncheck every Wizard option except **Enchantment School**. Keep other classes enabled if you want to multiclass. Choose **Apply selection**, then roll. You’ll take the subclass when its level comes up.

### Which action should I use?

| I want to… | What to do |
| --- | --- |
| Apply new filters | Choose **Roll character** or **Roll party**. Editing the form alone leaves the current sheets intact. |
| Replace one character and keep the others | Select that member and use the circular arrows. This uses the party’s **original settings**, including the original subclass pool. |
| Go back to an earlier party | Open **Roll history** and select an entry to restore its sheets and settings. Each single-member reroll also creates a history entry. |
| Clear my filters | Select **Reset**. This restores the defaults in the form. Roll again when ready. |
| Keep an exact copy for a campaign | Export the PNG. History rebuilds the sheet and may change after an app update. |

## How to read a character sheet

> **Persuasive Mind Weaver**<br>
> High Half-Elf · Folk Hero · Wizard 10 (Enchantment School) / Fighter 2<br>
> Talk your way into places you have absolutely no reason to be. Improvise the reason once inside.

[Open the full example sheet (PNG)](persuasive-mind-weaver.png). The class line shows the finished level 12 build in play order. Start as a Wizard, take ten Wizard levels in total, then switch to Fighter. The title and one-liner are optional roleplay ideas.

To try a similar build, choose **Two classes**, **Wizard** and **High Half-Elf**. The second class, level split, background and quirk can all vary.

### Where the starting scores come from

The large numbers **already include** the small +2 and +1 markers. In the example, start with 14 Intelligence and 15 Dexterity before bonuses. Apply +2 to Intelligence and +1 to Dexterity to reach 16 in both.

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
| 1 | Wizard 1 | Take Mage Hand as your ancestry cantrip. Choose the three Wizard cantrips and learn the six spells listed separately. You decide which spells to prepare. |
| 2 | Wizard 2 | Choose Enchantment School. Learn Find Familiar and Magic Missile. |
| 4 and 8 | Wizard 4 and 8 | Take Mobile at 4 and War Caster at 8, along with the listed spell choices. |
| 10 | Wizard 10 | Take the last Wizard level in this build. |
| 11 | Fighter 1 | Use **Add Class** to start Fighter. Choose Defence as your fighting style. |
| 12 | Fighter 2 | Gain Action Surge automatically. |

Why is there no Fighter subclass or third feat? [Fighter](https://bg3.wiki/wiki/Fighter) unlocks a subclass at Fighter 3. This build stops at Fighter 2. [Feats](https://bg3.wiki/wiki/Feats) normally arrive at class levels 4, 8 and 12, with extra picks at Fighter 6 and Rogue 10. Neither class in this example reaches its own level 12.

### What the labels mean

- **Learn** lists spells to add at that level. For a Wizard, these go in the spellbook. Decide which spells to prepare in game.
- **Automatic** highlights a feature you gain on a row with no rolled decisions. The sheet omits many automatic benefits.
- **No rolled choice** means Fateforge has no selection to suggest for that level. Follow any prompts the game gives you.

The [class reference](rules.md) covers subclass timing and other decisions. The [spell reference](spells.md) explains **Any school**, **Secret** and **Arcanum**.

## How Fateforge builds a party

1. **Filter the options.** The [generator](../src/generator.js) starts with the enabled subclasses grouped by class. The catalog covers 12 classes and 57 directly selectable subclasses. [Oathbreaker](https://bg3.wiki/wiki/Oathbreaker) requires breaking an oath during play. Barbarian and Sorcerer have separate Wild Magic entries.
2. **Choose a class count.** With the full pool, **Any mix** uses the odds below. With fewer classes, the generator drops impossible counts and redistributes their odds proportionally.
3. **Choose classes and levels.** Fateforge prefers a starting class the party hasn’t used yet. It gives each supported split for the chosen count equal odds. The first class gets at least five levels. If two characters start with the same class, the generator favors different subclasses. Later classes must be distinct within that character. Classes that share a key ability with the primary class get better odds.
4. **Choose ancestry and background.** With no race filter, Fateforge rolls one of 11 races, then a subrace if applicable. This gives each race equal odds, so the 31 final ancestry options have different odds. It also picks one of 11 custom-character backgrounds.
5. **Assign scores and fill the 12 rows.** The build determines where the starting scores go. [Class rules](../src/rules.js) and [spell selection](../src/spells.js) use each class’s own level. The generator tracks feats and fighting styles across the character to avoid duplicates. It also tries to avoid spending spell choices on spells already known.
6. **Give the character a title and a quirk.** The generator chooses a description that fits the build and skips any already used by the party.

| Classes per character | Any mix odds with all classes enabled | Supported level splits in play order |
| ---: | ---: | --- |
| 1 | 32% | 12 |
| 2 | 46% | 6/6, 7/5, 8/4, 9/3, 10/2, 11/1 |
| 3 | 18% | 5/4/3, 6/3/3, 6/4/2, 7/3/2, 8/3/1 |
| 4 | 4% | 5/3/2/2, 6/3/2/1, 5/4/2/1, 5/3/3/1 |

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

The first word of the title tells you which of the **500 quirks** you rolled. In **Persuasive Mind Weaver**, *Persuasive* supplies the line about talking your way into places. Each quirk has its own line. Party members always get different ones.

The [theme generator](../src/themes.js) picks a group of quirks after all game choices are complete. If that group has no unused lines, it falls back to the shared group.

| First pick | What can come up |
| --- | --- |
| 25% · Class, subclass or ancestry | **Extravagant** requires at least two [Sorcerer](https://bg3.wiki/wiki/Sorcerer) levels. “Spend your sorcery points like somebody else is paying for them.” |
| 40% · Combat or performance | [These habits](../src/quirks/combat.js) use your training, fighting styles, feats and spells. For example, [Chromatic Orb](https://bg3.wiki/wiki/Chromatic_Orb) opens up fire, cold and lightning quirks. |
| 35% · Shared | Any build can draw from 277 ideas, including **Nudist**, [camp habits](../src/quirks/adventure.js) and [story choices](../src/quirks/roleplay.js). Some lines hint at campaign decisions. |

The remaining [title words](../src/titleWords.js) come from your classes. Your second subclass can lend a word, and some titles get an extra ending like *Spellblade*. In **Nudist Storm Berserker**, “Berserker” is a nickname. If the class line says **Barbarian 12 (Giant)**, choose Giant. The quirk never changes your abilities or level choices.

## Where the app runs and what it saves

Open [localhost:5180](http://localhost:5180) on the computer running Fateforge. Once installed, the app works without internet access. The default address only works on that computer. To view a sheet on your phone, send yourself the exported PNG.

[Roll history](../src/main.js) keeps up to 20 entries in this browser when storage is available. On your next visit, Fateforge opens the most recent roll. Each entry stores the settings, a starting number called a seed, and any individual rerolls. The same inputs reproduce the same party with the same generator version.

Clearing site data removes the history. Updates to rules or quirks can change a replayed sheet. **Export PNG** preserves the sheet as you see it today, including the title and quirk. The [exporter](../src/sheet.js) creates a 1,760-pixel-wide image locally and adjusts its height to fit all 12 levels.

For setup, see the [local installation instructions](../README.md#run-locally). The [architecture and roll flow](architecture.md) shows how the app works.

## What the checks establish

[BG3.wiki](https://bg3.wiki/) is the project’s reference for game mechanics. The weights, supported splits, ability priorities, 11-feat pool and character quirks are Fateforge design choices. Ability Improvement is outside the current feat pool.

Normal rolls use the rules bundled with the app. A separate [manual audit](../scripts/audit.js) compares selected rules with the wiki. Opening a wiki link takes you to that site. Nothing gets looked up online as part of a roll.

The default simulation checks 10,000 sheets. It can catch an early subclass, an extra feat or a spell outside a class’s list. It can’t tell you how well the party fights together, guarantee access to equipment or confirm every choice in the game client.

<details>
<summary>Run the checks and reproduce the example with Node 24</summary>

Maintainers can run these checks from the project folder after [installing the development dependencies](../README.md#validate-and-develop).

| When | Command | What it checks |
| --- | --- | --- |
| After a rules change | `npm test` | Class and spell progression, filters, themes and deliberately invalid sheets. |
| To sample many parties offline | `npm run simulate` | By default, 2,500 four-member parties against the local validation rules. |
| To check for wiki changes | `npm run audit:wiki` | Compares the local data with live wiki tables and option names, then runs the simulation. |
| After a layout or export change | `npm run test:ui` | Uses Chromium against the running app to check desktop and mobile layouts, visible choices and PNG downloads. |

To inspect the example from this guide, run the following command from the project folder.

```sh
node --input-type=module -e "import { rollParty } from './src/generator.js'; console.dir(rollParty(3490, { size: 1, count: 2, primary: 'Wizard', race: 'High Half-Elf' })[0], { depth: null })"
```

</details>
