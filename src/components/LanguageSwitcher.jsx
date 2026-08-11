import { Globe } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { LANGUAGES } from '../i18n'

export default function LanguageSwitcher({ compact = false }) {
  const { i18n } = useTranslation()
  const current = i18n.language

  return (
    <div className="relative flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1">
      <Globe className="hidden h-4 w-4 text-slate-400 sm:block" />
      {LANGUAGES.map((lang) => {
        const active = current === lang.code
        return (
          <button
            key={lang.code}
            onClick={() => i18n.changeLanguage(lang.code)}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
              active
                ? 'bg-primary-600 text-white shadow'
                : 'text-slate-600 hover:bg-slate-100'
            } ${compact ? 'px-2' : ''}`}
            aria-label={lang.label}
          >
            {lang.code.toUpperCase()}
          </button>
        )
      })}
    </div>
  )
}
