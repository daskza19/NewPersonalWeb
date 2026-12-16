import { type MaybeRefOrGetter, onBeforeUnmount, onMounted, toValue, watch } from 'vue'

export function useInterval(
  callback: () => void,
  delay: MaybeRefOrGetter<number>,
  enabled: MaybeRefOrGetter<boolean> = true,
) {
  let timer: ReturnType<typeof setInterval> | undefined

  const stop = () => {
    clearInterval(timer)
    timer = undefined
  }

  const restart = () => {
    stop()
    if (toValue(enabled)) timer = setInterval(callback, toValue(delay))
  }

  watch(() => [toValue(enabled), toValue(delay)], restart)
  onMounted(restart)
  onBeforeUnmount(stop)

  return { restart, stop }
}
