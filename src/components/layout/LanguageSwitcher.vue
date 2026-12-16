<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import { type Locale, LOCALES, setLocale } from '@/i18n'

const { t, locale } = useI18n()
</script>

<template>
  <div class="switcher" role="group" :aria-label="t('languages.label')">
    <button
      v-for="code in LOCALES"
      :key="code"
      type="button"
      class="switcher__option"
      :class="{ 'is-active': locale === code }"
      :aria-pressed="locale === code"
      :aria-label="t(`languages.${code}.name`)"
      :lang="code"
      @click="setLocale(code as Locale)"
    >
      {{ t(`languages.${code}.short`) }}
    </button>
  </div>
</template>

<style scoped lang="scss">
.switcher {
  display: inline-flex;
  padding: var(--space-1);
  border: 1px solid var(--color-glass-border);
  border-radius: var(--radius-pill);
  @include glass;
}

.switcher__option {
  min-width: 2.5rem;
  min-height: 2rem;
  padding: 0 var(--space-3);
  border-radius: var(--radius-pill);
  font-size: var(--font-size-2xs);
  font-weight: var(--font-weight-semibold);
  letter-spacing: var(--letter-spacing-wide);
  color: var(--color-muted);
  transition:
    background-color var(--duration-base) var(--ease-out),
    color var(--duration-base) var(--ease-out);

  @include hover {
    color: var(--color-ink);
  }

  &.is-active {
    background: var(--color-ink);
    color: var(--color-bg);
  }
}
</style>
