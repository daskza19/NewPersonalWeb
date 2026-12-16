import { type MaybeRefOrGetter, ref, toValue } from 'vue'

import { useScrollFrame } from '@/composables/useScrollFrame'
import { clamp } from '@/utils/math'

export function useScrollProgress(target: MaybeRefOrGetter<HTMLElement | null | undefined>) {
  const progress = ref(0)

  useScrollFrame(() => {
    const element = toValue(target)
    if (!element) return
    const rect = element.getBoundingClientRect()
    const distance = rect.height - window.innerHeight
    progress.value = distance > 0 ? clamp(-rect.top / distance) : Number(rect.top <= 0)
  })

  return progress
}
