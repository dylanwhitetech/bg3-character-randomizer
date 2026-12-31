# Fateforge

A local Baldur’s Gate 3 character randomizer for one to four custom characters. Each roll pairs a thematic title with a matching roleplay quirk. Each sheet includes a level 1–12 path and a one-page PNG export.

[Read the Fateforge guide](docs/fateforge-guide.md) for a walkthrough of a Wizard 10 / Fighter 2 roll, including its starting scores, level choices and quirk. In the app, open **How it works → Read the full Fateforge guide**.

> **Nudist Storm Berserker**<br>
> Giant · Barbarian 12<br>
> Go into battle wearing nothing but a grin. Armor just slows you down.

## Run locally

With Docker Desktop running, open a terminal in this directory and run

```sh
docker compose up --build -d
```

Open [localhost:5180](http://localhost:5180). Compose binds only to IPv4 loopback. To change the port, set `BG3_PORT` before starting Compose. Stop the app with `docker compose down`. The built image serves static files with nginx. All fonts, icons, rules and randomization run locally. No account, database, remote model, wiki connection or API key is needed for a roll.

## At the table

1. Pick party size, class count, primary class and race or subrace. Advanced settings can narrow the subclass pool and adjust the primary class weights. Roll to apply changes.
2. Open the group icon for an overview, or switch between class tabs. Reroll replaces only the selected member using that party’s original settings. The most recent 20 rolls live in this browser. Seed replay assumes the same version of the generator.
3. Start with a custom character. Starting scores include the marked +2 and +1 bonuses. The numbered rows are character levels. A class name followed by a number indicates the level within that class.
4. Choose skills, expertise, cosmetics, prepared spells, replacements and unlisted options in game. An automatic milestone is a reminder. Some levels require no generated decision.
5. **Export PNG** downloads the current sheet at 1,760 pixels wide, with height adjusted to fit the entire character. No upload is involved.

## Design and scope

[Architecture and roll flow](docs/architecture.md) shows how Docker, the browser and the wiki checks fit together.

- Inspired by [jokaah’s generator](https://github.com/jokaah/bg3_random_build), Fateforge pairs each build with one of 500 quirks. Anyone can roll 277 of them, including **Nudist**. Class features, ancestry and spells open up more. The [party generation guide](docs/fateforge-guide.md#how-the-title-and-description-fit-together) explains how the names and jokes fit together.
- The [character rules](docs/rules.md) and [spell rules](docs/spells.md) document the Patch 8 data and link to sources. [BG3.wiki](https://bg3.wiki/) is a community reference. It is the project’s rules authority. The [character creation](https://bg3.wiki/wiki/Character_creation) page explains the 27-point budget, bonuses and backgrounds. We omit origin-specific backgrounds.
- Coverage includes 11 races, 31 final ancestry choices, 12 classes and 57 directly selectable subclasses. [Oathbreaker](https://bg3.wiki/wiki/Oathbreaker) requires a story action. Select single class for [Explorer difficulty](https://bg3.wiki/wiki/Classes#Multiclassing). Multiclass builds use two to four distinct classes. Classes taken for fewer levels than their subclass threshold stay unlabelled at subclass level.
- The generator samples a small set of level splits with a primary class of at least five levels. With the full pool, Any mix uses class-count weights of 32/46/18/4 percent. The default primary weights are 25/35/40 for martial, caster and hybrid. Hybrid here means Ranger or Paladin. The remaining classes favor shared starting abilities. A party prefers different primary classes when possible.
- No precomputed build index is needed. [Seeded generation](src/generator.js) draws one constrained path at a time. Time and storage depend on the small catalogs and the selected party, regardless of how many theoretical combinations exist. The exact total changes with allowed level splits, order and choices. A vector database would add a service while leaving all the discrete rules to check.
- Feats come from a curated pool of 11, excluding Ability Improvement. Spell and feature grants can overlap, and a legal class split can have weak synergies. No mod support or in-game verification is claimed.

## Validate and develop

Use Node 24 and npm. `npm ci` installs locked dependencies. `npm run dev` starts Vite. `npm run build` builds the static app.

| Command | What it checks |
| --- | --- |
| `npm test` | Offline rules, all subclasses and stopping levels, party constraints, mutation tests and sample builds |
| `npm run simulate` | 2,500 seeded parties, 10,000 sheets, cycling through random and fixed class counts |
| `npm run audit:wiki` | Read live wiki tables, check local reference data, then run the same simulation |
| `npm run audit:wiki -- --parties=25000` | Live checks plus 100,000 generated sheets |
| `npx playwright install chromium` | One-time browser installation for UI testing |
| `npm run test:ui` | Desktop and mobile Chromium against the running Docker app. Override `APP_URL` for another local server |

On failure the loop prints the party seed and class count. For example, run `npm run simulate -- --parties=1 --seed=164 --count=1` to replay a single-class test party. Count 0 means Any mix. Browser checks compare the displayed rows with the generated data and save screenshots and actual downloads under `test-results/`.

The [live audit](scripts/audit.js) reads each page once per run with rate limiting. It checks race relationships, backgrounds, class and subclass names, class-level unlocks, feat schedules, ability rules, milestone rows and option names. [Spell checks](scripts/spells-wiki.js) parse class progression and spell lists. [Sheet validation](scripts/validate.js) also uses a [separate schedule](scripts/rule-check.js) for other choices. The live check verifies some option names by presence on their pages. It does not parse every rule from prose. A network error, changed table structure or changed game data fails the audit for review. The app never silently rewrites its catalogs.

Fan-made and unaffiliated with Larian Studios or Wizards of the Coast. No game artwork or generated illustrations are included. See [notices](public/NOTICES.txt) for the bundled fonts, interface icons and export library.
