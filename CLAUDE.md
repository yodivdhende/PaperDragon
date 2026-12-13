# PaperDragon

Printable card generator. Game data (attacks, items, conditions, maneuvers, statuses, attributes) lives in Google Sheets and is rendered as printable cards.

## Stack

- SvelteKit (Svelte 4) + TypeScript, built with Vite and `adapter-node`. SvelteKit only: there is no separate backend.
- `@sveltejs/kit` is pinned to 2.9: newer versions ship Svelte 5 runes internals that break under Svelte 4 (the error page 500s). Do not upgrade kit without upgrading Svelte.
- The Rust API is removed. Do not add Rust code.
- Card database ("lite Scryfall"): Google Sheets is synced into SQLite (`node:sqlite`, Node 22+, file at `DATABASE_PATH`, default `data/cards.db`, gitignored) and searched there.

## Layout

- `paper-dragon-front/` is the app (being migrated to SvelteKit).
  - `src/components/card-templates/`: card components (attack, item, condition, maneuver, status, action-back)
  - `src/components/attributes/`: attribute components
  - `src/lib/query.ts`: Scryfall-style query parser (`t:attack k>=2 -o:poison "phrase"`)
  - `src/lib/server/`: `db.ts` (SQLite schema), `sheets.ts` (Sheets REST via service account), `sync.ts` (sheet rows to DB), `search.ts` (query to SQL, pagination, sort)
  - `src/routes/`: `/` browse and search grid, `/cards/[id]` detail, `/syntax` help, `POST /api/sync` (Bearer `SYNC_TOKEN`)
  - Sheet format: a header row, with columns `id, template, name, type, image, kost, effect, damage, damageType, mind, strength, reflex`. Rows with an unknown template or no id are skipped.
  - Config: see `.env.example`

## Commands (run in `paper-dragon-front/`)

- `npm run dev`: dev server
- `npm run build`: production build
- `npm run check`: svelte-check / type check. Run it before finishing a change.
- `npm test`: vitest (query parser, sync, search)

## Conventions

- Use Svelte 4 syntax (no runes) and strict TypeScript.
- Import `node:sqlite` only as a type; load it with `createRequire` (see `db.ts`), because Vite strips the `node:` prefix from static imports.
- Files use kebab-case (e.g. `attack-card.svelte`, `card-templates.type.ts`).
- Format with Prettier defaults and 2-space indentation.
- Use conventional commits (`feat:`, `fix:`, `chore:`, ...).

## Secrets

- Never commit credentials. Google service-account keys and tokens go in environment variables or gitignored `.env` files and are read only on the server. Never expose them to client code.
