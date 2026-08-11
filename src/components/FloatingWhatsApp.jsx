import { MessageCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { waLink } from '../config'

export default function FloatingWhatsApp() {
  const { t } = useTranslation()
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-xl shadow-green-500/40 transition-transform hover:scale-110 hover:bg-green-600"
    >
      <MessageCircle className="h-7 w-7" />
      <span className="absolute -top-1 -right-1 flex h-4 w-4">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
        <span className="relative inline-flex h-4 w-4 rounded-full bg-green-600" />
      </span>
      <span className="sr-only">{t('nav.whatsapp')}</span>
    </a>
  )
}
