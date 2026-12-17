<script setup lang="ts">
import { onMounted, useTemplateRef, watch } from 'vue'

import { useReducedMotion } from '@/composables/useMediaQuery'

const props = defineProps<{ src: string; poster?: string; paused?: boolean }>()

const video = useTemplateRef<HTMLVideoElement>('video')
const reducedMotion = useReducedMotion()

const sync = () => {
  const element = video.value
  if (!element) return
  element.muted = true
  if (reducedMotion.value || props.paused) element.pause()
  else element.play().catch(() => undefined)
}

onMounted(sync)
watch([reducedMotion, () => props.paused], sync)
</script>

<template>
  <video
    ref="video"
    class="media-video"
    :src="src"
    :poster="poster"
    muted
    loop
    playsinline
    preload="metadata"
    aria-hidden="true"
  />
</template>

<style scoped lang="scss">
.media-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  background: var(--color-faint);
}
</style>
