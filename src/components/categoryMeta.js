import {
  Code2,
  Network,
  BrainCircuit,
  Megaphone,
  Palette,
  Briefcase,
  Cloud,
  GraduationCap,
  Clock,
  BadgeCheck,
} from 'lucide-react'

export const CATEGORY_ICONS = {
  software: Code2,
  networking: Network,
  data: BrainCircuit,
  marketing: Megaphone,
  design: Palette,
  erp: Briefcase,
  cloud: Cloud,
  other: GraduationCap,
}

// Real photos from /public mapped to course categories by topic.
// Swap the file names here to change a category image. `null` = icon-only card.
export const CATEGORY_IMAGES = {
  software: '/it.jpeg',
  networking: '/hack.jpeg',
  data: '/kids.jpg',
  marketing: '/pro.jpeg',
  design: null,
  erp: '/finace.jpeg',
  cloud: null,
  other: '/reparation.jpeg',
}

export const LEVEL_STYLES = {
  beginner: 'bg-green-100 text-green-700',
  intermediate: 'bg-amber-100 text-amber-700',
  advanced: 'bg-red-100 text-red-700',
}
