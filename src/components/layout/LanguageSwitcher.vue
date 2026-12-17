<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import ca from '@/assets/flags/ca.webp'
import en from '@/assets/flags/en.webp'
import es from '@/assets/flags/es.webp'
import { type Locale, LOCALES, setLocale } from '@/i18n'

const FLAGS: Record<Locale, string> = { ca, es, en }

const { t, locale } = useI18n()

const activeIndex = computed(() => Math.max(0, LOCALES.indexOf(locale.value as Locale)))
</script>

<template>
  <div
    class="switcher"
    role="group"
    :aria-label="t('languages.label')"
    :style="{ '--count': LOCALES.length, '--active': activeIndex }"
  >
    <span class="switcher__indicator" aria-hidden="true" />
    <button
      v-for="code in LOCALES"
      :key="code"
      type="button"
      class="switcher__option"
      :class="{ 'is-active': locale === code }"
      :aria-pressed="locale === code"
      :aria-label="t(`languages.${code}.name`)"
      :title="t(`languages.${code}.name`)"
      :lang="code"
      @click="setLocale(code)"
    >
      <img :src="FLAGS[code]" alt="" class="switcher__flag" draggable="false" />
    </button>
  </div>
</template>

<style scoped lang="scss">
.switcher {
  --inset: var(--space-1);
  --inner-radius: calc(var(--radius-md) - var(--inset));

  position: relative;
  display: inline-grid;
  grid-auto-columns: 1fr;
  grid-auto-flow: column;
  padding: var(--inset);
  border-radius: var(--radius-md);
  background: var(--color-track);
}

.switcher__indicator {
  position: absolute;
  inset-block: var(--inset);
  inset-inline-start: var(--inset);
  width: calc((100% - var(--inset) * 2) / var(--count));
  border-radius: var(--inner-radius);
  background: var(--color-paper);
  box-shadow:
    0 1px 2px rgb(18 18 18 / 0.06),
    0 1px 1px rgb(18 18 18 / 0.04);
  transform: translateX(calc(100% * var(--active)));
  transition: transform var(--duration-base) var(--ease-out);
}

.switcher__option {
  position: relative;
  display: grid;
  place-items: center;
  min-width: 2.75rem;
  min-height: 2rem;
  padding: 0 var(--space-3);
  border-radius: var(--inner-radius);
}

.switcher__flag {
  width: 1.5rem;
  height: 1rem;
  border-radius: 3px;
  object-fit: cover;
  box-shadow: 0 0 0 1px rgb(18 18 18 / 0.08);
  filter: grayscale(1);
  opacity: 0.55;
  transition:
    filter var(--duration-base) var(--ease-out),
    opacity var(--duration-base) var(--ease-out);

  @media (hover: hover) and (pointer: fine) {
    .switcher__option:hover & {
      opacity: 0.85;
    }
  }

  .is-active & {
    filter: none;
    opacity: 1;
  }
}
</style>
