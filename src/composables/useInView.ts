import { type MaybeRefOrGetter, onBeforeUnmount, onMounted, ref, toValue } from 'vue'

export function useInView(
  target: MaybeRefOrGetter<HTMLElement | null | undefined>,
  threshold = 0.25,
) {
  const inView = ref(false)
  let observer: IntersectionObserver | undefined

  onMounted(() => {
    const element = toValue(target)
    if (!element) return
    observer = new IntersectionObserver(
      ([entry]) => {
        inView.value = entry?.isIntersecting ?? false
      },
      { threshold },
    )
    observer.observe(element)
  })

  onBeforeUnmount(() => observer?.disconnect())

  return inView
}
