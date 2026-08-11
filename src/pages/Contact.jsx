import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
  User,
  Tag,
  FileText,
} from 'lucide-react'
import { submitLead } from '../services/leads'
import { CONTACT_EMAIL, ADDRESS_LINE, MAP_EMBED_URL, waLink, PHONE_TEL, PHONE_DISPLAY } from '../config'

export default function Contact() {
  const { t } = useTranslation()
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle')

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    const body = [
      `${t('contactPage.name')}: ${form.name}`,
      `${t('contactPage.email')}: ${form.email}`,
      `${t('contactPage.subject')}: ${form.subject}`,
      `${t('contactPage.message')}: ${form.message}`,
    ].join('\n')

    await submitLead({
      sheetData: {
        type: 'contact',
        name: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message,
      },
      emailPayload: {
        from_name: form.name,
        reply_to: form.email,
        subject: form.subject,
        message: body,
      },
      mailto: {
        to: CONTACT_EMAIL,
        subject: form.subject || 'Contact',
        body,
      },
    })
    setStatus('success')
  }

  const inputIcon =
    'pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400'

  return (
    <section className="py-16">
      <div className="container-page">
        <div className="mb-12 text-center">
          <h1 className="section-title">{t('contactPage.heading')}</h1>
          <p className="section-subtitle">{t('contactPage.subtitle')}</p>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Info */}
          <div className="space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="space-y-5 text-sm">
                <p className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-primary-700">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <span>
                    <strong className="block text-slate-900">{t('contactInfo.address')}</strong>
                    <span className="text-slate-600">{ADDRESS_LINE}</span>
                  </span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-primary-700">
                    <Phone className="h-5 w-5" />
                  </span>
                  <span>
                    <strong className="block text-slate-900">{t('contactInfo.phone')}</strong>
                    <a href={`tel:${PHONE_TEL}`} className="text-primary-600 hover:underline" dir="ltr">
                      {PHONE_DISPLAY}
                    </a>
                  </span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-primary-700">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span>
                    <strong className="block text-slate-900">{t('contactInfo.email')}</strong>
                    <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary-600 hover:underline">
                      {CONTACT_EMAIL}
                    </a>
                  </span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-primary-700">
                    <Clock className="h-5 w-5" />
                  </span>
                  <span>
                    <strong className="block text-slate-900">{t('contactInfo.hours')}</strong>
                    <span className="text-slate-600">{t('contactInfo.hoursValue')}</span>
                  </span>
                </p>
              </div>
              <a href={waLink()} target="_blank" rel="noreferrer" className="btn-whatsapp mt-6 w-full">
                <MessageCircle className="h-4 w-4" />
                {t('cta.whatsapp')}
              </a>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
              <iframe
                title={t('contactInfo.mapTitle')}
                src={MAP_EMBED_URL}
                className="h-64 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          >
            {status === 'success' && (
              <div className="mb-6 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                {t('contactPage.success')}
              </div>
            )}
            {status === 'error' && (
              <div className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                <AlertCircle className="h-5 w-5 shrink-0" />
                {t('contactPage.error')}
              </div>
            )}

            <div className="space-y-5">
              <div>
                <label className="label-field" htmlFor="cname">
                  {t('contactPage.name')} *
                </label>
                <div className="relative">
                  <User className={inputIcon} />
                  <input
                    id="cname"
                    required
                    value={form.name}
                    onChange={set('name')}
                    placeholder={t('contactPage.namePh')}
                    className="input-field !ps-10"
                  />
                </div>
              </div>

              <div>
                <label className="label-field" htmlFor="cemail">
                  {t('contactPage.email')} *
                </label>
                <div className="relative">
                  <Mail className={inputIcon} />
                  <input
                    id="cemail"
                    type="email"
                    required
                    dir="ltr"
                    value={form.email}
                    onChange={set('email')}
                    placeholder={t('contactPage.emailPh')}
                    className="input-field !ps-10 text-start"
                  />
                </div>
              </div>

              <div>
                <label className="label-field" htmlFor="csubject">
                  {t('contactPage.subject')} *
                </label>
                <div className="relative">
                  <Tag className={inputIcon} />
                  <input
                    id="csubject"
                    required
                    value={form.subject}
                    onChange={set('subject')}
                    placeholder={t('contactPage.subjectPh')}
                    className="input-field !ps-10"
                  />
                </div>
              </div>

              <div>
                <label className="label-field" htmlFor="cmessage">
                  {t('contactPage.message')} *
                </label>
                <div className="relative">
                  <FileText className={`${inputIcon} !top-4`} />
                  <textarea
                    id="cmessage"
                    required
                    rows={5}
                    value={form.message}
                    onChange={set('message')}
                    placeholder={t('contactPage.messagePh')}
                    className="input-field !ps-10"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send className="h-4 w-4 rtl:-scale-x-100" />
              {status === 'sending' ? t('contactPage.sending') : t('contactPage.submit')}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
