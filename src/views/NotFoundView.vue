<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import AppButton from '@/components/ui/AppButton.vue'
import ArrowIcon from '@/components/ui/ArrowIcon.vue'
import { usePageTitle } from '@/composables/usePageTitle'

const { t } = useI18n()

usePageTitle(() => t('meta.notFoundTitle'))
</script>

<template>
  <main class="page not-found">
    <h1 class="not-found__title">{{ t('notFound.title') }}</h1>
    <p class="not-found__text">{{ t('notFound.text') }}</p>
    <AppButton :to="{ name: 'home' }">
      <ArrowIcon direction="left" />
      {{ t('notFound.cta') }}
    </AppButton>
  </main>
</template>

<style scoped lang="scss">
.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-5);
  min-height: 100svh;
  padding: var(--header-height) var(--space-gutter);
  text-align: center;
}

.not-found__title {
  font-size: var(--font-size-display);
  font-weight: var(--font-weight-extrabold);
  line-height: var(--line-height-none);
  letter-spacing: var(--letter-spacing-tighter);
}

.not-found__text {
  font-size: var(--font-size-lg);
  color: var(--color-ink-soft);
}
</style>
