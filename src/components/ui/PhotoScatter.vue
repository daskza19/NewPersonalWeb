<script setup lang="ts">
import { onMounted, ref } from 'vue'

import { useInterval } from '@/composables/useInterval'
import { random, shuffle } from '@/utils/math'
import { loadImageRatio } from '@/utils/preload'

interface Shot {
  id: number
  src: string
  ratio: number
  x: number
  y: number
  width: number
  rotate: number
}

const props = defineProps<{ photos: string[]; alt: string; interval: number }>()

const VISIBLE = 3
const FRAME_RATIO = 1.15
const SIZE = 54
const SIZE_JITTER = 5
const MAX_WIDTH = 72
const TILT = 5

const shots = ref<Shot[]>([])
const ratios = new Map<string, number>()
let queue: string[] = []
let nextId = 0

const pickPhoto = () => {
  const visible = new Set(shots.value.map((shot) => shot.src))
  const available = (src: string) => !visible.has(src)
  if (!queue.some(available)) queue = shuffle([...ratios.keys()])
  return queue.splice(Math.max(queue.findIndex(available), 0), 1)[0]
}

const spawn = () => {
  const src = pickPhoto()
  const ratio = src && ratios.get(src)
  if (!src || !ratio) return
  const size = random(SIZE - SIZE_JITTER, SIZE + SIZE_JITTER)
  const width = Math.min(size * Math.sqrt(ratio), MAX_WIDTH)
  const height = width / ratio / FRAME_RATIO
  const shot: Shot = {
    id: nextId++,
    src,
    ratio,
    width,
    x: random(0, 100 - width),
    y: random(0, Math.max(0, 100 - height)),
    rotate: random(-TILT, TILT),
  }
  shots.value = [...shots.value.slice(-(VISIBLE - 1)), shot]
}

onMounted(async () => {
  const results = await Promise.allSettled(props.photos.map(loadImageRatio))
  results.forEach((result, index) => {
    const src = props.photos[index]
    if (src && result.status === 'fulfilled') ratios.set(src, result.value)
  })
  spawn()
})
useInterval(spawn, () => props.interval)
</script>

<template>
  <div class="scatter" :style="{ '--frame-ratio': FRAME_RATIO }">
    <TransitionGroup name="shot">
      <div
        v-for="shot in shots"
        :key="shot.id"
        class="scatter__shot"
        :style="{
          '--shot-width': `${shot.width}%`,
          left: `${shot.x}%`,
          top: `${shot.y}%`,
          rotate: `${shot.rotate}deg`,
        }"
      >
        <img
          :src="shot.src"
          :alt="alt"
          class="scatter__photo"
          :style="{ aspectRatio: shot.ratio }"
          draggable="false"
        />
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped lang="scss">
.scatter {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / var(--frame-ratio);
}

.scatter__shot {
  position: absolute;
  width: var(--shot-width);
  padding: calc(var(--shot-width) * var(--photo-border));
  background: var(--color-paper);
  box-shadow: var(--shadow-photo);
}

.scatter__photo {
  display: block;
  width: 100%;
  height: auto;
  object-fit: cover;
  outline: 1px solid var(--photo-edge);
  outline-offset: -1px;
}

.shot-enter-active,
.shot-leave-active {
  transition:
    opacity var(--duration-slower) var(--ease-out),
    filter var(--duration-slower) var(--ease-out),
    transform var(--duration-slower) var(--ease-out);
}

.shot-enter-from {
  opacity: 0;
  filter: blur(var(--blur-md));
  transform: scale(0.9) translateY(6%);
}

.shot-leave-to {
  opacity: 0;
  filter: blur(var(--blur-lg));
  transform: scale(1.06);
}
</style>
