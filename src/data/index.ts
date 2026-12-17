import projectsManifest from '@/data/projects.json'
import rolesManifest from '@/data/roles.json'
import timelineManifest from '@/data/timeline.json'
import type {
  HeroRole,
  Project,
  TimelineEntry,
  TimelineType,
  TimelineTypeStyle,
  TimelineYear,
} from '@/types/content'

export const projects = projectsManifest as Project[]

export const roles: HeroRole[] = rolesManifest

export const timelineTypes = timelineManifest.types as Record<TimelineType, TimelineTypeStyle>

export const timeline = [...(timelineManifest.years as TimelineYear[])].sort(
  (a, b) => a.year - b.year,
)

export const timelineEntries: TimelineEntry[] = timeline.flatMap((group, yearIndex) =>
  group.experiences.map((experience) => ({
    ...experience,
    year: group.year,
    yearIndex,
    color: timelineTypes[experience.type].color,
  })),
)

export const findProject = (slug: string) => projects.find((project) => project.slug === slug)
