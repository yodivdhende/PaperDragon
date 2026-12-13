import { error } from '@sveltejs/kit'
import { getDb } from '$lib/server/db'
import { getCard } from '$lib/server/search'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = ({ params }) => {
  const card = getCard(getDb(), params.id)
  if (!card) throw error(404, 'Card not found')
  return { card }
}
