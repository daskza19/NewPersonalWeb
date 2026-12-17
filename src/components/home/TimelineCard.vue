<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import AppChip from '@/components/ui/AppChip.vue'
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
      <h3 class="card__title">
        {{ t(entry.title) }}
        <AppChip class="card__chip" :color="entry.color">
          {{ t(`timeline.types.${entry.type}`) }}
        </AppChip>
      </h3>
      <RichText class="card__description" :text="t(entry.description)" />
    </div>
  </article>
</template>

<style scoped lang="scss">
.card {
  display: grid;
  gap: var(--space-5);

  @include from(md) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: center;
    gap: var(--space-7);
  }

  @include from(lg) {
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  }
}

.card__photo {
  justify-self: center;
  width: 100%;
  max-width: var(--timeline-photo-max);
  padding: calc(100% * var(--photo-border));

  @include from(md) {
    max-width: calc(var(--timeline-photo-height) * 0.8);
  }
  background: var(--color-paper);
  box-shadow: var(--shadow-photo);

  img {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    outline: 1px solid var(--photo-edge);
    outline-offset: -1px;

    @include from(md) {
      aspect-ratio: 4 / 5;
    }
  }
}

.card__text {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.card__text .card__chip {
  min-height: 0;
  padding: 0.3em 0.8em;
  font-size: var(--font-size-sm);
  line-height: 1;
  vertical-align: middle;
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
