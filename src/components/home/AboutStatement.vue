<script setup lang="ts">
import { computed, useTemplateRef } from 'vue'
import { useI18n } from 'vue-i18n'

import LogoMarquee from '@/components/ui/LogoMarquee.vue'
import ScrollPaintText from '@/components/ui/ScrollPaintText.vue'
import { useScrollProgress } from '@/composables/useScrollProgress'
import { globUrls } from '@/utils/asset'
import { clamp } from '@/utils/math'

const PAINT_END = 0.8

const { t } = useI18n()
const track = useTemplateRef<HTMLElement>('track')
const progress = useScrollProgress(track)
const paintProgress = computed(() => clamp(progress.value / PAINT_END))

const logos = globUrls(
  import.meta.glob<string>('@/assets/tools/*.{webp,png,svg}', { eager: true, import: 'default' }),
)
</script>

<template>
  <div ref="track" class="statement">
    <div class="statement__sticky">
      <div class="statement__content">
        <ScrollPaintText
          tag="h2"
          class="statement__text"
          :text="t('about.statement')"
          :progress="paintProgress"
        />
        <div class="statement__tools">
          <span class="visually-hidden">{{ t('about.toolsLabel') }}</span>
          <LogoMarquee :logos="logos" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.statement {
  height: 260svh;
}

.statement__sticky {
  position: sticky;
  top: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100svh;
  padding: var(--header-height) var(--space-gutter) var(--space-6);
}

.statement__content {
  display: grid;
  gap: var(--space-7);
  width: fit-content;
  max-width: 100%;
}

.statement__text {
  max-width: 16ch;
  margin-inline: auto;
  font-size: var(--font-size-statement);
  font-weight: var(--font-weight-semibold);
  line-height: var(--line-height-tight);
  letter-spacing: var(--letter-spacing-tight);
  text-align: center;

  @include from(md) {
    max-width: 18ch;
  }
}

.statement__tools {
  contain: inline-size;
}
</style>
