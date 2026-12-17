import { type MaybeRefOrGetter, onBeforeUnmount, onMounted, toValue } from 'vue'

import { useReducedMotion } from '@/composables/useMediaQuery'

const SETTLE_DELAY = 140

export function useScrollMagnet(
  target: MaybeRefOrGetter<HTMLElement | null | undefined>,
  range = 0.3,
) {
  const reducedMotion = useReducedMotion()
  let lastY = 0
  let direction = 0
  let touching = false
  let timer: ReturnType<typeof setTimeout> | undefined

  const settle = () => {
    const element = toValue(target)
    if (!element || touching) return
    const top = element.getBoundingClientRect().top
    const limit = window.innerHeight * range
    const approaching =
      (direction > 0 && top > 1 && top < limit) || (direction < 0 && top < -1 && top > -limit)
    if (!approaching) return
    window.scrollTo({
      top: window.scrollY + top,
      behavior: reducedMotion.value ? 'auto' : 'smooth',
    })
  }

  const schedule = () => {
    clearTimeout(timer)
    timer = setTimeout(settle, SETTLE_DELAY)
  }

  const onScroll = () => {
    const y = window.scrollY
    if (y !== lastY) direction = Math.sign(y - lastY)
    lastY = y
    schedule()
  }

  const onTouchStart = () => {
    touching = true
  }

  const onTouchEnd = () => {
    touching = false
    schedule()
  }

  onMounted(() => {
    lastY = window.scrollY
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    window.addEventListener('touchcancel', onTouchEnd, { passive: true })
  })

  onBeforeUnmount(() => {
    clearTimeout(timer)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('touchstart', onTouchStart)
    window.removeEventListener('touchend', onTouchEnd)
    window.removeEventListener('touchcancel', onTouchEnd)
  })
}
