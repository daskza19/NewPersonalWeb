<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import portrait from '@/assets/hero/portrait.webp'
import HeroRoles from '@/components/home/HeroRoles.vue'
import HeroTitle from '@/components/home/HeroTitle.vue'

const { t } = useI18n()
</script>

<template>
  <section id="hero" class="hero">
    <div class="hero__stage">
      <HeroTitle class="hero__title" />
      <img
        :src="portrait"
        :alt="t('hero.portraitAlt')"
        class="hero__portrait"
        width="510"
        height="709"
        fetchpriority="high"
      />
    </div>
    <div class="hero__meta">
      <h1 class="hero__name">{{ t('hero.name') }}</h1>
      <HeroRoles />
    </div>
  </section>
</template>

<style scoped lang="scss">
.hero {
  position: relative;
  display: grid;
  grid-template-rows: 1fr auto auto 1fr;
  justify-items: center;
  gap: var(--space-5);
  min-height: 100svh;
  padding: var(--header-height) var(--space-gutter) var(--space-6);
  text-align: center;
}

.hero__stage {
  grid-row: 2;
  display: grid;
  place-items: center;

  > * {
    grid-area: 1 / 1;
  }
}

.hero__portrait {
  position: relative;
  width: clamp(6rem, 25vw, 12rem);
  height: auto;
  filter: drop-shadow(0 24px 40px rgb(18 18 18 / 0.28));
  animation: portrait-in var(--duration-slower) var(--ease-out) both;
}

.hero__meta {
  grid-row: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-4);
}

.hero__name {
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-semibold);
}

@keyframes portrait-in {
  from {
    opacity: 0;
    filter: blur(var(--blur-lg));
    transform: scale(0.92);
  }
}
</style>
