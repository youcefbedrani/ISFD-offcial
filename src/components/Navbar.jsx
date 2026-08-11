import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Menu, X, MessageCircle } from 'lucide-react'
import LanguageSwitcher from './LanguageSwitcher'
import Logo from './Logo'
import { waLink } from '../config'

export default function Navbar() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  const links = [
    { to: '/', label: t('nav.home') },
    { to: '/courses', label: t('nav.courses') },
    { to: '/about', label: t('nav.about') },
    { to: '/#services', label: t('nav.services'), section: true },
    { to: '/contact', label: t('nav.contact') },
  ]

  const linkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition ${
      isActive
        ? 'text-primary-700 bg-primary-50'
        : 'text-slate-600 hover:text-primary-700 hover:bg-slate-50'
    }`

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all ${
        scrolled
          ? 'border-b border-slate-200/60 bg-white/95 shadow-lg shadow-slate-900/5 backdrop-blur'
          : 'border-b border-transparent bg-white/80 backdrop-blur'
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2 transition hover:opacity-80"
          aria-label="ISFD Home"
        >
          <Logo textClassName="hidden sm:flex" />
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) =>
            link.section ? (
              <a
                key={link.to}
                href={link.to}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-primary-700"
              >
                {link.label}
              </a>
            ) : (
              <NavLink key={link.to} to={link.to} className={linkClass}>
                {link.label}
              </NavLink>
            )
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          <a
            href={waLink()}
            target="_blank"
            rel="noreferrer"
            className="btn-whatsapp hidden !px-4 !py-2 text-xs md:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="hidden lg:inline">{t('nav.whatsapp')}</span>
          </a>
          <Link to="/booking" className="btn-primary hidden !px-4 !py-2 text-xs sm:inline-flex">
            {t('nav.bookNow')}
          </Link>
          <button
            className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t('close') : t('menu')}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-slate-100 bg-white px-4 pb-5 pt-3 lg:hidden">
          <div className="mb-3 flex flex-col gap-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-semibold ${
                    isActive ? 'bg-primary-50 text-primary-700' : 'text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <LanguageSwitcher />
            <div className="flex gap-2">
              <a href={waLink()} target="_blank" rel="noreferrer" className="btn-whatsapp !px-3 !py-2 text-xs">
                <MessageCircle className="h-4 w-4" />
                {t('nav.whatsapp')}
              </a>
              <Link to="/booking" className="btn-primary !px-3 !py-2 text-xs">
                {t('nav.bookNow')}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
