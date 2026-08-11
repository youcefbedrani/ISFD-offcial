import { SHEET_URL } from '../config'

// Fetches a certificate record from the Google Apps Script verifier endpoint.
// The URL is opened by the QR code on every certificate:
//   {website}/verifier?code=CERT-ISFD-2026-00014
export async function fetchCertificate(code) {
  if (!SHEET_URL) throw new Error('SHEET_NOT_CONFIGURED')
  if (!code) throw new Error('NO_CODE')
  const url = `${SHEET_URL}?code=${encodeURIComponent(code)}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Verify error ${res.status}`)
  return res.json()
}

export const STATUS_OK = 'ok'
export const STATUS_NOT_FOUND = 'not_found'
export const STATUS_REVOKED = 'revoked'
