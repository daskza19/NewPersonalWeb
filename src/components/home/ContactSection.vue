<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import ContactForm from '@/components/home/ContactForm.vue'
import SiteCredits from '@/components/ui/SiteCredits.vue'

const { t } = useI18n()
</script>

<template>
  <section id="contact" class="contact">
    <div class="contact__inner">
      <header class="contact__intro">
        <span class="contact__eyebrow">{{ t('contact.eyebrow') }}</span>
        <h2 class="contact__title">{{ t('contact.title') }}</h2>
        <p class="contact__text">{{ t('contact.intro') }}</p>
      </header>
      <ContactForm class="contact__form" />
    </div>
    <SiteCredits />
  </section>
</template>

<style scoped lang="scss">
.contact {
  display: flex;
  flex-direction: column;
  min-height: 100svh;
  padding-top: calc(var(--header-height) + var(--space-6));
}

.contact__inner {
  flex: 1;
  display: grid;
  align-content: center;
  gap: var(--space-7);
  width: 100%;
  max-width: var(--content-max);
  margin: 0 auto;
  padding: 0 var(--space-gutter) var(--space-7);

  @include from(lg) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr);
    gap: var(--space-9);
  }
}

.contact__intro {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.contact__eyebrow {
  @include eyebrow;
}

.contact__title {
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
  letter-spacing: var(--letter-spacing-tighter);
}

.contact__text {
  max-width: 28rem;
  font-size: var(--font-size-lg);
  color: var(--color-ink-soft);
}

.contact__form {
  padding: var(--space-5);
  border: 1px solid var(--color-glass-border);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-soft);
  @include glass;

  @include from(md) {
    padding: var(--space-7);
  }
}
</style>
