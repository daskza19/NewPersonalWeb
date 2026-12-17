import { type MaybeRefOrGetter, onBeforeUnmount, onMounted, ref, toValue } from 'vue'

interface SwipeOptions {
  onSwipe: (direction: 1 | -1) => void
  threshold?: number
  velocity?: number
}

const DEAD_ZONE = 6

export function useSwipe(
  target: MaybeRefOrGetter<HTMLElement | null | undefined>,
  { onSwipe, threshold = 0.18, velocity = 0.45 }: SwipeOptions,
) {
  const offset = ref(0)
  const dragging = ref(false)
  let element: HTMLElement | null | undefined
  let pointerId: number | null = null
  let startX = 0
  let startY = 0
  let lastX = 0
  let lastTime = 0
  let speed = 0

  const reset = () => {
    pointerId = null
    dragging.value = false
    offset.value = 0
  }

  const onDown = (event: PointerEvent) => {
    if (event.button !== 0 || (event.target as Element).closest('button, a')) return
    pointerId = event.pointerId
    startX = lastX = event.clientX
    startY = event.clientY
    lastTime = event.timeStamp
    speed = 0
  }

  const onMove = (event: PointerEvent) => {
    if (event.pointerId !== pointerId || !element) return
    const dx = event.clientX - startX
    if (!dragging.value) {
      if (Math.abs(dx) < DEAD_ZONE || Math.abs(dx) < Math.abs(event.clientY - startY)) return
      dragging.value = true
      element.setPointerCapture(event.pointerId)
    }
    const elapsed = event.timeStamp - lastTime
    if (elapsed > 0) speed = (event.clientX - lastX) / elapsed
    lastX = event.clientX
    lastTime = event.timeStamp
    offset.value = dx
  }

  const onUp = (event: PointerEvent) => {
    if (event.pointerId !== pointerId) return
    const width = element?.clientWidth || 1
    const dx = offset.value
    const wasDragging = dragging.value
    reset()
    if (!wasDragging) return
    if (Math.abs(dx) > width * threshold || Math.abs(speed) > velocity) {
      onSwipe(dx < 0 ? 1 : -1)
    }
  }

  const preventDrag = (event: DragEvent) => event.preventDefault()

  onMounted(() => {
    element = toValue(target)
    element?.addEventListener('pointerdown', onDown)
    element?.addEventListener('pointermove', onMove)
    element?.addEventListener('pointerup', onUp)
    element?.addEventListener('pointercancel', reset)
    element?.addEventListener('dragstart', preventDrag)
  })

  onBeforeUnmount(() => {
    element?.removeEventListener('pointerdown', onDown)
    element?.removeEventListener('pointermove', onMove)
    element?.removeEventListener('pointerup', onUp)
    element?.removeEventListener('pointercancel', reset)
    element?.removeEventListener('dragstart', preventDrag)
  })

  return { offset, dragging }
}
