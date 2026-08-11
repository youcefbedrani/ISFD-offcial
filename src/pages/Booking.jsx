import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  Send,
  CalendarDays,
  User,
  Phone,
  Mail,
  GraduationCap,
  FileText,
} from 'lucide-react'
import { submitLead } from '../services/leads'
import { courses, getCourse, courseTitle } from '../data/courses'
import { CONTACT_EMAIL, waLink } from '../config'

export default function Booking() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const [searchParams] = useSearchParams()
  const preselected = getCourse(searchParams.get('course'))

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    course: preselected ? String(preselected.id) : '',
    date: '',
    notes: '',
  })
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const selectedCourse = useMemo(() => getCourse(form.course), [form.course])

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const whatsappText = () => {
    const parts = [
      t('booking.whatsappMsg'),
      selectedCourse ? `«${courseTitle(selectedCourse, lang)}»` : '',
      form.name ? `${t('booking.fullName')}: ${form.name}` : '',
      form.phone ? `${t('booking.phone')}: ${form.phone}` : '',
      form.date ? `${t('booking.startDate')}: ${form.date}` : '',
      form.notes ? `${t('booking.notes')}: ${form.notes}` : '',
    ]
    return parts.filter(Boolean).join('\n')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    const courseLabel = selectedCourse ? courseTitle(selectedCourse, lang) : form.course

    const body = [
      `${t('booking.fullName')}: ${form.name}`,
      `${t('booking.phone')}: ${form.phone}`,
      `${t('booking.email')}: ${form.email}`,
      `${t('booking.course')}: ${courseLabel}`,
      `${t('booking.startDate')}: ${form.date || '—'}`,
      `${t('booking.notes')}: ${form.notes || '—'}`,
    ].join('\n')

    await submitLead({
      sheetData: {
        type: 'booking',
        name: form.name,
        phone: form.phone,
        email: form.email,
        course: courseLabel,
        startDate: form.date,
        notes: form.notes,
        message: body,
      },
      emailPayload: {
        from_name: form.name,
        from_phone: form.phone,
        reply_to: form.email,
        course: courseLabel,
        start_date: form.date,
        notes: form.notes,
        message: body,
      },
      mailto: {
        to: CONTACT_EMAIL,
        subject: `Booking request — ${courseLabel}`,
        body,
      },
    })
    setStatus('success')
  }

  const inputIcon =
    'pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400'

  return (
    <section className="py-16">
      <div className="container-page max-w-3xl">
        <div className="mb-10 text-center">
          <h1 className="section-title">{t('booking.heading')}</h1>
          <p className="section-subtitle">{t('booking.subtitle')}</p>
        </div>

        {status === 'success' ? (
          <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center">
            <CheckCircle2 className="mx-auto h-14 w-14 text-green-500" />
            <h2 className="mt-4 text-xl font-bold text-green-800">{t('booking.success')}</h2>
            <a href={waLink(whatsappText())} target="_blank" rel="noreferrer" className="btn-whatsapp mt-6">
              <MessageCircle className="h-4 w-4" />
              {t('booking.orWhatsApp')}
            </a>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          >
            {status === 'error' && (
              <div className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                <AlertCircle className="h-5 w-5 shrink-0" />
                {t('booking.error')}
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="label-field" htmlFor="name">
                  {t('booking.fullName')} *
                </label>
                <div className="relative">
                  <User className={inputIcon} />
                  <input
                    id="name"
                    required
                    value={form.name}
                    onChange={set('name')}
                    placeholder={t('booking.fullNamePh')}
                    className="input-field !ps-10"
                  />
                </div>
              </div>

              <div>
                <label className="label-field" htmlFor="phone">
                  {t('booking.phone')} *
                </label>
                <div className="relative">
                  <Phone className={inputIcon} />
                  <input
                    id="phone"
                    required
                    dir="ltr"
                    value={form.phone}
                    onChange={set('phone')}
                    placeholder={t('booking.phonePh')}
                    className="input-field !ps-10 text-start"
                  />
                </div>
              </div>

              <div>
                <label className="label-field" htmlFor="email">
                  {t('booking.email')} *
                </label>
                <div className="relative">
                  <Mail className={inputIcon} />
                  <input
                    id="email"
                    type="email"
                    required
                    dir="ltr"
                    value={form.email}
                    onChange={set('email')}
                    placeholder={t('booking.emailPh')}
                    className="input-field !ps-10 text-start"
                  />
                </div>
              </div>

              <div>
                <label className="label-field" htmlFor="course">
                  {t('booking.course')} *
                </label>
                <div className="relative">
                  <GraduationCap className={inputIcon} />
                  <select
                    id="course"
                    required
                    value={form.course}
                    onChange={set('course')}
                    className="input-field !ps-10"
                  >
                    <option value="" disabled>
                      {t('booking.coursePh')}
                    </option>
                    {courses.map((c) => (
                      <option key={c.id} value={c.id}>
                        {courseTitle(c, lang)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="label-field" htmlFor="date">
                  {t('booking.startDate')}
                </label>
                <div className="relative">
                  <CalendarDays className={inputIcon} />
                  <input
                    id="date"
                    type="date"
                    value={form.date}
                    onChange={set('date')}
                    className="input-field !ps-10"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="label-field" htmlFor="notes">
                  {t('booking.notes')}
                </label>
                <div className="relative">
                  <FileText className={`${inputIcon} !top-4`} />
                  <textarea
                    id="notes"
                    rows={4}
                    value={form.notes}
                    onChange={set('notes')}
                    placeholder={t('booking.notesPh')}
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
              {status === 'sending' ? t('booking.sending') : t('booking.submit')}
            </button>

            <div className="mt-5 border-t border-slate-100 pt-5 text-center">
              <p className="text-sm text-slate-500">{t('booking.orWhatsApp')}</p>
              <a
                href={waLink(whatsappText())}
                target="_blank"
                rel="noreferrer"
                className="btn-whatsapp mt-3"
              >
                <MessageCircle className="h-4 w-4" />
                {t('nav.whatsapp')}
              </a>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
