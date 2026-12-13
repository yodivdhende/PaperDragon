import { createRequire } from 'node:module'
import type { DatabaseSync as Db } from 'node:sqlite'
import { mkdirSync } from 'node:fs'
import { dirname } from 'node:path'
import { env } from '$env/dynamic/private'

// Loaded via require: Vite strips the `node:` prefix from static `node:sqlite` imports.
const { DatabaseSync } = createRequire(import.meta.url)('node:sqlite') as typeof import('node:sqlite')

let db: Db | undefined

export function getDb(): Db {
  if (db) return db
  const path = env.DATABASE_PATH ?? 'data/cards.db'
  if (path !== ':memory:') mkdirSync(dirname(path), { recursive: true })
  db = openDb(path)
  return db
}

export function openDb(path: string): Db {
  const d = new DatabaseSync(path)
  d.exec(`
    CREATE TABLE IF NOT EXISTS cards (
      id TEXT PRIMARY KEY,
      template TEXT NOT NULL,
      name TEXT NOT NULL DEFAULT '',
      type TEXT NOT NULL DEFAULT '',
      image TEXT NOT NULL DEFAULT '',
      kost TEXT NOT NULL DEFAULT '',
      effect TEXT NOT NULL DEFAULT '',
      damage TEXT NOT NULL DEFAULT '',
      damageType TEXT NOT NULL DEFAULT '',
      mind TEXT NOT NULL DEFAULT '',
      strength TEXT NOT NULL DEFAULT '',
      reflex TEXT NOT NULL DEFAULT '',
      kost_n REAL, damage_n REAL, mind_n REAL, strength_n REAL, reflex_n REAL
    );
    CREATE INDEX IF NOT EXISTS cards_template ON cards(template);
    CREATE INDEX IF NOT EXISTS cards_name ON cards(name);
    CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT NOT NULL);
  `)
  return d
}
