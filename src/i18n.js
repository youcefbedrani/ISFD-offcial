import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

import en from './locales/en.json'
import fr from './locales/fr.json'
import ar from './locales/ar.json'

export const LANGUAGES = [
  { code: 'ar', label: 'العربية', dir: 'rtl' },
  { code: 'fr', label: 'Français', dir: 'ltr' },
  { code: 'en', label: 'English', dir: 'ltr' },
]

const getDefaultDir = () => {
  const saved = localStorage.getItem('i18nextLng')
  return saved === 'ar' ? 'rtl' : 'ltr'
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      fr: { translation: fr },
      ar: { translation: ar },
    },
    fallbackLng: 'ar',
    supportedLngs: ['en', 'fr', 'ar'],
    lng: localStorage.getItem('i18nextLng') || 'ar',
    detection: {
      order: ['localStorage'],
      caches: ['localStorage'],
    },
    interpolation: { escapeValue: false },
    returnObjects: true,
  })

export const applyLanguageDirection = (lang) => {
  const dir = lang === 'ar' ? 'rtl' : 'ltr'
  document.documentElement.setAttribute('lang', lang)
  document.documentElement.setAttribute('dir', dir)
}

// Apply on load
applyLanguageDirection(i18n.language || 'ar')
document.documentElement.style.fontFamily =
  i18n.language === 'ar'
    ? "'Cairo', 'Tajawal', sans-serif"
    : "'Inter', 'Poppins', sans-serif"

i18n.on('languageChanged', (lng) => {
  applyLanguageDirection(lng)
  document.documentElement.style.fontFamily =
    lng === 'ar' ? "'Cairo', 'Tajawal', sans-serif" : "'Inter', 'Poppins', sans-serif"
})

export default i18n
