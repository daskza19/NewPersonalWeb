<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const LAYERS = ['sharp', 'soft'] as const

const { t } = useI18n()
</script>

<template>
  <div class="hero-title" aria-hidden="true">
    <span v-for="layer in LAYERS" :key="layer" class="hero-title__layer" :class="`is-${layer}`">
      <span>{{ t('hero.titleTop') }}</span>
      <span>{{ t('hero.titleBottom') }}</span>
    </span>
  </div>
</template>

<style scoped lang="scss">
@property --orb-a-x {
  syntax: '<percentage>';
  inherits: true;
  initial-value: 20%;
}

@property --orb-a-y {
  syntax: '<percentage>';
  inherits: true;
  initial-value: 30%;
}

@property --orb-b-x {
  syntax: '<percentage>';
  inherits: true;
  initial-value: 75%;
}

@property --orb-b-y {
  syntax: '<percentage>';
  inherits: true;
  initial-value: 70%;
}

.hero-title {
  --orb-a: radial-gradient(
    circle 0.58em at var(--orb-a-x) var(--orb-a-y),
    #000 35%,
    transparent 100%
  );
  --orb-b: radial-gradient(
    circle 0.4em at var(--orb-b-x) var(--orb-b-y),
    #000 35%,
    transparent 100%
  );

  display: grid;
  font-size: var(--font-size-hero);
  font-weight: var(--font-weight-extrabold);
  line-height: var(--line-height-none);
  letter-spacing: var(--letter-spacing-tighter);
  user-select: none;
  animation:
    orb-a 38s var(--ease-in-out) infinite alternate,
    orb-b 52s var(--ease-in-out) infinite alternate;
}

.hero-title__layer {
  display: flex;
  flex-direction: column;
  align-items: center;
  grid-area: 1 / 1;
}

.is-sharp {
  mask-image: linear-gradient(#000, #000), var(--orb-a), var(--orb-b);
  mask-composite: subtract, add;
}

.is-soft {
  filter: blur(var(--blur-sm));
  mask-image: var(--orb-a), var(--orb-b);
  mask-composite: add;
}

@keyframes orb-a {
  0% {
    --orb-a-x: 12%;
    --orb-a-y: 22%;
  }
  30% {
    --orb-a-x: 72%;
    --orb-a-y: 30%;
  }
  65% {
    --orb-a-x: 38%;
    --orb-a-y: 78%;
  }
  100% {
    --orb-a-x: 88%;
    --orb-a-y: 68%;
  }
}

@keyframes orb-b {
  0% {
    --orb-b-x: 82%;
    --orb-b-y: 75%;
  }
  35% {
    --orb-b-x: 22%;
    --orb-b-y: 62%;
  }
  70% {
    --orb-b-x: 58%;
    --orb-b-y: 18%;
  }
  100% {
    --orb-b-x: 15%;
    --orb-b-y: 30%;
  }
}
</style>
