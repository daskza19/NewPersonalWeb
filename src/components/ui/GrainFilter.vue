<script setup lang="ts">
defineProps<{ id: string }>()

const GRAIN = 0.22
const GRAIN_FREQUENCY = 0.85

const speckle = (sign: 1 | -1, tone: 0 | 1) =>
  `0 0 0 0 ${tone}  0 0 0 0 ${tone}  0 0 0 0 ${tone}  ${sign * 2 * GRAIN} 0 0 0 ${-sign * GRAIN}`
</script>

<template>
  <svg class="grain" width="0" height="0" aria-hidden="true">
    <filter :id="id" color-interpolation-filters="sRGB">
      <feTurbulence
        type="fractalNoise"
        :baseFrequency="GRAIN_FREQUENCY"
        numOctaves="2"
        stitchTiles="stitch"
        result="noise"
      />
      <feColorMatrix in="noise" type="matrix" :values="speckle(1, 1)" result="light" />
      <feColorMatrix in="noise" type="matrix" :values="speckle(-1, 0)" result="dark" />
      <feComposite in="light" in2="SourceGraphic" operator="in" result="light-in" />
      <feComposite in="dark" in2="SourceGraphic" operator="in" result="dark-in" />
      <feMerge>
        <feMergeNode in="SourceGraphic" />
        <feMergeNode in="light-in" />
        <feMergeNode in="dark-in" />
      </feMerge>
    </filter>
  </svg>
</template>

<style scoped lang="scss">
.grain {
  position: absolute;
}
</style>
