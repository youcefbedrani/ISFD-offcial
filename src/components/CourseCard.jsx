import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { courseTitle, levelLabel, formatPrice } from '../data/courses'
import { CATEGORY_ICONS, CATEGORY_IMAGES, LEVEL_STYLES } from './categoryMeta'

export default function CourseCard({ course, variant = 'grid' }) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const Icon = CATEGORY_ICONS[course.category]

  const grid = variant === 'grid'
  const img = CATEGORY_IMAGES[course.category]

  if (!grid) {
    return (
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md sm:flex-row sm:items-center">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
          <Icon className="h-6 w-6" />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-slate-900">{courseTitle(course, lang)}</h3>
          <p className="mt-1 text-sm text-slate-500">
            {t(`categories.${course.category}`)} · {levelLabel(course.level, lang)}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm font-bold text-primary-700">{formatPrice(course.price)}</span>
          <Link
            to={`/booking?course=${course.id}`}
            className="btn-primary !px-4 !py-2 text-xs"
          >
            {t('course.bookThis')}
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-36 overflow-hidden">
        {img ? (
          <>
            <img
              src={img}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-950/80 via-primary-900/20 to-transparent" />
          </>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-primary-600 to-primary-900" />
        )}
        <div className="absolute inset-x-3 top-3 flex items-center justify-between">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/30 backdrop-blur">
            <Icon className="h-5 w-5" />
          </span>
          <span className={`badge shadow ${LEVEL_STYLES[course.level]}`}>
            {levelLabel(course.level, lang)}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <span className="text-xs font-bold uppercase tracking-wide text-primary-600">
          {t(`categories.${course.category}`)}
        </span>
        <h3 className="mt-1.5 line-clamp-2 text-lg font-bold text-slate-900">
          {courseTitle(course, lang)}
        </h3>

        <p className="mt-3 flex-1 text-sm text-slate-500">
          {t('course.days')} · {t('course.hours')}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <span className="text-lg font-extrabold text-primary-700">{formatPrice(course.price)}</span>
          <Link
            to={`/booking?course=${course.id}`}
            className="btn-primary !px-4 !py-2 text-xs"
          >
            {t('coursesPage.bookThis')}
          </Link>
        </div>
      </div>
    </div>
  )
}
