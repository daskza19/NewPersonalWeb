<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import { useScrollActivity } from '@/composables/useScrollActivity'
import { useSectionTracker } from '@/composables/useSectionTracker'
import { TIMINGS } from '@/config/sections'
import type { HomeSection } from '@/types/content'

interface Tick {
  at: number
  major: boolean
}

const props = defineProps<{ sections: HomeSection[] }>()

const MINOR_TICKS = 4
const MAJOR_SCALE = 0.55
const MINOR_SCALE = 0.25
const FOCUS_RANGE = 0.9

const { t } = useI18n()
const { active, position } = useSectionTracker(() => props.sections)
const { visible, hold } = useScrollActivity(TIMINGS.navLinger)

const ticks = computed<Tick[]>(() =>
  props.sections.flatMap((_, index) => {
    const major = { at: index, major: true }
    if (index === props.sections.length - 1) return [major]
    const minors = Array.from({ length: MINOR_TICKS }, (_, step) => ({
      at: index + (step + 1) / (MINOR_TICKS + 1),
      major: false,
    }))
    return [major, ...minors]
  }),
)

const scaleFor = (tick: Tick) => {
  const focus = Math.max(0, 1 - Math.abs(tick.at - position.value) / FOCUS_RANGE)
  return Math.min(1, (tick.major ? MAJOR_SCALE : MINOR_SCALE) + focus * 0.45)
}

const go = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <nav
    class="ruler"
    :class="{ 'is-visible': visible }"
    :style="{ '--intervals': sections.length - 1 }"
    :aria-label="t('nav.label')"
    @pointerenter="hold = true"
    @pointerleave="hold = false"
    @focusin="hold = true"
    @focusout="hold = false"
  >
    <div class="ruler__scale" aria-hidden="true">
      <span
        v-for="tick in ticks"
        :key="tick.at"
        class="ruler__tick"
        :class="{ 'is-major': tick.major }"
        :style="{ '--at': tick.at, '--scale': scaleFor(tick) }"
      />
      <span class="ruler__indicator" :style="{ '--at': position }" />
    </div>
    <ul class="ruler__labels">
      <li
        v-for="(section, index) in sections"
        :key="section.id"
        class="ruler__label"
        :style="{ '--at': index }"
      >
        <button
          type="button"
          class="ruler__button"
          :class="{ 'is-active': index === active }"
          :aria-current="index === active ? 'true' : undefined"
          @click="go(section.id)"
        >
          {{ t(section.label) }}
        </button>
      </li>
    </ul>
  </nav>
</template>

<style scoped lang="scss">
.ruler {
  display: none;
  position: fixed;
  top: 50%;
  right: var(--space-gutter);
  z-index: var(--z-nav);
  width: var(--ruler-tick);
  height: calc(var(--intervals) * var(--ruler-step));
  opacity: 0;
  transform: translate(var(--space-5), -50%);
  pointer-events: none;
  transition:
    opacity var(--duration-slow) var(--ease-out),
    transform var(--duration-slow) var(--ease-out);

  @include from(md) {
    display: block;
  }

  &.is-visible {
    opacity: 1;
    transform: translate(0, -50%);
    pointer-events: auto;
  }
}

.ruler__scale::before {
  content: '';
  position: absolute;
  inset: calc(var(--space-3) * -1) calc(var(--space-2) * -1);
  border-radius: var(--radius-pill);
  background: var(--color-glass-strong);
  backdrop-filter: blur(var(--blur-sm));
  -webkit-backdrop-filter: blur(var(--blur-sm));
}

.ruler__scale,
.ruler__labels {
  position: absolute;
  inset: 0;
  margin: 0;
  padding: 0;
  list-style: none;
}

.ruler__tick,
.ruler__indicator,
.ruler__label {
  position: absolute;
  top: calc(var(--at) * var(--ruler-step));
  right: 0;
}

.ruler__tick {
  width: var(--ruler-tick);
  height: 1px;
  background: var(--color-faint);
  transform: translateY(-50%) scaleX(var(--scale));
  transform-origin: right center;
  transition:
    transform var(--duration-base) var(--ease-out),
    background-color var(--duration-base) var(--ease-out);

  &.is-major {
    height: 1.5px;
    background: var(--color-muted);
  }
}

.ruler__indicator {
  width: calc(var(--ruler-tick) + var(--space-2));
  height: 2px;
  border-radius: var(--radius-pill);
  background: var(--color-ink);
  transform: translateY(-50%);
  transition: top var(--duration-base) var(--ease-out);

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 0;
    width: 0.375rem;
    height: 0.375rem;
    border-radius: var(--radius-round);
    background: var(--color-ink);
    transform: translate(-50%, -50%);
  }
}

.ruler__label {
  right: calc(var(--ruler-tick) + var(--space-3));
  transform: translateY(-50%);
}

.ruler__button {
  padding: var(--space-1) var(--space-2);
  font-size: var(--font-size-2xs);
  font-weight: var(--font-weight-medium);
  letter-spacing: var(--letter-spacing-wide);
  text-transform: uppercase;
  white-space: nowrap;
  color: var(--color-muted);
  border-radius: var(--radius-pill);
  background: var(--color-glass-strong);
  backdrop-filter: blur(var(--blur-sm));
  -webkit-backdrop-filter: blur(var(--blur-sm));
  transition: color var(--duration-base) var(--ease-out);

  @include hover {
    color: var(--color-ink);
  }

  &.is-active {
    font-weight: var(--font-weight-semibold);
    color: var(--color-ink);
  }
}
</style>
