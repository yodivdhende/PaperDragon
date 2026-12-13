import type { DatabaseSync } from 'node:sqlite'
import type { CardData } from '../../components/card-templates/card-templates.type'
import { parseQuery, type Term } from '../query'
import { rowToCard } from './sync'

type SqlValue = string | number

const SORTS: Record<string, string> = {
  name: 'name COLLATE NOCASE', kost: 'kost_n', damage: 'damage_n', template: 'template', id: 'id',
}
export const PAGE_SIZE = 24

const like = (s: string) => `%${s.replace(/[\\%_]/g, '\\$&')}%`

function termToSql(t: Term): { sql: string; params: SqlValue[] } {
  let sql: string
  let params: SqlValue[]
  if (t.kind === 'text') {
    sql = `(name LIKE ? ESCAPE '\\' OR effect LIKE ? ESCAPE '\\' OR type LIKE ? ESCAPE '\\')`
    params = [like(t.value), like(t.value), like(t.value)]
  } else if (t.kind === 'field') {
    if (t.field === 'template' || t.field === 'id') {
      sql = `${t.field} = ? COLLATE NOCASE`
      params = [t.value]
    } else {
      sql = `${t.field} LIKE ? ESCAPE '\\'`
      params = [like(t.value)]
    }
  } else {
    const op = t.op === ':' ? '=' : t.op
    sql = `${t.field}_n ${op} ?`
    params = [t.value]
  }
  return t.negate ? { sql: `NOT COALESCE(${sql}, 0)`, params } : { sql, params }
}

export function searchCards(db: DatabaseSync, opts: { q?: string; sort?: string; dir?: string; page?: number }) {
  const terms = parseQuery(opts.q ?? '')
  const parts = terms.map(termToSql)
  const where = parts.length ? `WHERE ${parts.map((p) => p.sql).join(' AND ')}` : ''
  const params = parts.flatMap((p) => p.params)
  const order = `${SORTS[opts.sort ?? ''] ?? SORTS.name} ${opts.dir === 'desc' ? 'DESC' : 'ASC'}, id`
  const page = Math.max(1, Math.floor(opts.page ?? 1))
  const total = (db.prepare(`SELECT COUNT(*) AS n FROM cards ${where}`).get(...params) as { n: number }).n
  const rows = db
    .prepare(`SELECT * FROM cards ${where} ORDER BY ${order} LIMIT ? OFFSET ?`)
    .all(...params, PAGE_SIZE, (page - 1) * PAGE_SIZE)
  return { cards: rows.map(rowToCard) as CardData[], total, page, pageSize: PAGE_SIZE }
}

export function getCard(db: DatabaseSync, id: string): CardData | undefined {
  const row = db.prepare('SELECT * FROM cards WHERE id = ?').get(id)
  return row ? rowToCard(row) : undefined
}
