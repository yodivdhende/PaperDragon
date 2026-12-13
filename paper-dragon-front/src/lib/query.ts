// Scryfall-style query parser. Pure functions, usable on server and client.
// Syntax: free words match name/effect/type; `key:value`, `key>=n`, `-term`, "quoted phrase".

export type Field = 'template' | 'name' | 'type' | 'effect' | 'damageType' | 'id'
export type NumField = 'kost' | 'damage' | 'mind' | 'strength' | 'reflex'
export type Op = ':' | '=' | '>' | '>=' | '<' | '<='

export type Term =
  | { kind: 'text'; value: string; negate: boolean }
  | { kind: 'field'; field: Field; value: string; negate: boolean }
  | { kind: 'num'; field: NumField; op: Op; value: number; negate: boolean }

const ALIASES: Record<string, Field | NumField> = {
  t: 'template', template: 'template', n: 'name', name: 'name', type: 'type', ty: 'type',
  o: 'effect', effect: 'effect', dt: 'damageType', damagetype: 'damageType', id: 'id',
  k: 'kost', kost: 'kost', cost: 'kost', d: 'damage', dmg: 'damage', damage: 'damage',
  m: 'mind', mind: 'mind', s: 'strength', str: 'strength', strength: 'strength',
  r: 'reflex', reflex: 'reflex',
}
const NUM_FIELDS = new Set<string>(['kost', 'damage', 'mind', 'strength', 'reflex'])

function tokenize(input: string): string[] {
  const out: string[] = []
  const re = /(-?[A-Za-z]+(?:>=|<=|[:=<>])"[^"]*"|-?"[^"]*"|\S+)/g
  for (const m of input.matchAll(re)) out.push(m[0])
  return out
}

const unquote = (s: string) => s.replace(/^"(.*)"$/, '$1')

export function parseQuery(input: string): Term[] {
  const terms: Term[] = []
  for (let tok of tokenize(input.trim())) {
    let negate = false
    if (tok.startsWith('-') && tok.length > 1) {
      negate = true
      tok = tok.slice(1)
    }
    const m = /^([A-Za-z]+)(>=|<=|[:=<>])(.+)$/.exec(tok)
    const key = m ? ALIASES[m[1].toLowerCase()] : undefined
    if (m && key) {
      const op = m[2] as Op
      const value = unquote(m[3])
      if (NUM_FIELDS.has(key)) {
        const n = Number(value)
        if (Number.isFinite(n)) {
          terms.push({ kind: 'num', field: key as NumField, op, value: n, negate })
          continue
        }
      } else {
        terms.push({ kind: 'field', field: key as Field, value, negate })
        continue
      }
    }
    terms.push({ kind: 'text', value: unquote(tok), negate })
  }
  return terms
}
