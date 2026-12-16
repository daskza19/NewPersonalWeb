<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import RichText from '@/components/ui/RichText.vue'
import type { TimelineEntry } from '@/types/content'
import { asset } from '@/utils/asset'
import { pad } from '@/utils/math'

defineProps<{ entry: TimelineEntry }>()

const { t } = useI18n()
</script>

<template>
  <article class="card">
    <figure class="card__photo">
      <img :src="asset(entry.photo)" alt="" draggable="false" />
    </figure>
    <div class="card__text">
      <span class="card__counter">
        {{
          t('timeline.counter', { current: pad(entry.position + 1), total: pad(entry.yearTotal) })
        }}
      </span>
      <h3 class="card__title">{{ t(entry.title) }}</h3>
      <RichText class="card__description" :text="t(entry.description)" />
    </div>
  </article>
</template>

<style scoped lang="scss">
.card {
  display: grid;
  gap: var(--space-5);

  @include from(lg) {
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
    align-items: end;
    gap: var(--space-7);
  }
}

.card__photo {
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-float);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @include from(lg) {
    aspect-ratio: 4 / 5;
  }
}

.card__text {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.card__counter {
  @include eyebrow;
}

.card__title {
  font-size: var(--font-size-xl);
}

.card__description {
  font-size: var(--font-size-md);
  line-height: var(--line-height-normal);
  color: var(--color-ink-soft);

  @include from(md) {
    font-size: var(--font-size-lg);
  }
}
</style>
