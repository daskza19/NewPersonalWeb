<script setup lang="ts">
withDefaults(defineProps<{ direction?: 'left' | 'right' | 'down' }>(), { direction: 'right' })
</script>

<template>
  <svg class="arrow" :class="`arrow--${direction}`" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
</template>

<style scoped lang="scss">
.arrow {
  width: 1em;
  height: 1em;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  flex-shrink: 0;
}

.arrow--left {
  transform: rotate(180deg);
}

.arrow--down {
  transform: rotate(90deg);
}
</style>
