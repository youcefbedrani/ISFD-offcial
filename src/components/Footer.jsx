import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  Facebook,
  Instagram,
  MessageCircle,
  MapPin,
  Phone,
  Mail,
  Clock,
} from 'lucide-react'
import Logo from './Logo'
import { waLink, CONTACT_EMAIL, ADDRESS_LINE, SOCIAL, PHONE_TEL, PHONE_DISPLAY } from '../config'
import { BadgeCheck } from 'lucide-react'

export default function Footer() {
  const { t } = useTranslation()

  const quickLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/courses', label: t('nav.courses') },
    { to: '/about', label: t('nav.about') },
    { to: '/contact', label: t('nav.contact') },
    { to: '/booking', label: t('nav.bookNow') },
    { to: '/verifier', label: t('nav.verify') },
  ]

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo dark textClassName="mb-4" />
          <p className="text-sm leading-relaxed text-slate-400">
            {t('footer.description')}
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={SOCIAL.facebook}
              target="_blank"
              rel="noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 text-slate-300 transition hover:bg-primary-600 hover:text-white"
              aria-label="Facebook"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a
              href={SOCIAL.instagram}
              target="_blank"
              rel="noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 text-slate-300 transition hover:bg-pink-600 hover:text-white"
              aria-label="Instagram"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={waLink()}
              target="_blank"
              rel="noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 text-slate-300 transition hover:bg-green-600 hover:text-white"
              aria-label="WhatsApp"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
            {t('footer.quickLinks')}
          </h4>
          <ul className="space-y-2.5 text-sm">
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-slate-400 transition hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
            {t('footer.contact')}
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-400" />
              <span className="text-slate-400">{ADDRESS_LINE}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-primary-400" />
              <a href={`tel:${PHONE_TEL}`} className="text-slate-400 transition hover:text-white" dir="ltr">
                {PHONE_DISPLAY}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-primary-400" />
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-slate-400 transition hover:text-white"
              >
                {CONTACT_EMAIL}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary-400" />
              <span className="text-slate-400">{t('contactInfo.hoursValue')}</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
            {t('nav.bookNow')}
          </h4>
          <p className="text-sm text-slate-400">{t('cta.subtitle')}</p>
          <div className="mt-5 flex flex-col gap-3">
            <Link to="/booking" className="btn-primary w-full text-center">
              {t('nav.bookNow')}
            </Link>
            <a href={waLink()} target="_blank" rel="noreferrer" className="btn-whatsapp w-full text-center">
              <MessageCircle className="h-4 w-4" />
              {t('cta.whatsapp')}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} ISFD — {t('footer.rights')}
          </p>
          <p>Algérie</p>
        </div>
      </div>
    </footer>
  )
}
