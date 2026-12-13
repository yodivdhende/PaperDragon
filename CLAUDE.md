# PaperDragon

Printable card generator. Game data (attacks, items, conditions, maneuvers, statuses, attributes) lives in Google Sheets and is rendered as printable cards.

## Stack

- SvelteKit (Svelte 4) + TypeScript, built with Vite. SvelteKit only: there is no separate backend.
- The Rust API (`paper-dragon-api`) is removed. Do not add Rust code or depend on it.
- Google Sheets is read server-side in SvelteKit (`+server.ts` / `+page.server.ts` / `load` functions) with a service account.

## Layout

- `paper-dragon-front/` is the app (being migrated to SvelteKit).
  - `src/components/card-templates/`: card components (attack, item, condition, maneuver, status, action-back)
  - `src/components/attributes/`: attribute components
  - `src/services/spreadsheet.service.ts`: spreadsheet access. Move this logic server-side.

## Commands (run in `paper-dragon-front/`)

- `npm run dev`: dev server
- `npm run build`: production build
- `npm run check`: svelte-check / type check. Run it before finishing a change.

## Conventions

- Use Svelte 4 syntax (no runes) and strict TypeScript.
- Files use kebab-case (e.g. `attack-card.svelte`, `card-templates.type.ts`).
- Format with Prettier defaults and 2-space indentation.
- Use conventional commits (`feat:`, `fix:`, `chore:`, ...).

## Secrets

- Never commit credentials. Google service-account keys and tokens go in environment variables or gitignored `.env` files and are read only on the server. Never expose them to client code.
