import type { HomeSection } from '@/types/content'

export const HOME_SECTIONS: HomeSection[] = [
  { id: 'hero', label: 'nav.hero' },
  { id: 'about', label: 'nav.about' },
  { id: 'timeline', label: 'nav.timeline' },
  { id: 'projects', label: 'nav.projects' },
  { id: 'contact', label: 'nav.contact' },
]

export const TIMINGS = {
  heroRole: 5000,
  projectAutoplay: 30000,
  navLinger: 3000,
  aboutPhoto: 1700,
}

export const PROJECT_TEXT = {
  maxColumns: 3,
}
