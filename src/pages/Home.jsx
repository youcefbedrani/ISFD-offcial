import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  GraduationCap,
  Users,
  Award,
  CalendarDays,
  MonitorPlay,
  MapPin,
  Wrench,
  Building2,
  UserCheck,
  Compass,
  ArrowRight,
  ArrowLeft,
  MessageCircle,
  Phone,
  Mail,
  Handshake,
  MousePointerClick,
  CalendarCheck,
  ClipboardCheck,
  Sparkles,
  Star,
  Quote,
  BookOpen,
  LayoutGrid,
  ChevronDown,
  CheckCircle2,
  BadgeCheck,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import CourseCard from '../components/CourseCard'
import { waLink, CONTACT_EMAIL, ADDRESS_LINE, MAP_EMBED_URL, PHONE_TEL, PHONE_DISPLAY } from '../config'
import { courses } from '../data/courses'

export default function Home() {
  const { t, i18n } = useTranslation()
  const isRtl = i18n.language === 'ar'
  const Arrow = isRtl ? ArrowLeft : ArrowRight

  const whyIcons = [Wrench, Users, Award, CalendarDays, MonitorPlay, MapPin]
  const serviceIcons = [GraduationCap, Building2, UserCheck, Compass]
  const howIcons = [MousePointerClick, CalendarCheck, ClipboardCheck, Handshake]
  const avatarColors = ['bg-primary-600', 'bg-accent-500', 'bg-teal-500']

  const featured = courses.slice(0, 6)
  const whyItems = t('why.items', { returnObjects: true })
  const serviceItems = t('services.items', { returnObjects: true })
  const howItems = t('how.items', { returnObjects: true })
  const testimonialItems = t('testimonials.items', { returnObjects: true })

  const heroStats = [
    { icon: BookOpen, label: t('hero.statsCourses') },
    { icon: LayoutGrid, label: t('hero.statsFields') },
    { icon: CalendarDays, label: t('course.days') },
    { icon: Award, label: t('hero.statsCert') },
  ]

  const contactRows = [
    { icon: MapPin, label: t('contactInfo.address'), value: ADDRESS_LINE, href: null },
    { icon: Phone, label: t('contactInfo.phone'), value: PHONE_DISPLAY, href: `tel:${PHONE_TEL}`, ltr: true },
    { icon: Mail, label: t('contactInfo.email'), value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
    { icon: CalendarDays, label: t('contactInfo.hours'), value: t('contactInfo.hoursValue'), href: null },
  ]

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-primary-950 text-white">
        <div className="absolute inset-0">
          <img
            src="/holding-notebooks-group-people-business-conference-modern-classroom-daytime.jpg"
            alt=""
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-950 via-primary-900/55 to-primary-950" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-950 via-primary-950/25 to-primary-950/80" />
          <div className="absolute inset-0 opacity-[0.06] [background-image:radial-gradient(circle,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:26px_26px]" />
        </div>
        <div className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-accent-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-primary-400/20 blur-3xl" />

        <div className="container-page relative py-20 lg:py-24">
          <div className="grid items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="max-w-3xl">
              <span className="badge glass animate-fade-up">
                <Sparkles className="h-3.5 w-3.5 text-accent-400" />
                {t('hero.badge')}
              </span>

              <h1 className="text-shadow-hero animate-fade-up-1 mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                {t('hero.title')}
              </h1>

              <p className="text-shadow-hero animate-fade-up-2 mt-6 max-w-2xl text-lg leading-relaxed text-primary-100">
                {t('hero.subtitle')}
              </p>

              <div className="animate-fade-up-2 mt-9 flex flex-wrap gap-4">
                <Link to="/courses" className="btn-accent !px-7 !py-3.5">
                  {t('hero.ctaCourses')}
                  <Arrow className="h-4 w-4 rtl:rotate-180" />
                </Link>
                <Link
                  to="/booking"
                  className="btn !border !border-white/30 !bg-white/10 !px-7 !py-3.5 !text-white backdrop-blur hover:!bg-white hover:!text-primary-800"
                >
                  <CalendarCheck className="h-4 w-4" />
                  {t('hero.ctaBook')}
                </Link>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="btn !border !border-green-400/40 !bg-green-500/15 !px-7 !py-3.5 !text-green-300 backdrop-blur hover:!bg-green-500 hover:!text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>

              <div className="animate-fade-up-3 mt-12 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/15 sm:grid-cols-4">
                {heroStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex flex-col items-center gap-2 bg-primary-950/60 px-4 py-5 text-center backdrop-blur transition hover:bg-primary-900/60"
                  >
                    <stat.icon className="h-5 w-5 text-accent-400" />
                    <p className="text-sm font-bold text-white">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mx-auto hidden h-[400px] w-[400px] lg:block">
              <div className="absolute inset-0 rounded-full border border-white/10" />
              <div className="absolute inset-12 rounded-full border border-white/10" />
              <div className="absolute inset-24 rounded-full border border-white/10" />
              <div className="absolute left-1/2 top-1/2 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-primary-400 to-accent-500 shadow-2xl shadow-accent-500/40">
                <GraduationCap className="h-14 w-14 text-white" />
              </div>
              <div className="animate-float-slow absolute left-0 top-10 flex items-center gap-2.5 rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/20 backdrop-blur">
                <BadgeCheck className="h-5 w-5 text-green-400" />
                <span className="text-sm font-bold text-white">{t('course.certificate')}</span>
              </div>
              <div
                className="animate-float-slow absolute bottom-16 right-0 flex items-center gap-2.5 rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/20 backdrop-blur"
                style={{ animationDelay: '1.2s' }}
              >
                <BookOpen className="h-5 w-5 text-accent-400" />
                <span className="text-sm font-bold text-white">{t('hero.statsCourses')}</span>
              </div>
              <div
                className="animate-float-slow absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2.5 rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/20 backdrop-blur"
                style={{ animationDelay: '2s' }}
              >
                <LayoutGrid className="h-5 w-5 text-sky-300" />
                <span className="text-sm font-bold text-white">{t('hero.statsFields')}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-5 left-1/2 hidden -translate-x-1/2 animate-bounce text-white/50 md:block">
          <ChevronDown className="h-6 w-6" />
        </div>
      </section>

      {/* ============ ABOUT ============ */}
      <section id="about" className="py-20 lg:py-24">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading align="start" title={t('about.heading')} subtitle={t('about.subtitle')} />
            <p className="leading-relaxed text-slate-600">{t('about.text1')}</p>
            <p className="mt-4 leading-relaxed text-slate-600">{t('about.text2')}</p>

            <ul className="mt-6 space-y-3">
              {[0, 1, 2].map((i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-green-500" />
                  <span className="font-semibold">{whyItems[i]?.title}</span>
                </li>
              ))}
            </ul>

            <Link to="/about" className="btn-primary mt-8">
              {t('popular.learnMore')}
              <Arrow className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-primary-600/15 to-accent-500/15 blur-2xl" />
            <img
              src="/network.jpeg"
              alt="ISFD training"
              loading="lazy"
              className="relative aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl ring-1 ring-slate-200"
            />
            <div className="animate-float-slow absolute -bottom-6 start-6 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl ring-1 ring-slate-100">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-500 text-white">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xl font-extrabold leading-none text-slate-900">5</p>
                <p className="mt-1 text-xs font-semibold text-slate-500">{t('course.days')}</p>
              </div>
            </div>
            <div className="animate-float-slow absolute -top-5 end-6 flex items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-xl ring-1 ring-slate-100" style={{ animationDelay: '1.2s' }}>
              <GraduationCap className="h-5 w-5 text-primary-600" />
              <span className="text-xs font-bold text-slate-800">{t('course.certificate')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============ WHY CHOOSE US ============ */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container-page">
          <SectionHeading title={t('why.heading')} subtitle={t('why.subtitle')} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyItems.map((item, i) => {
              const Icon = whyIcons[i % whyIcons.length]
              return (
                <div
                  key={item.title}
                  className="card-hover group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-6"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary-600 to-accent-500 opacity-0 transition group-hover:opacity-100" />
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-primary-800 text-white shadow-lg shadow-primary-600/25 transition group-hover:scale-110 group-hover:from-accent-500 group-hover:to-accent-600">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section id="services" className="bg-slate-50 py-20 lg:py-24">
        <div className="container-page">
          <SectionHeading title={t('services.heading')} subtitle={t('services.subtitle')} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {serviceItems.map((item, i) => {
              const Icon = serviceIcons[i % serviceIcons.length]
              return (
                <div
                  key={item.title}
                  className="card-hover group flex flex-col rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-100 text-accent-600 transition group-hover:bg-accent-500 group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">{item.desc}</p>
                  <Link
                    to="/courses"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary-600 transition group-hover:gap-2.5 hover:text-primary-800"
                  >
                    {t('popular.learnMore')}
                    <Arrow className="h-4 w-4 rtl:rotate-180" />
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ============ POPULAR COURSES ============ */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container-page">
          <SectionHeading title={t('popular.heading')} subtitle={t('popular.subtitle')} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/courses" className="btn-primary">
              {t('popular.viewAll')}
              <Arrow className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary-900 to-primary-950 py-20 text-white lg:py-24">
        <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-accent-500/10 blur-3xl" />
        <div className="container-page relative">
          <SectionHeading title={t('how.heading')} subtitle={t('how.subtitle')} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {howItems.map((item, i) => {
              const Icon = howIcons[i % howIcons.length]
              return (
                <div
                  key={item.title}
                  className="card-hover relative rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur"
                >
                  <span className="absolute -top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-accent-400 to-accent-600 text-sm font-extrabold text-white shadow-lg shadow-accent-500/40">
                    {i + 1}
                  </span>
                  <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-accent-400">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-primary-100">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="bg-slate-50 py-20 lg:py-24">
        <div className="container-page">
          <SectionHeading title={t('testimonials.heading')} subtitle={t('testimonials.subtitle')} />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonialItems.map((item, i) => (
              <div
                key={item.name}
                className="card-hover relative flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="badge absolute -top-3 end-6 bg-amber-100 text-amber-700">
                  {t('testimonials.sampleNote')}
                </span>
                <Quote className="h-8 w-8 text-primary-200" />
                <div className="mt-3 flex gap-1 text-amber-400">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">“{item.text}”</p>
                <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${avatarColors[i % avatarColors.length]} text-sm font-extrabold text-white`}
                  >
                    {item.name.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA + CONTACT ============ */}
      <section id="contact" className="bg-white py-20 lg:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading align="start" title={t('cta.heading')} subtitle={t('cta.subtitle')} />
            <div className="space-y-3">
              {contactRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:border-primary-200 hover:bg-white"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-600 text-white shadow-lg shadow-primary-600/20">
                    <row.icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-wide text-slate-400">
                      {row.label}
                    </span>
                    {row.href ? (
                      <a
                        href={row.href}
                        dir={row.ltr ? 'ltr' : undefined}
                        className="block truncate font-semibold text-slate-800 hover:text-primary-600"
                      >
                        {row.value}
                      </a>
                    ) : (
                      <span className="block font-semibold text-slate-800">{row.value}</span>
                    )}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/booking" className="btn-primary">
                <CalendarCheck className="h-4 w-4" />
                {t('cta.bookNow')}
              </Link>
              <a href={waLink(t('booking.whatsappMsg'))} target="_blank" rel="noreferrer" className="btn-whatsapp">
                <MessageCircle className="h-4 w-4" />
                {t('cta.whatsapp')}
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-primary-600/10 to-accent-500/10 blur-xl" />
            <div className="relative h-full min-h-[360px] overflow-hidden rounded-3xl border border-slate-200 shadow-xl">
              <iframe
                title={t('contactInfo.mapTitle')}
                src={MAP_EMBED_URL}
                className="h-full min-h-[360px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
