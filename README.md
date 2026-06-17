# Echoes of the Realm

A Dungeons & Dragons 5e **encounter difficulty calculator** for Dungeon Masters.
Pick a party, add monsters, and see the encounter's difficulty (Easy → Deadly) update live
as you adjust the line-up — then save encounters to revisit later.

## How it works

- **Parties** — create parties of characters (name, class, level). Stored in the local API.
- **Monsters** — browsed and searched from the [Open5e](https://open5e.com/) API, with "Load more"
  paging. Open5e returns a Challenge Rating but no XP, so XP is derived from CR via the DMG table.
- **Difficulty** — each party member's XP thresholds are summed and compared against the total
  monster XP (adjusted by an encounter-size multiplier) to produce the rating.
- **Encounters** — saved as denormalised snapshots (party members and monsters are copied in),
  so a saved encounter stays accurate even if the source party is later changed or deleted.

## Tech stack

**Frontend**
- React 19 + TypeScript
- Vite 6 (dev server & build)
- Tailwind CSS v4
- React Router 7 (routing)
- TanStack React Query v5 (server state: caching, refetch, invalidation, infinite query)
- Vitest + Testing Library (unit tests)

**Backend** (`server/`)
- Node + Express 4
- SQLite via better-sqlite3
- ts-node (runs TypeScript directly, no build step)

State is split by kind: **server state** → React Query, the **encounter builder's working state**
→ `useReducer`, transient **UI state** → `useState`. Difficulty is derived from the selection,
never stored.

## Prerequisites

- Node 22 (see [.nvmrc](./.nvmrc)) — `nvm use` if you have nvm
- npm

## Setup

```bash
# 1. Clone
git clone <repository-url>
cd echoes-of-the-realm

# 2. Install frontend dependencies
npm install

# 3. Install backend dependencies (the API in server/ has its own package.json)
npm install --prefix server

# 4. Create your local environment file
cp .env.example .env
```

The frontend reads the API base URL from `.env`. The committed
[.env.example](./.env.example) holds the default for local development:

```
VITE_API_BASE=http://localhost:4000
```

Copying it to `.env` (step 4) is all that's needed — no edits required.

> **Note:** `.env` is git-ignored, so this step is required on every fresh
> clone. If you skip it, `VITE_API_BASE` is undefined and the app fails to
> load parties/encounters (the requests fall through to the Vite dev server
> and return HTML instead of JSON).

## Running

```bash
npm run dev
```

This starts **both** processes together (via `concurrently`):

- web (Vite) → http://localhost:5173
- api (Express) → http://localhost:4000

Open http://localhost:5173 in your browser.

To run them separately:

```bash
npm run dev:web      # frontend only
npm run dev:server   # backend only
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Run frontend + backend together |
| `npm run dev:web` | Run the Vite frontend only |
| `npm run dev:server` | Run the Express API only |
| `npm run build` | Type-check and build the frontend for production |
| `npm run preview` | Preview the production build |
| `npm test` | Run the unit tests (Vitest) |
| `npm run lint` | Lint with ESLint |

## Tests

```bash
npm test
```

The suite focuses on the encounter difficulty calculator — the core domain logic — covering the
party XP thresholds, the encounter-size multiplier, the difficulty bands, and the empty-state guard.

## Project structure

```
src/                  Frontend
  api/                API clients + types
  components/         Presentational components (ui, monsters, parties, encounters)
  reducers/           Encounter builder state (useReducer)
  hooks/              React Query hooks + the difficulty calculator
  lib/                Pure helpers (CR→XP, XP thresholds)
  pages/              Route containers (parties, monsters, encounters)
  layouts/            App shell + sidebar

server/               Backend (Express + SQLite)
  src/
    index.ts          App setup, middleware, route mounting
    db.ts             Database connection + schema
    types.ts          DB row types
    serializers.ts    Row → API JSON conversion
    routes/           Parties + encounters routers
```

The API (parties + encounters CRUD) follows an OpenAPI contract; the server's JSON is camelCase to match it.

## What I'd do next

This was a time-boxed build, so I shipped a working vertical slice first and deliberately left the
following as next steps:

- Dark mode and light mode
- Custom monsters
- Pagination on saved parties / encounters once they pass ~10
- Full level 1–20 XP thresholds (the calculator currently covers levels 1–4)
- Storybook for the reusable components
- i18n support (multi-language)
- Home / landing page (intro + quick actions + recent lists)
- Mobile-first / fully responsive layout
- Accessibility check with a screen reader
- Full unit-test coverage across all pages
- End-to-end (Playwright) tests for the encounter flow
- PWA support (installable, offline)
- AI assistant for planning encounters
