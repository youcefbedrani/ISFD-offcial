import emailjs from '@emailjs/browser'
import { SHEET_URL, EMAILJS, CONTACT_EMAIL } from '../config'

const isEmailConfigured =
  EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey

// Primary channel: Google Sheet (all leads land in the spreadsheet).
async function sendToSheet(data) {
  if (!SHEET_URL) throw new Error('SHEET_NOT_CONFIGURED')
  const res = await fetch(SHEET_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error(`Sheet error ${res.status}`)
  return res.json()
}

// Secondary channel (optional): EmailJS email notification.
async function sendEmail(payload) {
  if (!isEmailConfigured) throw new Error('EMAILJS_NOT_CONFIGURED')
  await emailjs.send(EMAILJS.serviceId, EMAILJS.templateId, payload, {
    publicKey: EMAILJS.publicKey,
  })
}

// Last resort: open the visitor's email client with a pre-filled message.
export function openMailto({ to, subject, body }) {
  const url = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  window.location.href = url
}

// Unified submit used by the Booking and Contact forms:
// 1. Google Sheet (always, once configured)   → leads
// 2. EmailJS email (optional, best effort)    → notification
// 3. mailto: fallback if neither is configured
export async function submitLead({ sheetData, emailPayload, mailto }) {
  let sheetOk = false
  try {
    await sendToSheet(sheetData)
    sheetOk = true
  } catch {
    // Sheet not configured yet or unreachable
  }

  if (isEmailConfigured) {
    try {
      await sendEmail(emailPayload)
    } catch {
      // Best effort — never block the success message on email failure
    }
  }

  if (!sheetOk && !isEmailConfigured) {
    openMailto(mailto)
  }
}
