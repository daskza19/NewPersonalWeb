<script setup lang="ts">
import { onMounted, ref } from 'vue'

import { useInterval } from '@/composables/useInterval'

interface Shot {
  id: number
  src: string
  x: number
  y: number
  width: number
  rotate: number
}

const props = defineProps<{ photos: string[]; alt: string; interval: number }>()

const VISIBLE = 3
const FRAME_RATIO = 1.15
const PHOTO_RATIO = 1.5

const shots = ref<Shot[]>([])
let nextId = 0

const spawn = () => {
  const src = props.photos[nextId % props.photos.length]
  if (!src) return
  const width = 40 + Math.random() * 16
  const height = (width * PHOTO_RATIO) / FRAME_RATIO
  const shot: Shot = {
    id: nextId++,
    src,
    width,
    x: Math.random() * (100 - width),
    y: Math.random() * (100 - height),
    rotate: (Math.random() - 0.5) * 10,
  }
  shots.value = [...shots.value.slice(-(VISIBLE - 1)), shot]
}

onMounted(spawn)
useInterval(spawn, () => props.interval)
</script>

<template>
  <div class="scatter" :style="{ '--frame-ratio': FRAME_RATIO }">
    <TransitionGroup name="shot">
      <img
        v-for="shot in shots"
        :key="shot.id"
        :src="shot.src"
        :alt="alt"
        class="scatter__shot"
        :style="{
          left: `${shot.x}%`,
          top: `${shot.y}%`,
          width: `${shot.width}%`,
          rotate: `${shot.rotate}deg`,
        }"
        loading="lazy"
        draggable="false"
      />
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
  aspect-ratio: 2 / 3;
  object-fit: cover;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-float);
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
