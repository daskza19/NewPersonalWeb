<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import PhotoScatter from '@/components/ui/PhotoScatter.vue'
import RichText from '@/components/ui/RichText.vue'
import { TIMINGS } from '@/config/sections'
import { globUrls } from '@/utils/asset'

const PARAGRAPHS = ['about.story.p1', 'about.story.p2', 'about.story.p3', 'about.story.p4']

const { t } = useI18n()

const photos = globUrls(
  import.meta.glob<string>('@/assets/about/*.{webp,png,jpg}', { eager: true, import: 'default' }),
)
</script>

<template>
  <div class="story">
    <div class="story__text">
      <h3 class="story__title">{{ t('about.storyTitle') }}</h3>
      <RichText v-for="key in PARAGRAPHS" :key="key" class="story__paragraph" :text="t(key)" />
    </div>
    <div class="story__photos">
      <PhotoScatter :photos="photos" :alt="t('about.photoAlt')" :interval="TIMINGS.aboutPhoto" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.story {
  display: grid;
  gap: var(--space-7);
  max-width: var(--content-max);
  margin: 0 auto;
  padding: var(--space-section) var(--space-gutter);

  @include from(md) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: start;
    gap: var(--space-9);
  }
}

.story__text {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  max-width: var(--text-max);
}

.story__title {
  font-size: var(--font-size-2xl);
}

.story__paragraph {
  font-size: var(--font-size-lg);
  line-height: var(--line-height-relaxed);
  color: var(--color-ink-soft);
}

.story__photos {
  @include from(md) {
    position: sticky;
    top: calc(var(--header-height) + var(--space-5));
  }
}
</style>
