# Fateforge architecture and roll flow

## What runs where

```mermaid
flowchart TD
    subgraph build["Image build · on your computer"]
      repo["Git checkout<br/>src, docs and public"] --> vite["Node 24 + Vite<br/>Bundle code, rules, fonts and guide"]
    end
    subgraph serve["Docker"]
      nginx["nginx · port 8080<br/>Static files"]
    end
    vite -->|dist| nginx
    subgraph client["Browser"]
      ui["Controls and party view<br/>main.js"]
      generator["Character generator<br/>generator.js"]
      catalogs["Local rules, spell lists and quirks"]
      history[("Browser storage<br/>Recent roll inputs")]
      sheet["Character sheet<br/>sheet.js"]
      png["PNG download"]
      ui -->|settings and seed| generator
      catalogs --> generator
      generator -->|one to four builds| sheet
      ui -->|save inputs| history
      history -->|replay| ui
      sheet -->|Export PNG| png
    end
    nginx -->|HTML, CSS and JavaScript| ui
    nginx -->|bundled data| catalogs
```

[Compose](../compose.yaml) forwards the [local port](../README.md#run-locally) to nginx. The [Dockerfile](../Dockerfile) ships only nginx and the compiled assets. [Vite](../vite.config.js) renders the [player guide](fateforge-guide.md) once. The Markdown between the `quick-help:start` and `quick-help:end` comments also supplies the short **How it works** panel.

The browser samples one path through the local catalogs for each character. Storage scales with the catalogs and recent roll inputs, without a database of every possible build.

## Follow a real roll

Trace a single-class Barbarian through the modules with the command below.

| Step | What happens | Example result |
| --- | --- | --- |
| 1. Roll | [main.js](../src/main.js) reads the filters and gets a random starting number from the browser. | The example supplies a fixed seed for replay. |
| 2. Choose a path | [generator.js](../src/generator.js) filters subclasses, chooses a supported split and assigns each class its own level count. | Barbarian 12, with Giant at Barbarian 3. |
| 3. Create the character | The generator rolls ancestry and background, then assigns the 27-point starting array by ability priority. | High Elf, Sage. STR 16, DEX 14, CON 16, INT 10, WIS 10, CHA 8. |
| 4. Fill levels | [rules.js](../src/rules.js) selects class features and feats. [spells.js](../src/spells.js) selects eligible spells. [features.js](../src/features.js) supplies automatic milestones for otherwise empty rows. | Minor Illusion from High Elf at 1, Sentinel at 4, Tough at 8 and Savage Attacker at 12. |
| 5. Add flavor | [themes.js](../src/themes.js) checks the completed path, ancestry, fighting styles, feats and known spells. It selects a quirk and adds [title words](../src/titleWords.js). | **Nudist Storm Berserker** · “Go into battle wearing nothing but a grin. Armor just slows you down.” Giant supplies the nickname *Storm Berserker*. |
| 6. Display and share | [sheet.js](../src/sheet.js) renders the data. Export uses a fixed-width copy of that sheet in the browser. | One PNG containing every level. |

Reproduce the example from the project folder with the [development setup](../README.md#validate-and-develop).

```sh
node --input-type=module -e "import { rollParty } from './src/generator.js'; console.dir(rollParty(924, {size: 1, count: 1, primary: 'Barbarian'})[0], {depth: null})"
```

### Party rolls and history

`rollParty` increments the seed per slot. Each call to `rollCharacter` sees the preceding members. A replacement sees all members except the one being replaced. See [party selection](fateforge-guide.md#how-fateforge-builds-a-party) for the resulting preferences.

[main.js](../src/main.js) stores the base seed, settings and ordered pairs of slot index and replacement seed in local storage under `fateforge.v1`. Replay regenerates the base party, then applies those pairs in order. This makes draw order and catalog order significant. See [history and export](fateforge-guide.md#where-the-app-runs-and-what-it-saves) for retention and player guidance.

## How verification works

```mermaid
flowchart LR
    wiki["BG3.wiki"] -->|live pages| audit["Live audit"]
    data["Checked-in rules and spell data"] --> audit
    audit -->|if sources match| sim["Seeded party simulation"]
    offline["Offline simulation"] --> sim
    sim --> checks["Check each sheet"]
    checks --> result["Coverage totals or failing seed"]
```

Use the [README command table](../README.md#validate-and-develop) to run these checks.

- **Catalog verification.** The [live audit](../scripts/audit.js) compares [character data](rules.md) against wiki tables for race relationships, ability rules, class progression, feats and milestones. Some options are checked by name only. [Spell checks](../scripts/spells-wiki.js) parse class progression and tier lists, selected patron and bonus choices, and dragon ancestry grants against the [spell sources](spells.md#spell-sources).
- **Generated sheets.** The [validator](../scripts/validate.js) checks rolled choices against independently encoded [class schedules](../scripts/rule-check.js) and spell counts. The option catalogs are shared. [Unit tests](../tests) include deliberately invalid sheets.
- **Presentation.** [Browser checks](../tests/browser.js) compare rendered choices with the rolled data and exercise the dialogs, history and PNG downloads.

### When does Fateforge contact BG3.wiki?

Only an explicit live audit fetches wiki data. Normal use, builds and offline checks make no wiki requests. Following an external link opens the destination in another tab.

A complete audit currently covers 43 distinct pages. The [fetcher](../scripts/wiki.js) reuses each page in memory for the run, spaces requests at least half a second apart and allows up to three attempts per page. The number of simulated sheets has no effect on wiki traffic.

There is no scheduled sync. If a fetch fails, a table changes shape or a rule differs, the audit stops for review. Check the source before committing any catalog updates. The audit never rewrites the data.
