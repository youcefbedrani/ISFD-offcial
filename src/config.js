// ============================================================
// CENTER CONFIG — TODO: fill in the Google Sheets URL (see google-sheets/Code.gs)
// ============================================================

// WhatsApp number in international format (country code + number, no + or spaces)
export const WHATSAPP_NUMBER = '213778605168'

// Phone number displayed on the site (Algerian format)
export const PHONE_DISPLAY = '0778 60 51 68'
export const PHONE_TEL = '+213778605168'

// Official contact email
export const CONTACT_EMAIL = 'isfd.laghouat.contact@gmail.com'

// Custom logo image (optional). Drop a logo file into /public and set its path
// here (e.g. 'logo.png'). Leave empty to use the built-in ISFD SVG logo.
export const LOGO_IMAGE = '/logo.png'

// Physical address in Algeria
// TODO: replace with the real ISFD address
export const ADDRESS_LINE = 'Algérie'

// Google Maps embed URL for Algeria (placeholder — replace with exact location)
// TODO: replace with the real center location iframe URL
export const MAP_EMBED_URL =
  'https://www.google.com/maps?q=Algérie&output=embed'

// Center identity used on the digital certificate (verifier page) and footers.
// Keep in sync with the desktop software (Paramètres → Informations).
export const CERT_CENTER = {
  name: 'ISFD Laghouat',
  fullName: 'Institut Supérieur de Formation Digitale',
  tagline: 'Excellence et Innovation au Cœur du Sahara',
  address: 'Cité 200 Logts, Laghouat 03000, Algérie',
  phone: PHONE_DISPLAY,
  email: CONTACT_EMAIL,
  rc: 'RC-03000-2023-0001',
  nif: 'NIF-000123456789',
  ai: 'AI-0300-2023-0001',
}

// Social links (placeholder URLs)
// TODO: replace with real social media profiles
export const SOCIAL = {
  facebook: 'https://facebook.com/',
  instagram: 'https://instagram.com/',
}

// Google Sheets lead collector.
// Every booking and every contact form message is appended to your spreadsheet.
// SETUP: open your spreadsheet → Extensions → Apps Script → paste the code from
// google-sheets/Code.gs → Deploy → New deployment → Web app → Execute as Me,
// Who has access: "Anyone" → copy the Web app URL and paste it below.
// Spreadsheet: https://docs.google.com/spreadsheets/d/16NjYxTRHgkJe83MtwF7jGuazxjGhKcRnDZH3ndFVKWQ
// Deployment ID: AKfycbxoKmgk5yxMTs0okAcDTZe1NyfIolugyZypZFeSMYjgZR3bJMhRx8Hy9qb4Ogw60iE6
export const SHEET_URL =
  'https://script.google.com/macros/s/AKfycbxoKmgk5yxMTs0okAcDTZe1NyfIolugyZypZFeSMYjgZR3bJMhRx8Hy9qb4Ogw60iE6/exec'

// EmailJS configuration (optional secondary channel).
// Create a free account at https://www.emailjs.com and paste your keys below.
// If EmailJS is not configured, leads still go to the Google Sheet (and fall back
// to a mailto: link if the sheet URL is also empty).
// TODO: replace with real EmailJS keys (optional)
export const EMAILJS = {
  serviceId: '',
  templateId: '',
  publicKey: '',
}

// Helper: build a WhatsApp deep link
export const waLink = (text = '') =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`
