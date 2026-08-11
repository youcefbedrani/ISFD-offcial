import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { QRCodeSVG } from 'qrcode.react'
import { CERT_CENTER, LOGO_IMAGE } from '../config'

const TEMPLATES = ['attestation_participation', 'certificat_formation', 'certificat_reussite']

export function fmtCertDate(value) {
  if (!value) return '—'
  const s = String(value)
  const m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (m) return `${m[3]}/${m[2]}/${m[1]}`
  const iso = s.match(/^(\d{4})-(\d{2})-(\d{2})T/)
  if (iso) return `${iso[3]}/${iso[2]}/${iso[1]}`
  return s
}

export default function DigitalCertificate({ cert, verifyUrl, className = '' }) {
  const { i18n } = useTranslation()
  const t = i18n.getFixedT('fr')
  const wrapRef = useRef(null)
  const [scale, setScale] = useState(1)
  const heading = 'font-heading'
  const bodyFont = 'font-body'

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const update = () => setScale(Math.min(1, el.clientWidth / 1122))
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const tpl = TEMPLATES.includes(cert?.template) ? cert.template : 'certificat_formation'
  const title = t(`verifier.tpl.title_${tpl}`)
  const city =
    CERT_CENTER.address.split(',')[1]?.trim().replace(/\s*\d+$/, '') ||
    CERT_CENTER.address.split(',')[0]
  const durationDays = cert?.durationDays ? `${cert.durationDays} ${t('verifier.days')}` : '—'
  const hours = cert?.totalHours ? `${cert.totalHours} ${t('verifier.hoursUnit')}` : '—'
  const body = t(`verifier.tpl.body_${tpl}`)
    .replace('{center}', CERT_CENTER.name)
    .replace('{name}', cert?.studentName || '')
    .replace('{birth}', fmtCertDate(cert?.dateOfBirth))
    .replace('{place}', cert?.placeOfBirth || '—')
    .replace('{duration}', durationDays)
    .replace('{hours}', hours)

  const period = cert?.sessionStart
    ? `${fmtCertDate(cert.sessionStart)} → ${fmtCertDate(cert.sessionEnd)}`
    : '—'

  return (
    <div ref={wrapRef} className={className}>
      <div
        className="certificate-scale"
        dir="ltr"
        style={{ width: 1122 * scale, height: 794 * scale, position: 'relative', overflow: 'hidden' }}
      >
      <div
        id="certificate-doc"
        className="certificate-page overflow-hidden bg-white shadow-2xl ring-1 ring-slate-200"
        style={{ transform: `scale(${scale})`, transformOrigin: 'top left', position: 'absolute', top: 0, left: 0 }}
      >
        <div className="certificate-border" />

        {/* Header */}
        <div className="absolute inset-x-16 top-16 flex items-center justify-between border-b-2 border-isfd-gold pb-4">
          <div className="flex items-center gap-3">
            {LOGO_IMAGE && (
              <img src={LOGO_IMAGE} alt="" className="h-9 w-auto" style={{ maxHeight: 34 }} />
            )}
            <div className={bodyFont} dir="ltr">
              <p className={`${heading} text-2xl font-bold text-isfd-navy`}>{CERT_CENTER.name}</p>
              <p className="text-sm text-slate-600">{CERT_CENTER.fullName}</p>
              <p className="text-xs italic text-isfd-gold">{CERT_CENTER.tagline}</p>
            </div>
          </div>
          <div className={`text-right ${bodyFont} text-xs text-slate-600`} dir="ltr">
            <p>{CERT_CENTER.address}</p>
            <p>{t('verifier.tel', { value: CERT_CENTER.phone })}</p>
            <p>{t('verifier.email', { value: CERT_CENTER.email })}</p>
          </div>
        </div>

        {/* Title */}
        <div className="absolute inset-x-16 top-44 text-center">
          <p className={`${heading} text-sm uppercase tracking-[0.4em] text-isfd-gold-dark`}>
            {t('verifier.official')}
          </p>
          <h1 className={`mt-2 ${heading} text-4xl font-bold uppercase tracking-wide text-isfd-navy`}>
            {title}
          </h1>
          <div className="mx-auto mt-3 h-1 w-48 bg-gradient-to-r from-transparent via-isfd-gold to-transparent" />
        </div>

        {/* Body */}
        <div className="absolute inset-x-16 top-64 text-center">
          <div className={`mx-auto max-w-3xl ${bodyFont} text-lg leading-relaxed text-slate-700`}>
            <p>{body}</p>
            <p className={`mt-6 ${heading} text-3xl font-bold uppercase tracking-wide text-isfd-navy`}>
              « {cert?.formationTitle || ''} »
            </p>
            <div className="mx-auto mt-6 grid max-w-xl grid-cols-3 gap-4">
              <InfoBox label={t('verifier.duration')} value={durationDays} />
              <InfoBox label={t('verifier.hours')} value={hours} />
              <InfoBox label={t('verifier.period')} value={period} />
            </div>
            <p className={`mt-6 ${bodyFont} text-sm italic text-slate-500`}>
              {t('verifier.issuedAt', { city, date: fmtCertDate(cert?.issueDate) })}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="absolute inset-x-16 bottom-14 flex items-end justify-between">
          <div className="flex flex-col items-center gap-2">
            <QRCodeSVG value={verifyUrl} size={72} level="M" />
            <p className="w-48 text-center text-[9px] text-slate-500">{t('verifier.verifyCaption')}</p>
          </div>
          <div className="certificate-seal">
            <p className="font-heading font-bold leading-tight">ISFD</p>
            <p>LAGHOUAT</p>
            <p className="text-[8px]">Excellentia</p>
          </div>
          <div className="text-center">
            <p className={`${heading} text-2xl font-bold text-isfd-navy`}>{'_'.repeat(20)}</p>
            <p className={`mt-1 ${bodyFont} text-sm font-semibold text-isfd-navy`}>{t('verifier.director')}</p>
            <p className="text-xs text-slate-500">ISFD Laghouat</p>
          </div>
        </div>

        {/* Footer strip */}
        <div className={`absolute inset-x-16 bottom-4 border-t border-slate-200 pt-2 text-center ${bodyFont} text-[9px] text-slate-500`}>
          <p>
            RC : {CERT_CENTER.rc} | NIF : {CERT_CENTER.nif} | AI : {CERT_CENTER.ai}
          </p>
          <p className="mt-0.5">
            {t('verifier.num')} : <b className="text-isfd-navy">{cert?.certificateNumber}</b>
          </p>
        </div>
      </div>
      </div>
    </div>
  )
}

function InfoBox({ label, value }) {
  return (
    <div className="rounded-lg border border-isfd-gold/30 bg-isfd-gold/5 px-3 py-2">
      <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-0.5 text-sm font-bold text-isfd-navy">{value}</p>
    </div>
  )
}
