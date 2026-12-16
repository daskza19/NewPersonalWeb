<script setup lang="ts">
import { computed, useTemplateRef } from 'vue'

import { useReducedMotion } from '@/composables/useMediaQuery'
import { usePixelTrail } from '@/composables/usePixelTrail'

const canvas = useTemplateRef<HTMLCanvasElement>('canvas')
const reducedMotion = useReducedMotion()

usePixelTrail(
  canvas,
  computed(() => !reducedMotion.value),
)
</script>

<template>
  <canvas ref="canvas" class="pixel-background" aria-hidden="true" />
</template>

<style scoped lang="scss">
.pixel-background {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100lvh;
  z-index: var(--z-background);
  pointer-events: none;
}
</style>
