# Fateforge architecture and roll flow

Fateforge is a static web app. Docker serves files on your computer. The browser builds each character, remembers recent rolls and creates the PNG. A separate set of Node scripts checks the rules against BG3.wiki.

## What runs where

```mermaid
flowchart TD
    subgraph build["Image build · on your computer"]
      repo["Git checkout<br/>src, docs and public"] --> vite["Node 24 + Vite<br/>Bundle code, rules, fonts and guide"]
    end
    subgraph serve["Docker · localhost:5180"]
      nginx["nginx · port 8080<br/>Static files"]
    end
    vite -->|dist| nginx
    subgraph client["Browser"]
      ui["Controls and party view<br/>main.js"]
      generator["Character generator<br/>generator.js"]
      catalogs["Local rules, spell lists and quirks"]
      history[("Browser storage<br/>20 recent rolls")]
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

[Compose](../compose.yaml) maps IPv4 loopback port 5180 to port 8080 inside the container. The [Dockerfile](../Dockerfile) uses Node for the build. Only nginx and the compiled files ship in the running image. The [guide](fateforge-guide.md) is compiled from Markdown at build time. Changing code, rules or guide text requires a rebuild with `docker compose up --build -d`.

The app has no server-side character API, account system, database, vector index or AI service. It samples a path through local rules instead of storing every possible character. New rolls require no external network access. Following a wiki or GitHub link opens an external site.

## Follow a real roll

This example uses seed **924**, one character, Single class, Barbarian and the remaining default settings.

| Step | What happens | Example result |
| --- | --- | --- |
| 1. Roll | [main.js](../src/main.js) reads the filters and gets a random starting number from the browser. | The example fixes that number at 924 so it can be reproduced. |
| 2. Choose a path | [generator.js](../src/generator.js) filters subclasses, chooses a supported split and assigns each class its own level count. | Barbarian 12, with Giant at Barbarian 3. |
| 3. Create the character | The generator rolls ancestry and background, then assigns the 27-point starting array by ability priority. | High Elf, Sage. STR 16, DEX 14, CON 16, INT 10, WIS 10, CHA 8. |
| 4. Fill levels | [rules.js](../src/rules.js) selects class features and feats. [spells.js](../src/spells.js) selects eligible spells. [features.js](../src/features.js) supplies automatic milestones for otherwise empty rows. | Minor Illusion from High Elf at 1, Sentinel at 4, Tough at 8 and Savage Attacker at 12. |
| 5. Add flavor | [themes.js](../src/themes.js) checks the completed path, ancestry and known spells, selects a fresh quirk and adds [title words](../src/titleWords.js). | **Nudist Storm Berserker** · “Go into battle wearing nothing but a grin. Armor just slows you down.” The actual subclass is Giant. |
| 6. Display and share | [sheet.js](../src/sheet.js) renders the data. Export uses a fixed-width copy of that sheet in the browser. | One 1,760-pixel-wide PNG, saved locally. |

Reproduce that exact character in the project folder with Node 24.

```sh
node --input-type=module -e "import { rollParty } from './src/generator.js'; console.dir(rollParty(924, {size: 1, count: 1, primary: 'Barbarian'})[0], {depth: null})"
```

### Party rolls and history

- **Roll party** starts from a new seed. Each subsequent member gets the next seed and sees earlier members. This favors fresh primary classes and prevents repeated quirk descriptions.
- **Reroll** records a new seed for the selected slot. It uses the original party settings and the other members when drawing a replacement. Changing the form affects the next whole-party roll.
- **Roll history** stores the seed, settings and ordered rerolls under `fateforge.v1` in local storage. The browser regenerates the party from those inputs, so generator updates can change past results. A PNG preserves an exact snapshot. Clearing browser data removes the history.

## How verification works

```mermaid
flowchart LR
    wiki["BG3.wiki"] -->|live pages| audit["npm run audit:wiki"]
    data["Checked-in rules and spell data"] --> audit
    audit -->|if sources match| sim["Seeded party simulation"]
    offline["npm run simulate"] --> sim
    sim --> checks["Check each sheet"]
    checks --> result["Coverage totals or failing seed"]
```

The [audit](../scripts/audit.js) compares selected wiki tables and option names against the local data, then validates 10,000 generated sheets by default. It reports differences for review and never edits the catalog.

### When does Fateforge contact BG3.wiki?

| Action | Wiki access |
| --- | --- |
| Start Docker, open the app, roll, reroll, view history, read the guide or export a PNG | None. The browser uses the bundled catalog. |
| Click a wiki link in a sheet or guide | The destination opens in a separate tab. |
| Run `npm test` or `npm run simulate` | None. Both use checked-in data. |
| Run `npm run audit:wiki` | A complete check currently covers 43 distinct pages. The class and spell checks overlap. The [fetcher](../scripts/wiki.js) reuses each page in memory during that run, spaces requests at least half a second apart and allows up to three attempts per page. The number of simulated sheets has no effect on wiki traffic. |

There is no scheduled refresh in the app. Run the audit when updating rules or reviewing a game patch, inspect any differences and commit reviewed catalog changes. A wiki edit alone never changes a player's roll.

[Unit tests](../tests) check individual rules. [Browser tests](../tests/browser.js) compare generated rows to the displayed sheets and exercise history, the guide and PNG downloads on desktop and mobile. These checks cover the encoded rules. Combat strength, equipment synergy and campaign outcomes still need playtesting.

[Player guide](fateforge-guide.md) · [Class rules](rules.md) · [Spell selection](spells.md) · [Run the tests](../README.md#validate-and-develop)
