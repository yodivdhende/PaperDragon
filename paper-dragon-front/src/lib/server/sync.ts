import type { DatabaseSync } from 'node:sqlite'
import { CardTemplates, type CardData } from '../../components/card-templates/card-templates.type'
import { readRange } from './sheets'
import { getDb } from './db'

const COLUMNS = ['id', 'template', 'name', 'type', 'image', 'kost', 'effect', 'damage', 'damageType', 'mind', 'strength', 'reflex'] as const
const NUMERIC = ['kost', 'damage', 'mind', 'strength', 'reflex'] as const
const TEMPLATES = new Set<string>(Object.values(CardTemplates))

const num = (s: string) => (s.trim() !== '' && Number.isFinite(Number(s)) ? Number(s) : null)

/** First row is the header; columns are matched by name (case-insensitive). Rows with an unknown template or no id are skipped. */
export function rowsToCards(rows: string[][]): Record<string, string>[] {
  const [header, ...body] = rows
  if (!header) return []
  const idx = new Map(header.map((h, i) => [h.trim().toLowerCase(), i]))
  const out: Record<string, string>[] = []
  for (const row of body) {
    const card: Record<string, string> = {}
    for (const c of COLUMNS) card[c] = String(row[idx.get(c.toLowerCase()) ?? -1] ?? '').trim()
    if (card.id && TEMPLATES.has(card.template)) out.push(card)
  }
  return out
}

export function replaceCards(db: DatabaseSync, cards: Record<string, string>[]): number {
  const insert = db.prepare(
    `INSERT INTO cards (${COLUMNS.join(',')}, ${NUMERIC.map((n) => n + '_n').join(',')})
     VALUES (${[...COLUMNS, ...NUMERIC].map(() => '?').join(',')})
     ON CONFLICT(id) DO UPDATE SET ${[...COLUMNS.slice(1), ...NUMERIC.map((n) => n + '_n')].map((c) => `${c}=excluded.${c}`).join(',')}`,
  )
  db.exec('BEGIN')
  try {
    db.exec('CREATE TEMP TABLE IF NOT EXISTS seen (id TEXT PRIMARY KEY); DELETE FROM seen;')
    const mark = db.prepare('INSERT OR IGNORE INTO seen VALUES (?)')
    for (const c of cards) {
      insert.run(...COLUMNS.map((k) => c[k]), ...NUMERIC.map((k) => num(c[k])))
      mark.run(c.id)
    }
    db.exec('DELETE FROM cards WHERE id NOT IN (SELECT id FROM seen)')
    db.prepare("INSERT INTO meta(key,value) VALUES('synced_at',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").run(new Date().toISOString())
    db.exec('COMMIT')
  } catch (e) {
    db.exec('ROLLBACK')
    throw e
  }
  return cards.length
}

export async function syncFromSheets(): Promise<number> {
  return replaceCards(getDb(), rowsToCards(await readRange()))
}

export function rowToCard(row: Record<string, unknown>): CardData {
  const r = row as Record<string, string>
  return { ...Object.fromEntries(COLUMNS.map((c) => [c, r[c]])), template: r.template } as unknown as CardData
}
