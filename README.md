# Fateforge

A local Baldur’s Gate 3 character randomizer for one to four custom characters. Each roll pairs a thematic title with a matching roleplay quirk. Each sheet includes a level 1–12 path and a one-page PNG export.

Inspired by [jokaah’s BG3 Random Build Generator](https://github.com/jokaah/bg3_random_build).

## Run locally

With Docker Desktop running, open a terminal in this directory and run

```sh
docker compose up --build -d
```

Open [localhost:5180](http://localhost:5180). Compose binds only to IPv4 loopback. To change the port, set `BG3_PORT` before starting Compose. Stop the app with `docker compose down`.

In the app, open **How it works** for a quick start or **Read the full Fateforge guide** for a worked example.

## Documentation

The root files cover project setup and contributor guidance. Player and technical references live in [docs/](docs/). Give each topic one home, including within a document. Update that section and link to it wherever else readers need it. Add a row here when introducing a new reference.

### Documentation matrix

| Topic | Where to edit | What belongs there |
| --- | --- | --- |
| Getting started and development | [Run locally](#run-locally) and [Validate and develop](#validate-and-develop) | Docker setup, ports, development commands and test procedures |
| Agent workflow | [AGENTS.md](AGENTS.md) | Project constraints and checks for coding agents |
| Playing Fateforge | [Player guide](docs/fateforge-guide.md) | Both help views, controls, sheet walkthrough, roll odds, quirks, history and export |
| Character rules | [Character progression](docs/rules.md) | Supported races, classes, subclasses, non-spell choices, level requirements and their sources |
| Spell rules | [Spell choices](docs/spells.md) | Spell labels, grants, selection limits and class spell lists |
| Implementation | [Architecture](docs/architecture.md) | Module responsibilities, seed replay, network access and how validation works |
| Third-party licenses | [Notices](public/NOTICES.txt) | License texts and attribution for bundled assets and libraries |

Keep proposed features in [GitHub issues](https://github.com/dylanwhitetech/bg3-character-randomizer/issues) until they ship.

## Validate and develop

Use Node 24 and npm. `npm ci` installs locked dependencies. `npm run dev` starts Vite. `npm run build` builds the static app.

| Command | What it checks |
| --- | --- |
| `npm test` | Offline rules, all subclasses and stopping levels, party constraints, invalid sheets, sample builds and documentation links |
| `node --test tests/rules.test.js` | Focused class progression checks |
| `npm run simulate` | 2,500 seeded parties, 10,000 sheets, cycling through random and fixed class counts |
| `npm run audit:wiki` | Read live wiki tables, check local reference data, then run the same simulation |
| `npm run audit:wiki -- --parties=25000` | Live checks plus 100,000 generated sheets |
| `npx playwright install chromium` | One-time browser installation for UI testing |
| `npm run test:ui` | Desktop and mobile Chromium against the running Docker app. Override `APP_URL` for another local server |

On failure the loop prints the party seed and class count. For example, run `npm run simulate -- --parties=1 --seed=164 --count=1` to replay a single-class test party. Count 0 means Any mix. Browser checks save screenshots and downloads under `test-results/`. Rebuild Docker after changing code, data or guide text before testing the container.

See [how verification works](docs/architecture.md#how-verification-works) for audit coverage and limitations.

Fan-made and unaffiliated with Larian Studios or Wizards of the Coast. No game artwork or generated illustrations are included.
