import { type MaybeRefOrGetter, ref, toValue } from 'vue'

import { useScrollFrame } from '@/composables/useScrollFrame'
import type { HomeSection } from '@/types/content'
import { clamp } from '@/utils/math'

const ANCHOR_TOLERANCE = 4

export function useSectionTracker(sections: MaybeRefOrGetter<HomeSection[]>) {
  const active = ref(0)
  const position = ref(0)

  useScrollFrame(() => {
    const list = toValue(sections)
    let index = 0
    let fraction = 0

    list.forEach((section, current) => {
      const rect = document.getElementById(section.id)?.getBoundingClientRect()
      if (!rect || rect.top > ANCHOR_TOLERANCE) return
      index = current
      fraction = clamp(-rect.top / rect.height)
    })

    active.value = index
    position.value = Math.min(index + fraction, list.length - 1)
  })

  return { active, position }
}
