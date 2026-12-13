import { json, error } from '@sveltejs/kit'
import { env } from '$env/dynamic/private'
import { syncFromSheets } from '$lib/server/sync'
import type { RequestHandler } from './$types'

// POST /api/sync with `Authorization: Bearer $SYNC_TOKEN` re-imports the Google Sheet into SQLite.
export const POST: RequestHandler = async ({ request }) => {
  if (!env.SYNC_TOKEN || request.headers.get('authorization') !== `Bearer ${env.SYNC_TOKEN}`) {
    throw error(401, 'Unauthorized')
  }
  return json({ synced: await syncFromSheets() })
}
