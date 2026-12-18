<script setup lang="ts">
import { useId } from 'vue'

import GrainFilter from '@/components/ui/GrainFilter.vue'

defineProps<{ text: string }>()

const LAYERS = ['sharp', 'mid', 'strong'] as const

const grainId = `grain-${useId()}`
</script>

<template>
  <span class="orb-text" :style="{ '--grain': `url(#${grainId})` }">
    <span class="visually-hidden">{{ text }}</span>
    <GrainFilter :id="grainId" />
    <span
      v-for="layer in LAYERS"
      :key="layer"
      class="orb-text__layer"
      :class="`is-${layer}`"
      aria-hidden="true"
    >
      <span class="orb-text__text">{{ text }}</span>
    </span>
  </span>
</template>

<style scoped lang="scss">
@use '@/styles/orb' as *;

$perimeter: (
  6% 22%,
  30% 14%,
  50% 14%,
  70% 14%,
  94% 22%,
  96% 50%,
  94% 78%,
  70% 86%,
  50% 86%,
  30% 86%,
  6% 78%,
  4% 50%
);

@property --text-orb-x {
  syntax: '<percentage>';
  inherits: true;
  initial-value: 6%;
}

@property --text-orb-y {
  syntax: '<percentage>';
  inherits: true;
  initial-value: 22%;
}

@include orbit(text-orb, --text-orb-x, --text-orb-y, $perimeter);

.orb-text {
  --bleed: 0.2em;
  --edge: var(--text-orb-size);
  --mid: calc(var(--edge) * 0.6);
  --core: calc(var(--edge) * 0.25);
  --outer: #{orb(var(--text-orb-x), var(--text-orb-y), var(--mid), var(--edge))};
  --inner: #{orb(var(--text-orb-x), var(--text-orb-y), var(--core), var(--mid))};

  position: relative;
  display: inline-grid;
  isolation: isolate;
  animation: text-orb var(--text-orb-duration) linear infinite;
}

.orb-text__layer {
  grid-area: 1 / 1;
  margin: calc(var(--bleed) * -1);
}

.orb-text__text {
  --aberration: drop-shadow(calc(var(--shift, 0) * -1) 0 var(--hero-aberration-pink))
    drop-shadow(var(--shift, 0) 0 var(--hero-aberration-green));

  display: block;
  padding: var(--bleed);
  white-space: nowrap;
}

.is-sharp {
  mask-image: linear-gradient(#000, #000), var(--outer);
  mask-composite: subtract;
}

.is-mid {
  mix-blend-mode: plus-lighter;
  mask-image: var(--outer);

  .orb-text__text {
    --shift: calc(var(--hero-aberration-offset) * 0.5);

    filter: var(--aberration) blur(calc(var(--hero-orb-blur) * 0.4)) var(--grain);
    mask-image: linear-gradient(#000, #000), var(--inner);
    mask-composite: subtract;
  }
}

.is-strong {
  mix-blend-mode: plus-lighter;
  mask-image: var(--inner);

  .orb-text__text {
    --shift: var(--hero-aberration-offset);

    filter: var(--aberration) blur(var(--hero-orb-blur)) var(--grain);
  }
}

@media (prefers-reduced-motion: reduce) {
  .orb-text {
    animation: none;
  }
}
</style>
