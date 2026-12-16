import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

export function useScrollActivity(linger: number) {
  const visible = ref(false)
  const hold = ref(false)
  let timer: ReturnType<typeof setTimeout> | undefined

  const release = () => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      if (!hold.value) visible.value = false
    }, linger)
  }

  const onScroll = () => {
    visible.value = true
    release()
  }

  watch(hold, (held) => {
    if (held) clearTimeout(timer)
    else release()
  })

  onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
    clearTimeout(timer)
  })

  return { visible, hold }
}
