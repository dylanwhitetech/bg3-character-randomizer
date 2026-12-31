# Fateforge

A local Baldur’s Gate 3 character randomizer for one to four custom characters. Each roll pairs a thematic title with a matching roleplay quirk. Each sheet includes a level 1–12 path and a one-page PNG export.

Inspired by [jokaah’s BG3 Random Build Generator](https://github.com/jokaah/bg3_random_build).

## Run locally

### Prerequisites and dependencies

- Install and start [Docker Desktop](https://docs.docker.com/compose/install/) on Windows, macOS or Linux. It includes Docker Compose. On Windows, use Linux containers. On Linux, Docker Engine with the Compose plugin also works.
- Use a modern web browser. Chrome and Edge are good choices for PNG export.
- Use an internet connection for the first build to download the images and packages. Once built, Fateforge can run offline.

Docker installs the dependencies listed in [package.json](package.json) using [package-lock.json](package-lock.json). You can skip installing Node.js, npm and Baldur’s Gate 3 on the host computer. Git is optional.

### Install Fateforge

**1. Get the files.** [Download the ZIP](https://github.com/dylanwhitetech/bg3-character-randomizer/archive/refs/heads/main.zip), extract it, then open a terminal in the folder containing `compose.yaml`. On Windows, right-click inside that folder and choose **Open in Terminal**.

If you prefer Git, run these commands instead.

```sh
git clone https://github.com/dylanwhitetech/bg3-character-randomizer.git
cd bg3-character-randomizer
```

**2. Build and start the app.** Run this from the folder containing `compose.yaml`. The first build can take a few minutes.

```sh
docker compose up --build -d
```

**3. Open [localhost:5180](http://localhost:5180)** on the same computer. You should see **Roll settings** and a character sheet. Open **How it works** for a quick start and a link to the full player guide.

The default setup listens only on `127.0.0.1`. To show friends a character on another device, share the exported PNG.

### Stop, restart or update

Run these commands from the same folder with Docker running.

| Goal | What to do |
| --- | --- |
| Stop Fateforge | Run `docker compose down`. This removes the container but keeps the built image. |
| Start it again | Run `docker compose up -d`, then reopen the app. |
| Update | For a Git clone, run `git pull --ff-only`. For a ZIP install, download and extract the latest ZIP and replace the old project files, keeping any local `.env`. Repeat [step 2](#install-fateforge) to rebuild. |

### Troubleshooting

| Symptom | What to check |
| --- | --- |
| Docker is missing or cannot connect | Start Docker Desktop and wait for the engine to be ready. Open a new terminal and check `docker compose version` and `docker info`. |
| Compose cannot find a configuration file | Open the extracted folder containing `compose.yaml` and `Dockerfile`. The ZIP may have an extra outer folder. |
| Port 5180 is in use | Add `BG3_PORT=5181` to a plain text file named `.env` beside `compose.yaml`. Repeat step 2 and open [localhost:5181](http://localhost:5181). [Roll history](docs/fateforge-guide.md#where-the-app-runs-and-what-it-saves) is separate for each port. |
| The page won’t open | Check `docker compose ps` for a healthy `randomizer` service and the mapped port. Run `docker compose logs randomizer` for startup errors. |

## Documentation

The root files cover project setup and contributor guidance. Player and technical references live in [docs/](docs/). Give each topic one home, including within a document. Update that section and link to it wherever else readers need it. Add a row here when introducing a new reference.

### Documentation matrix

| Topic | Where to edit | What belongs there |
| --- | --- | --- |
| Getting started and development | [Run locally](#run-locally) and [Validate and develop](#validate-and-develop) | Prerequisites, installation, updates, troubleshooting and development commands |
| Agent workflow | [AGENTS.md](AGENTS.md) | Project constraints and checks for coding agents |
| Playing Fateforge | [Player guide](docs/fateforge-guide.md) | Both help views, controls, sheet walkthrough, roll odds, quirks, history and export |
| Character rules | [Character progression](docs/rules.md) | Supported races, classes, subclasses, non-spell choices, level requirements and their sources |
| Spell rules | [Spell choices](docs/spells.md) | Spell labels, grants, selection limits and class spell lists |
| Implementation | [Architecture](docs/architecture.md) | Module responsibilities, seed replay, network access and how validation works |
| Third-party licenses | [Notices](public/NOTICES.txt) | License texts and attribution for bundled assets and libraries |

Keep proposed features in [GitHub issues](https://github.com/dylanwhitetech/bg3-character-randomizer/issues) until they ship.

## Validate and develop

For development outside Docker, install [Node.js](https://nodejs.org/en/download) 24 and npm. Run `npm ci` in the project folder to install the locked dependencies. `npm run dev` starts Vite and prints the local URL. `npm run build` builds the static app.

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
