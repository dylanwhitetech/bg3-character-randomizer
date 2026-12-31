# How Fateforge works

Fateforge gives one to four Baldur’s Gate 3 players a character with a quirk and a plan from level 1 to 12. You can also roll several characters for yourself and pick a favorite. Each sheet assumes a custom character in the unmodded Patch 8 game.

[First roll](#roll-your-first-character) · [Controls](#controls-and-defaults) · [Reading a sheet](#how-to-read-a-character-sheet) · [Generation rules](#how-fateforge-builds-a-party) · [Storage](#where-the-app-runs-and-what-it-saves) · [Validation](#what-the-checks-establish)

> **Persuasive Mind Weaver**<br>
> High Half-Elf · Folk Hero · Wizard 10 (Enchantment School) / Fighter 2<br>
> Talk your way into places you have absolutely no reason to be. Improvise the reason once inside.

[Open the full example sheet (PNG)](persuasive-mind-weaver.png). This character spends ten levels studying enchantment, then takes two Fighter levels. The title and its one-liner give you a starting point for roleplay. The class line tells you which levels to take.

## Roll your first character

1. **Open Fateforge on the host computer.** If the app is stopped, run `docker compose up --build -d` from the project folder. Open [localhost:5180](http://localhost:5180). The first visit rolls four characters. On later visits, the app opens the most recent saved roll.
2. **Decide how many sheets you want.** Set **Party size** to 1 for yourself or up to 4 for a group. To try a build like the example, choose **Two classes**, **Wizard** and **High Half-Elf**. These settings leave the second class, level split and quirk up to chance.
3. **Select Roll character or Roll party.** For a party, use the group icon to compare everyone's titles, builds and descriptions. Select an entry or a class tab to open a full sheet.
4. **Create your character in BG3.** Use the race, background, starting abilities and first class on the sheet. Follow one numbered row each time you level up. Pick skills, expertise, appearance, prepared spells, replacements and any unlisted options yourself.
5. **Share a sheet.** Select a character and choose **Export PNG**. The browser downloads one image with all 12 levels. Repeat for each player you want to send a sheet to.

If you play on [Explorer difficulty](https://bg3.wiki/wiki/Classes#Multiclassing), choose **Single class**. The game disables multiclassing on that difficulty.

## Controls and defaults

**Party size counts characters. Class mix counts classes within each character.** A party size of 4 with **Two classes** gives you four separate multiclass characters. The same filters apply to every member.

| Control | Default | What changes |
| --- | --- | --- |
| Party size | 4 | Generates one to four sheets. |
| Class mix | Any mix | Choose one to four classes per character, or let each member roll independently. |
| Primary class | Any class | Fixes the starting class for everyone. Other classes can still appear in later levels. |
| Race | Any race | Leave it open, select a race and let Fateforge choose its subrace, or select an exact ancestry such as High Half-Elf. |
| Advanced settings → Primary class weights | Martial 25, Caster 35, Hybrid 40 | Sets relative odds for the starting class group. Choosing a specific primary class overrides these weights. |
| Advanced settings → Subclass pool | All 57 selected | Only checked subclasses can appear. Unchecking every subclass of a class removes that class entirely, even from short multiclass paths. |

**To roll a particular subclass**, select its primary class and leave only the desired subclass checked under that class. Keep other classes enabled if you want to multiclass. For example, to start as an Enchantment Wizard, leave only Enchantment School checked under Wizard. Select **Apply selection**, then roll.

### Which action should I use?

| I want to… | What to do |
| --- | --- |
| Change the filters and generate a new party | Edit the settings and select **Roll party**. Editing the form alone leaves the displayed characters intact. |
| Replace one character and keep the others | Select that member and use the circular arrows. This uses the party’s **original settings**, including the original subclass pool. |
| Go back to an earlier party | Open **Roll history** and select an entry to restore its sheets and settings. Each single-member reroll also creates a history entry. |
| Clear my filters | Select **Reset**. This restores the defaults in the form. Roll again when ready. |
| Keep an exact copy for a campaign | Export the PNG. History keeps the last 20 rolls in this browser and can change when the generator is updated. |

## How to read a character sheet

The heading describes the finished build. **Starting abilities** are the values at character creation. **Level progression** tells you how to get from one to the other.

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

**Automatic** calls out a feature you receive without spending a choice. **No rolled choice** means Fateforge has no selection to recommend for that row. Follow any remaining prompts in the game. The [class reference](rules.md) covers subclass timing and other decisions. The [spell reference](spells.md) explains labels such as Learn, Any school, Secret and Arcanum.

## How Fateforge builds a party

1. **Filter the options.** The [generator](../src/generator.js) starts with the enabled subclasses grouped by class. The catalog covers 12 classes and 57 directly selectable subclasses. [Oathbreaker](https://bg3.wiki/wiki/Oathbreaker) requires breaking an oath during play. Barbarian and Sorcerer have separate Wild Magic entries.
2. **Choose a level split.** With the full pool, **Any mix** uses the odds below. If you enable fewer classes, the generator drops impossible counts and redistributes their odds proportionally. Each supported split for the chosen count is equally likely.
3. **Choose the classes.** The first class gets at least five levels. Fateforge prefers a primary class the party has yet to use. When a class repeats, it prefers an unused primary subclass where possible. Later classes must be distinct within that character. Classes that share a key ability with the primary class get better odds.
4. **Choose ancestry and background.** With no race filter, Fateforge rolls one of 11 races, then a subrace if applicable. This gives each race equal odds, so the 31 final ancestry options have different odds. It also picks one of 11 custom-character backgrounds.
5. **Fill the 12 rows.** [Class rules](../src/rules.js) and [spell selection](../src/spells.js) use each class’s own level. The generator tracks feats and fighting styles across the character to avoid duplicates. It also tries to avoid spending spell choices on spells already known.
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

The generator picks an eligible group by weight, then a class within that group. **Hybrid** here means a Paladin or Ranger start. A single-class Ranger qualifies. Setting Martial to zero prevents a random Fighter start, but a Wizard can still take Fighter levels. To exclude Fighter everywhere, uncheck all Fighter subclasses.

If a roll fails, check that you have enabled at least as many **different classes** as your selected mix requires. Then check that the selected primary class is enabled, or that at least one enabled group has positive weight when using **Any class**.

### How the title and description fit together

The first word of the title tells you which of the **500 quirks** you rolled. In **Persuasive Mind Weaver**, *Persuasive* supplies the line about talking your way into places. Each quirk has its own line. Party members always get different ones.

The [theme generator](../src/themes.js) reads the finished build and makes two choices.

1. **Pick a quirk.** The generator gives 25% of rolls a class, subclass or ancestry quirk. Another 40% draw from [combat and performance habits](../src/quirks/combat.js) that match the build’s training, fighting styles, feats or spells. The remaining 35% draw from 277 shared ideas about [adventuring](../src/quirks/adventure.js), [companions and choices](../src/quirks/roleplay.js). This shared pool also covers cases where a preferred pool has no unused lines.
2. **Finish the nickname.** Each class has [12 flavor words and 10 roles](../src/titleWords.js). Most rolls mix those words freely. About 15% use a subclass pairing like *Mind Weaver*. A second unlocked subclass can lend the first of those words. Only subclass pairings and builds that mix martial and caster classes have a 45% chance to try a fourth word like *Spellblade*. Titles stay within 41 characters.

For example, **Extravagant** tells you to spend your sorcery points like somebody else is paying for them. It only appears once you have at least two [Sorcerer](https://bg3.wiki/wiki/Sorcerer) levels. Learning [Chromatic Orb](https://bg3.wiki/wiki/Chromatic_Orb) opens up fire, cold and lightning quirks. Some lines suggest gear to look for or choices to make if the opportunity comes up. They can hint at campaign decisions.

Any class can roll **Nudist**. In **Nudist Storm Berserker**, “Berserker” is part of the nickname. Giant can still be your actual Barbarian subclass. Play up the joke or ignore it. Your stats and level choices stay the same.

## Where the app runs and what it saves

[Docker Compose](../compose.yaml) serves the app on the host computer. The browser runs the generator using bundled rules. Rolling works offline once the app is installed. Friends can use the exported images without running Fateforge. The default localhost address only works on the host computer.

[Roll history](../src/main.js) saves the settings, a starting number called a seed, and the sequence of individual rerolls in browser storage. Fateforge rebuilds the party from those inputs when you open a saved roll. Updates to the theme catalog can change the title and quirk of a saved character. Clearing site data removes the saved history. The [PNG exporter](../src/sheet.js) creates a 1,760-pixel-wide image locally and adjusts its height to fit the sheet.

See the [architecture and roll flow](architecture.md) for a diagram of the app.

## What the checks establish

[BG3.wiki](https://bg3.wiki/) is the project’s reference for game mechanics. The weights, supported splits, ability priorities, 11-feat pool and character quirks are Fateforge design choices. Ability Improvement is outside the current feat pool.

Maintainers can run these checks from the project folder after [installing the development dependencies](../README.md#validate-and-develop).

| When | Command | What it checks |
| --- | --- | --- |
| After a rules change | `npm test` | Class and spell progression, filters, themes and deliberately invalid sheets. |
| To sample many parties offline | `npm run simulate` | By default, 2,500 four-member parties against the local validation rules. |
| To check for wiki changes | `npm run audit:wiki` | Compares the local data with live wiki tables and option names, then runs the simulation. |
| After a layout or export change | `npm run test:ui` | Uses Chromium against the running app to check desktop and mobile layouts, visible choices and PNG downloads. |

The [audit](../scripts/audit.js) can catch an early subclass, an extra feat or a spell outside a class’s list. It cannot establish how well a party fights together, guarantee access to loot or confirm every choice in the game client.

<details>
<summary>Reproduce the example from the project folder with Node 24</summary>

The browser chooses a fresh seed on each roll. To inspect the exact example with the generator version used for this guide, run the following command.

```sh
node --input-type=module -e "import { rollParty } from './src/generator.js'; console.dir(rollParty(3490, { size: 1, count: 2, primary: 'Wizard', race: 'High Half-Elf' })[0], { depth: null })"
```

</details>
