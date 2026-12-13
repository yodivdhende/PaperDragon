import { describe, expect, it, vi } from 'vitest'
vi.mock('$env/dynamic/private', () => ({ env: {} }))
vi.mock('./sheets', () => ({ readRange: async () => [] }))
import { openDb } from './db'
import { replaceCards, rowsToCards } from './sync'
import { getCard, searchCards } from './search'

const rows = [
  ['id', 'Template', 'name', 'kost', 'effect', 'damage'],
  ['a1', 'attack', 'Fire Bolt', '2', 'Burns the target', '5'],
  ['a2', 'attack', 'Slash', '1', 'Quick hit', '3'],
  ['i1', 'item', 'Potion', '3', 'Heal. No burns.', ''],
  ['x', 'bogus', 'Skipped', '', '', ''],
]

describe('sync + search', () => {
  const db = openDb(':memory:')
  replaceCards(db, rowsToCards(rows))

  it('skips invalid rows', () => expect(searchCards(db, {}).total).toBe(3))
  it('filters by template and numeric ops', () => {
    expect(searchCards(db, { q: 't:attack k>=2' }).cards.map((c) => (c as any).id)).toEqual(['a1'])
  })
  it('negates and does free-text search', () => {
    expect(searchCards(db, { q: 'burns -t:item' }).total).toBe(1)
    expect(searchCards(db, { q: '-t:attack' }).total).toBe(1)
  })
  it('sorts', () => {
    expect(searchCards(db, { sort: 'kost', dir: 'desc' }).cards[0]).toMatchObject({ id: 'i1' })
  })
  it('removes cards missing from a later sync', () => {
    replaceCards(db, rowsToCards(rows.slice(0, 2)))
    expect(searchCards(db, {}).total).toBe(1)
    expect(getCard(db, 'a2')).toBeUndefined()
  })
})
