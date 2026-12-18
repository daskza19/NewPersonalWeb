<script setup lang="ts">
import { computed, onMounted, ref, useTemplateRef, watch } from 'vue'
import { useI18n } from 'vue-i18n'

import TimelineCard from '@/components/home/TimelineCard.vue'
import OrbText from '@/components/ui/OrbText.vue'
import VerticalSwap from '@/components/ui/VerticalSwap.vue'
import { useScrollProgress } from '@/composables/useScrollProgress'
import { timelineEntries } from '@/data'
import { asset } from '@/utils/asset'
import { preloadImages } from '@/utils/preload'

const { t } = useI18n()
const track = useTemplateRef<HTMLElement>('track')
const progress = useScrollProgress(track)

const total = timelineEntries.length
const direction = ref<'up' | 'down'>('up')

const activeIndex = computed(() => Math.min(total - 1, Math.floor(progress.value * total)))
const entry = computed(() => timelineEntries[activeIndex.value] ?? timelineEntries[0]!)

watch(activeIndex, (next, previous) => {
  direction.value = next >= previous ? 'up' : 'down'
})

onMounted(() => preloadImages(timelineEntries.map((item) => asset(item.photo))))
</script>

<template>
  <section
    id="timeline"
    ref="track"
    class="timeline"
    :style="{ '--steps': total }"
    :aria-label="t('timeline.eyebrow')"
  >
    <div class="timeline__sticky">
      <div class="timeline__body">
        <VerticalSwap class="timeline__year" :swap-key="entry.year" :direction="direction">
          <OrbText :text="String(entry.year)" />
        </VerticalSwap>
        <VerticalSwap class="timeline__card" :swap-key="activeIndex" :direction="direction">
          <TimelineCard :entry="entry" />
        </VerticalSwap>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.timeline {
  height: calc(var(--steps) * 80svh + 100svh);
}

.timeline__sticky {
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  height: 100svh;
  max-width: var(--content-max);
  margin: 0 auto;
  padding: calc(var(--header-height) + var(--space-3)) var(--space-gutter) var(--space-6);
  overflow: hidden;
  @include clear-ruler(var(--space-gutter), var(--content-max));
}

.timeline__body {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--space-4);
  min-height: 0;

  @include from(lg) {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: var(--space-8);
  }
}

.timeline__card {
  margin-block: calc(var(--space-8) * -1);
  padding-block: var(--space-8);
}

.timeline__year {
  margin-block: -0.2em;
  padding-block: 0.2em;
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-extrabold);
  line-height: var(--line-height-none);
  letter-spacing: var(--letter-spacing-tighter);
  font-variant-numeric: tabular-nums;

  @include from(lg) {
    font-size: var(--timeline-year-wide);
  }
}
</style>
