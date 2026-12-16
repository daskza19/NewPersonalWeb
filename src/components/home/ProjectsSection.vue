<script setup lang="ts">
import { computed, onMounted, ref, useTemplateRef, watch } from 'vue'
import { useI18n } from 'vue-i18n'

import ProjectSlide from '@/components/home/ProjectSlide.vue'
import { useInterval } from '@/composables/useInterval'
import { useInView } from '@/composables/useInView'
import { useScrollProgress } from '@/composables/useScrollProgress'
import { TIMINGS } from '@/config/sections'
import { projects } from '@/data'
import { asset } from '@/utils/asset'
import { preloadImages } from '@/utils/preload'

type Direction = 'next' | 'prev'

const { t } = useI18n()
const track = useTemplateRef<HTMLElement>('track')
const stage = useTemplateRef<HTMLElement>('stage')
const progress = useScrollProgress(track)
const inView = useInView(stage, 0.6)

const total = projects.length
const active = ref(0)
const direction = ref<Direction>('next')

const scrollIndex = computed(() => Math.min(total - 1, Math.floor(progress.value * total)))
const project = computed(() => projects[active.value] ?? projects[0]!)

const show = (index: number, towards: Direction) => {
  const next = (index + total) % total
  if (next === active.value) return
  direction.value = towards
  active.value = next
  autoplay.restart()
}

const autoplay = useInterval(() => show(active.value + 1, 'next'), TIMINGS.projectAutoplay, inView)

watch(scrollIndex, (next, previous) => show(next, next > previous ? 'next' : 'prev'))
watch(inView, (visible) => {
  if (!visible) show(scrollIndex.value, 'next')
})

onMounted(() => preloadImages(projects.map((item) => asset(item.poster))))
</script>

<template>
  <section id="projects" ref="track" class="projects" :style="{ '--steps': Math.max(total, 2) }">
    <div ref="stage" class="projects__sticky">
      <header class="projects__header">
        <h2 class="projects__eyebrow">{{ t('projects.eyebrow') }}</h2>
        <div class="projects__dots">
          <button
            v-for="(item, index) in projects"
            :key="item.slug"
            type="button"
            class="projects__dot"
            :class="{ 'is-active': index === active }"
            :aria-current="index === active ? 'true' : undefined"
            :aria-label="t(item.title)"
            @click="show(index, index > active ? 'next' : 'prev')"
          />
        </div>
      </header>
      <div class="projects__timer" aria-hidden="true">
        <span
          :key="active"
          class="projects__timer-bar"
          :class="{ 'is-running': inView }"
          :style="{ animationDuration: `${TIMINGS.projectAutoplay}ms` }"
        />
      </div>
      <div class="projects__viewport">
        <Transition :name="`slide-${direction}`">
          <ProjectSlide :key="project.slug" :project="project" :index="active" :total="total" />
        </Transition>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.projects {
  height: calc(var(--steps) * 100svh);
}

.projects__sticky {
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  height: 100svh;
  max-width: var(--content-max);
  margin: 0 auto;
  padding: calc(var(--header-height) + var(--space-3)) var(--space-gutter) var(--space-5);
}

.projects__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.projects__eyebrow {
  @include eyebrow;
}

.projects__dots {
  display: flex;
  gap: var(--space-2);
}

.projects__dot {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: var(--radius-pill);
  background: var(--color-faint);
  transition:
    width var(--duration-base) var(--ease-out),
    background-color var(--duration-base) var(--ease-out);

  &.is-active {
    width: 1.5rem;
    background: var(--color-ink);
  }
}

.projects__timer {
  height: 2px;
  overflow: hidden;
  border-radius: var(--radius-pill);
  background: var(--color-line);
}

.projects__timer-bar {
  display: block;
  height: 100%;
  background: var(--color-ink);
  transform-origin: left;
  animation: timer linear both paused;

  &.is-running {
    animation-play-state: running;
  }
}

.projects__viewport {
  position: relative;
  display: grid;
  grid-template: minmax(0, 1fr) / minmax(0, 1fr);
  flex: 1;
  min-height: 0;
  overflow: hidden;

  > * {
    grid-area: 1 / 1;
  }
}

.slide-next-enter-active,
.slide-next-leave-active,
.slide-prev-enter-active,
.slide-prev-leave-active {
  transition:
    transform var(--duration-slower) var(--ease-out),
    opacity var(--duration-slower) var(--ease-out),
    filter var(--duration-slower) var(--ease-out);
}

.slide-next-enter-from,
.slide-prev-leave-to {
  transform: translateX(100%);
}

.slide-next-leave-to,
.slide-prev-enter-from {
  transform: translateX(-100%);
}

.slide-next-enter-from,
.slide-next-leave-to,
.slide-prev-enter-from,
.slide-prev-leave-to {
  opacity: 0;
  filter: blur(var(--blur-md));
}

@keyframes timer {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}
</style>
