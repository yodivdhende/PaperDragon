import { describe, expect, it } from 'vitest'
import { parseQuery } from './query'

describe('parseQuery', () => {
  it('parses free text and quoted phrases', () => {
    expect(parseQuery('fire "big hit"')).toEqual([
      { kind: 'text', value: 'fire', negate: false },
      { kind: 'text', value: 'big hit', negate: false },
    ])
  })
  it('parses fields, numbers, negation', () => {
    expect(parseQuery('t:attack k>=2 -o:poison')).toEqual([
      { kind: 'field', field: 'template', value: 'attack', negate: false },
      { kind: 'num', field: 'kost', op: '>=', value: 2, negate: false },
      { kind: 'field', field: 'effect', value: 'poison', negate: true },
    ])
  })
  it('treats unknown keys and non-numeric numbers as text', () => {
    expect(parseQuery('foo:bar k:x')).toHaveLength(2)
    expect(parseQuery('foo:bar')[0].kind).toBe('text')
  })
})
