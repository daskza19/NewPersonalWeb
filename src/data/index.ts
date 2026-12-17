import projectsManifest from '@/data/projects.json'
import rolesManifest from '@/data/roles.json'
import timelineManifest from '@/data/timeline.json'
import type { HeroRole, Project, TimelineEntry, TimelineYear } from '@/types/content'

export const projects = projectsManifest as Project[]

export const roles: HeroRole[] = rolesManifest

export const timeline: TimelineYear[] = [...timelineManifest].sort((a, b) => a.year - b.year)

export const timelineEntries: TimelineEntry[] = timeline.flatMap((group, yearIndex) =>
  group.experiences.map((experience, position) => ({
    ...experience,
    year: group.year,
    yearIndex,
    position,
    yearTotal: group.experiences.length,
  })),
)

export const findProject = (slug: string) => projects.find((project) => project.slug === slug)
