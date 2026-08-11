import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Search, LayoutGrid, List, SlidersHorizontal } from 'lucide-react'
import CourseCard from '../components/CourseCard'
import { CATEGORY_ICONS } from '../components/categoryMeta'
import { courses, CATEGORY_KEYS } from '../data/courses'

export default function Courses() {
  const { t } = useTranslation()
  const [category, setCategory] = useState('all')
  const [level, setLevel] = useState('all')
  const [query, setQuery] = useState('')
  const [view, setView] = useState('grid')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return courses.filter((course) => {
      if (category !== 'all' && course.category !== category) return false
      if (level !== 'all' && course.level !== level) return false
      if (q) {
        const searchable = `${course.title.ar} ${course.title.fr} ${course.title.en}`.toLowerCase()
        if (!searchable.includes(q)) return false
      }
      return true
    })
  }, [category, level, query])

  return (
    <section className="py-16">
      <div className="container-page">
        <div className="mb-10 text-center">
          <h1 className="section-title">{t('coursesPage.heading')}</h1>
          <p className="section-subtitle mx-auto max-w-2xl">{t('coursesPage.subtitle')}</p>
        </div>

        {/* Filters */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('coursesPage.searchPlaceholder')}
                className="input-field !ps-10"
              />
            </div>
            <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-slate-400" />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="input-field !w-auto !py-2.5"
                >
                  <option value="all">{t('coursesPage.allCategories')}</option>
                  {CATEGORY_KEYS.map((key) => (
                    <option key={key} value={key}>
                      {t(`categories.${key}`)}
                    </option>
                  ))}
                </select>
              </div>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="input-field !w-auto !py-2.5"
              >
                <option value="all">{t('coursesPage.allLevels')}</option>
                {Object.keys(t('levels', { returnObjects: true })).map((key) => (
                  <option key={key} value={key}>
                    {t(`levels.${key}`)}
                  </option>
                ))}
              </select>
              <div className="flex rounded-xl border border-slate-300 p-1">
                <button
                  onClick={() => setView('grid')}
                  className={`rounded-lg p-2 transition ${
                    view === 'grid' ? 'bg-primary-600 text-white' : 'text-slate-500 hover:bg-slate-100'
                  }`}
                  aria-label={t('coursesPage.gridView')}
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setView('list')}
                  className={`rounded-lg p-2 transition ${
                    view === 'list' ? 'bg-primary-600 text-white' : 'text-slate-500 hover:bg-slate-100'
                  }`}
                  aria-label={t('coursesPage.listView')}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Category pills */}
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              onClick={() => setCategory('all')}
              className={`badge transition ${
                category === 'all'
                  ? 'bg-primary-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-primary-100 hover:text-primary-700'
              }`}
            >
              {t('coursesPage.allCategories')}
            </button>
            {CATEGORY_KEYS.map((key) => {
              const Icon = CATEGORY_ICONS[key]
              const active = category === key
              return (
                <button
                  key={key}
                  onClick={() => setCategory(key)}
                  className={`badge gap-1.5 transition ${
                    active
                      ? 'bg-primary-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-primary-100 hover:text-primary-700'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {t(`categories.${key}`)}
                </button>
              )
            })}
          </div>
        </div>

        <p className="mt-6 text-sm font-semibold text-slate-500">
          {filtered.length} {t('coursesPage.results')}
        </p>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-16 text-center">
            <p className="text-lg font-semibold text-slate-600">{t('coursesPage.noResults')}</p>
          </div>
        ) : view === 'grid' ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="mt-6 flex flex-col gap-4">
            {filtered.map((course) => (
              <CourseCard key={course.id} course={course} variant="list" />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
