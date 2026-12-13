import { GoogleAuth } from 'google-auth-library'
import { env } from '$env/dynamic/private'

/** Reads a range from Google Sheets using a service account (server-side only). */
export async function readRange(): Promise<string[][]> {
  const sheetId = env.SHEET_ID
  if (!sheetId) throw new Error('SHEET_ID is not set')
  const range = env.SHEET_RANGE ?? 'Cards!A1:Z'
  const credentials = env.GOOGLE_SERVICE_ACCOUNT_JSON ? JSON.parse(env.GOOGLE_SERVICE_ACCOUNT_JSON) : undefined
  const auth = new GoogleAuth({
    credentials,
    keyFile: credentials ? undefined : env.GOOGLE_APPLICATION_CREDENTIALS,
    scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
  })
  const client = await auth.getClient()
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(sheetId)}/values/${encodeURIComponent(range)}`
  const res = await client.request<{ values?: string[][] }>({ url })
  return res.data.values ?? []
}
