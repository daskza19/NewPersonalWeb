<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import RichText from '@/components/ui/RichText.vue'
import type { TimelineEntry } from '@/types/content'
import { asset } from '@/utils/asset'
import { random } from '@/utils/math'

defineProps<{ entry: TimelineEntry }>()

const TILT = 3

const { t } = useI18n()
const tilt = `${random(-TILT, TILT)}deg`
</script>

<template>
  <article class="card">
    <figure class="card__photo" :style="{ rotate: tilt }">
      <img :src="asset(entry.photo)" alt="" draggable="false" />
    </figure>
    <div class="card__text">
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
    align-items: center;
    gap: var(--space-7);
  }
}

.card__photo {
  padding: calc(100% * var(--photo-border));
  background: var(--color-paper);
  box-shadow: var(--shadow-photo);

  img {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    outline: 1px solid var(--photo-edge);
    outline-offset: -1px;

    @include from(lg) {
      aspect-ratio: 4 / 5;
    }
  }
}

.card__text {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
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
