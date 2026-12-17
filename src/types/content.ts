export type TimelineType = 'studies' | 'work' | 'personal'

export interface TimelineTypeStyle {
  color: string
}

export interface TimelineExperience {
  title: string
  description: string
  type: TimelineType
  photo: string
}

export interface TimelineYear {
  year: number
  experiences: TimelineExperience[]
}

export interface TimelineEntry extends TimelineExperience {
  year: number
  yearIndex: number
  color: string
}

export type ProjectCta = 'page' | 'video'

export interface Project {
  slug: string
  year: number
  title: string
  category: string
  headline: string
  text: string
  role: string
  team: string
  video: string
  poster: string
  logo: string
  color: string
  cta: ProjectCta
  youtube?: string
}

export interface HeroRole {
  key: string
  icon: string
  color: string
}

export interface HomeSection {
  id: string
  label: string
}
