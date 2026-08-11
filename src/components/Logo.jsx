import { useTranslation } from 'react-i18next'
import { GraduationCap } from 'lucide-react'
import { LOGO_IMAGE } from '../config'

export default function Logo({ text = true, dark = false, size = 'md', textClassName = '' }) {
  const { t } = useTranslation()
  const dims =
    size === 'lg'
      ? 'h-12 w-12'
      : size === 'sm'
        ? 'h-8 w-8'
        : 'h-10 w-10'

  return (
    <div className="flex items-center gap-2.5">
      {LOGO_IMAGE ? (
        <img
          src={LOGO_IMAGE}
          alt="ISFD"
          className={`${dims} shrink-0 rounded-lg object-contain`}
        />
      ) : (
        <span
          className={`relative flex ${dims} shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 via-primary-600 to-primary-800 shadow-lg shadow-primary-700/30 ring-1 ring-white/20`}
          aria-hidden="true"
        >
          <GraduationCap className="h-[55%] w-[55%] text-white" strokeWidth={2} />
          <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-accent-500 ring-2 ring-white/80" />
        </span>
      )}
      {text && (
        <span className={`flex flex-col leading-none ${textClassName}`}>
          <span
            className={`text-lg font-extrabold tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}
          >
            ISFD
          </span>
          <span
            className={`mt-1.5 max-w-[180px] truncate text-[11px] font-semibold ${dark ? 'text-slate-400' : 'text-slate-500'}`}
          >
            {t('tagline')}
          </span>
        </span>
      )}
    </div>
  )
}
