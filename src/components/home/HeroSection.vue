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
      <div class="hero__photo">
        <img
          :src="portrait"
          :alt="t('hero.portraitAlt')"
          class="hero__portrait"
          width="828"
          height="1060"
          fetchpriority="high"
        />
      </div>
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

.hero__photo {
  position: relative;
  width: var(--hero-portrait-width);
  padding: calc(var(--hero-portrait-width) * var(--hero-photo-border));
  border-radius: var(--radius-xs);
  background: var(--color-paper);
  box-shadow:
    0 1px 2px rgb(18 18 18 / 0.12),
    var(--shadow-float);
  transform: rotate(var(--hero-photo-tilt));
  transition: transform var(--hero-photo-duration) var(--hero-photo-ease);
  animation: portrait-in var(--duration-slower) var(--ease-out) backwards;

  @include hover {
    transform: scale(var(--hero-photo-hover-scale));
  }
}

.hero__portrait {
  display: block;
  width: 100%;
  height: auto;
  outline: 1px solid rgb(18 18 18 / 0.08);
  outline-offset: -1px;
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
    transform: rotate(calc(var(--hero-photo-tilt) * -1)) scale(0.9);
  }
}
</style>
