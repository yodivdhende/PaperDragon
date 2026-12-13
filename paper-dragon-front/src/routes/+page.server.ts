import { getDb } from '$lib/server/db'
import { searchCards } from '$lib/server/search'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = ({ url }) => {
  const q = url.searchParams.get('q') ?? ''
  const sort = url.searchParams.get('sort') ?? 'name'
  const dir = url.searchParams.get('dir') ?? 'asc'
  const page = Number(url.searchParams.get('page') ?? 1) || 1
  return { q, sort, dir, ...searchCards(getDb(), { q, sort, dir, page }) }
}
