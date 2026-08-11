import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  ShieldCheck,
  Printer,
  Search,
  Loader2,
  AlertTriangle,
  XCircle,
  Link2,
} from 'lucide-react'
import DigitalCertificate, { fmtCertDate } from '../components/DigitalCertificate'
import { fetchCertificate, STATUS_OK, STATUS_NOT_FOUND, STATUS_REVOKED } from '../services/certificates'
import { CERT_CENTER, LOGO_IMAGE } from '../config'

export default function Verifier() {
  const { i18n } = useTranslation()
  const t = i18n.getFixedT('fr')
  const [searchParams, setSearchParams] = useSearchParams()
  const code = searchParams.get('code') || ''
  const inputRef = useRef(null)

  const [input, setInput] = useState(code)
  const [result, setResult] = useState({ state: 'idle' })

  useEffect(() => {
    setInput(code)
    if (code) verify(code)
    else setResult({ state: 'idle' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code])

  async function verify(value) {
    const trimmed = (value || '').trim()
    if (!trimmed) return
    setResult({ state: 'loading' })
    try {
      const res = await fetchCertificate(trimmed)
      if (res.ok) {
        setResult({ state: STATUS_OK, cert: res.certificate })
      } else if (res.error === 'REVOKED') {
        setResult({ state: STATUS_REVOKED, cert: res.certificate })
      } else {
        setResult({ state: STATUS_NOT_FOUND })
      }
    } catch (err) {
      setResult({ state: 'error' })
    }
  }

  const submit = (e) => {
    e.preventDefault()
    const trimmed = input.trim()
    if (trimmed) setSearchParams({ code: trimmed }, { replace: true })
  }

  const verifyUrl = typeof window !== 'undefined' ? window.location.href.split('#')[0] : ''

  return (
    <section className="py-12 sm:py-16">
      <div className="container-page max-w-5xl">
        <div className="mb-10 text-center">
          <h1 className="section-title">{t('verifier.heading')}</h1>
          <p className="section-subtitle">{t('verifier.subtitle')}</p>
        </div>

        {/* Lookup form */}
        <form onSubmit={submit} className="no-print mx-auto mb-10 max-w-xl">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t('verifier.lookupPh')}
                dir="ltr"
                className="input-field !ps-10 text-start"
              />
            </div>
            <button type="submit" className="btn-primary shrink-0">
              {t('verifier.lookupBtn')}
            </button>
          </div>
        </form>

        {/* Result area */}
        <div className="min-h-[420px]">
          {result.state === 'idle' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500">
              {t('verifier.idle')}
            </div>
          )}

          {result.state === 'loading' && (
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white p-10 text-slate-500">
              <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
              <p>{t('verifier.loading')}</p>
            </div>
          )}

          {result.state === 'error' && (
            <StateCard icon={<XCircle className="h-10 w-10 text-red-500" />} title={t('verifier.error')} tone="red" />
          )}

          {result.state === STATUS_NOT_FOUND && (
            <StateCard
              icon={<AlertTriangle className="h-10 w-10 text-amber-500" />}
              title={t('verifier.notFound')}
              desc={t('verifier.notFoundDesc')}
              tone="amber"
            />
          )}

          {result.state === STATUS_REVOKED && (
            <StateCard
              icon={<XCircle className="h-10 w-10 text-red-500" />}
              title={t('verifier.revoked')}
              desc={t('verifier.revokedDesc')}
              tone="red"
            />
          )}

          {result.state === STATUS_OK && result.cert && (
            <div className="space-y-6">
              {/* ISFD proud banner */}
              <div
                dir="ltr"
                className="rounded-2xl border-2 border-isfd-gold/50 bg-gradient-to-b from-isfd-navy/[0.06] to-white p-6 text-center shadow-sm"
              >
                <div className="mx-auto flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-white ring-2 ring-isfd-gold">
                  {LOGO_IMAGE ? (
                    <img src={LOGO_IMAGE} alt="ISFD Laghouat" className="h-full w-full object-contain p-1" />
                  ) : (
                    <span className="font-heading text-2xl font-bold text-isfd-navy">ISFD</span>
                  )}
                </div>
                <p className="mt-4 text-lg font-bold text-isfd-navy">{CERT_CENTER.name}</p>
                <p className="mx-auto mt-3 max-w-3xl text-lg leading-relaxed text-slate-700">
                  {t('verifier.proud', {
                    center: CERT_CENTER.name,
                    name: result.cert.studentName,
                    formation: result.cert.formationTitle,
                    duration: result.cert.durationDays ? `${result.cert.durationDays} ${t('verifier.days')}` : '—',
                    hours: result.cert.totalHours ? `${result.cert.totalHours} ${t('verifier.hoursUnit')}` : '—',
                  })}
                </p>
                <p className="mt-4 text-xl font-bold uppercase tracking-wide text-isfd-gold-dark">
                  « {result.cert.formationTitle || ''} »
                </p>
              </div>

              {/* Verified badge */}
              <div className="no-print flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-green-200 bg-green-50 p-5">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-9 w-9 text-green-600" />
                  <div>
                    <p className="text-lg font-bold text-green-800">{t('verifier.badge')}</p>
                    <p className="text-sm text-green-700">{t('verifier.badgeDesc')}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button onClick={() => window.print()} className="btn-outline">
                    <Printer className="h-4 w-4" />
                    {t('verifier.print')}
                  </button>
                </div>
              </div>

              <DigitalCertificate cert={result.cert} verifyUrl={verifyUrl} />

              {/* Details for CV / LinkedIn */}
              <div className="no-print rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  <Detail label={t('verifier.dName')} value={result.cert.studentName} />
                  <Detail label={t('verifier.dFormation')} value={result.cert.formationTitle} />
                  <Detail label={t('verifier.dNumber')} value={result.cert.certificateNumber} mono />
                  <Detail label={t('verifier.dIssue')} value={fmtCertDate(result.cert.issueDate)} />
                </div>
                <div className="mt-5 flex items-start gap-2 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
                  <Link2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" />
                  <p dir="ltr" className="break-all text-start">{t('verifier.shareHint')}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function StateCard({ icon, title, desc, tone }) {
  const tones = {
    red: 'border-red-200 bg-red-50 text-red-700',
    amber: 'border-amber-200 bg-amber-50 text-amber-700',
  }
  return (
    <div className={`flex flex-col items-center gap-3 rounded-2xl border p-10 text-center ${tones[tone]}`}>
      {icon}
      <p className="text-lg font-bold">{title}</p>
      {desc && <p className="max-w-md text-sm">{desc}</p>}
    </div>
  )
}

function Detail({ label, value, mono }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</p>
      <p className={`mt-1 text-sm font-semibold text-slate-800 ${mono ? 'font-mono' : ''}`} dir={mono ? 'ltr' : undefined}>
        {value || '—'}
      </p>
    </div>
  )
}
