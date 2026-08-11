# ISFD-offcial

Official website of **ISFD — Institut Supérieur de Formation Digitale**, Laghouat, Algeria.

Includes the certificate authenticity verification system: the QR code printed on every
ISFD certificate opens `/verifier?code=...`, which displays the full certificate with an
explicit "verified & authentic" confirmation, backed by Google Sheets + Apps Script.

## Stack

- React 18 + Vite + Tailwind CSS
- i18next — Arabic / French / English
- Google Sheets + Apps Script backend (lead collector + certificate verification)
- Deployed as a static site on Render's global CDN (free tier, no spin-down)

## Quick start

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
```

## Deploy (Render free tier)

1. Push this repo to GitHub.
2. On [Render](https://render.com) → **New** → **Blueprint** → connect this repo.
3. `render.yaml` auto-configures: static site on the free plan, SPA fallback for
   `/verifier`, long-lived caching of hashed assets, and security headers.

## Certificate verification setup

1. Deploy `google-sheets/Code.gs` as an Apps Script **Web App** (Execute as Me, anyone can access).
2. Paste the web app URL into `SHEET_URL` in `src/config.js`.
3. In the ISFD desktop software, set the sync URL to the same web app and the `center_website`
   to this site's domain — printed certificates then carry a QR that deep-links to `/verifier?code=...`.
