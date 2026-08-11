import { useTranslation } from 'react-i18next'
import {
  Target,
  Eye,
  Users,
  Wrench,
  UserRound,
  Building2,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const GALLERY = [
  '/holding-notebooks-group-people-business-conference-modern-classroom-daytime.jpg',
  '/kids.jpg',
  '/it.jpeg',
  '/hack.jpeg',
  '/network.jpeg',
  '/finace.jpeg',
  '/pro.jpeg',
  '/reparation.jpeg',
]

export default function About() {
  const { t } = useTranslation()
  const facilityItems = t('aboutPage.facilities', { returnObjects: true })

  return (
    <section className="py-16">
      <div className="container-page">
        <div className="mb-12 text-center">
          <h1 className="section-title">{t('aboutPage.heading')}</h1>
          <p className="section-subtitle">{t('aboutPage.subtitle')}</p>
        </div>

        {/* Mission & Vision */}
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-600 text-white">
              <Target className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-slate-900">{t('aboutPage.missionTitle')}</h2>
            <p className="mt-3 leading-relaxed text-slate-600">{t('aboutPage.mission')}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-500 text-white">
              <Eye className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-slate-900">{t('aboutPage.visionTitle')}</h2>
            <p className="mt-3 leading-relaxed text-slate-600">{t('aboutPage.vision')}</p>
          </div>
        </div>

        {/* Facilities */}
        <div className="mt-16">
          <SectionHeading title={t('aboutPage.facilitiesTitle')} subtitle={t('aboutPage.facilitiesSubtitle')} />
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              { icon: Building2, t: facilityItems[0] },
              { icon: Users, t: facilityItems[1] },
              { icon: Wrench, t: facilityItems[2] },
            ].map(({ icon: Icon, t: item }) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center shadow-sm"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary-600 text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Instructor */}
        <div className="mt-16 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="grid items-center md:grid-cols-[auto_1fr]">
            <div className="flex h-64 w-full items-center justify-center bg-gradient-to-br from-primary-700 to-primary-900 text-white md:h-full md:w-64">
              <UserRound className="h-24 w-24 opacity-40" />
            </div>
            <div className="p-8">
              <h2 className="text-xl font-bold text-slate-900">{t('aboutPage.instructorTitle')}</h2>
              <p className="mt-1 text-sm font-semibold text-primary-600">
                {t('aboutPage.instructorName')}
              </p>
              <p className="mt-4 leading-relaxed text-slate-600">{t('aboutPage.instructorBio')}</p>
            </div>
          </div>
        </div>

        {/* Gallery */}
        <div className="mt-16">
          <SectionHeading title={t('aboutPage.galleryTitle')} subtitle={t('aboutPage.gallerySubtitle')} />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {GALLERY.map((src, i) => (
              <div
                key={i}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-sm"
              >
                <img
                  src={src}
                  alt={t('aboutPage.galleryPlaceholder')}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-950/50 to-transparent opacity-0 transition group-hover:opacity-100" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
