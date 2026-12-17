<script setup lang="ts">
import { computed, onMounted, ref, useTemplateRef } from 'vue'
import { useI18n } from 'vue-i18n'

import ProjectInfo from '@/components/home/ProjectInfo.vue'
import MediaVideo from '@/components/ui/MediaVideo.vue'
import { useInView } from '@/composables/useInView'
import { useReducedMotion } from '@/composables/useMediaQuery'
import { useScrollMagnet } from '@/composables/useScrollMagnet'
import { useSwipe } from '@/composables/useSwipe'
import { TIMINGS } from '@/config/sections'
import { projects } from '@/data'
import { asset } from '@/utils/asset'
import { preloadImages } from '@/utils/preload'

const { t } = useI18n()
const section = useTemplateRef<HTMLElement>('section')
const viewport = useTemplateRef<HTMLElement>('viewport')
const inView = useInView(section, 0.5)
const reducedMotion = useReducedMotion()

useScrollMagnet(section)

const total = projects.length
const active = ref(0)

const go = (step: number) => {
  active.value = (active.value + step + total) % total
}

const { offset, dragging } = useSwipe(viewport, { onSwipe: go })

const relativeOffset = (index: number) => {
  const distance = (((index - active.value) % total) + total) % total
  return distance > total / 2 ? distance - total : distance
}

const slides = computed(() =>
  projects
    .map((item, index) => ({ item, offset: relativeOffset(index) }))
    .filter((slide) => Math.abs(slide.offset) <= 1),
)

const videoOpen = ref(false)
const running = computed(() => inView.value && !dragging.value && !videoOpen.value)

onMounted(() => preloadImages(projects.map((item) => asset(item.poster))))
</script>

<template>
  <section id="projects" ref="section" class="projects" :aria-label="t('projects.eyebrow')">
    <div
      ref="viewport"
      class="projects__viewport"
      :class="{ 'is-dragging': dragging }"
      :style="{ '--drag': `${offset}px` }"
      tabindex="0"
      role="group"
      aria-roledescription="carousel"
      :aria-label="t('projects.eyebrow')"
      @keydown.left.prevent="go(-1)"
      @keydown.right.prevent="go(1)"
    >
      <div
        v-for="slide in slides"
        :key="slide.item.slug"
        class="projects__slide"
        :style="{ '--offset': slide.offset }"
        :aria-hidden="slide.offset !== 0"
      >
        <MediaVideo
          :src="asset(slide.item.video)"
          :poster="asset(slide.item.poster)"
          :paused="slide.offset !== 0 || !inView || videoOpen"
        />
      </div>
      <div class="projects__dots">
        <button
          v-for="(item, index) in projects"
          :key="item.slug"
          type="button"
          class="projects__dot"
          :class="{ 'is-active': index === active }"
          :aria-current="index === active ? 'true' : undefined"
          :aria-label="t(item.title)"
          @click="active = index"
        >
          <span class="projects__pip">
            <span
              v-if="index === active && !reducedMotion"
              :key="active"
              class="projects__fill"
              :class="{ 'is-running': running }"
              :style="{ animationDuration: `${TIMINGS.projectAutoplay}ms` }"
              @animationend="go(1)"
            />
          </span>
        </button>
      </div>
    </div>
    <ProjectInfo
      v-model:video-open="videoOpen"
      class="projects__info"
      :projects="projects"
      :index="active"
    />
  </section>
</template>

<style scoped lang="scss">
.projects {
  display: flex;
  flex-direction: column;
  min-height: 100svh;
  padding: calc(var(--header-height) + var(--space-1)) 0 var(--space-6);
}

.projects__info {
  width: 100%;
  padding: var(--space-4) var(--projects-info-inline) 0;
}

.projects__viewport {
  position: relative;
  flex: 1;
  min-height: 42svh;
  overflow: hidden;
  background: var(--color-faint);
  cursor: grab;
  touch-action: pan-y;
  user-select: none;

  &.is-dragging {
    cursor: grabbing;
  }

  &:focus-visible {
    outline-offset: -4px;
  }
}

.projects__slide {
  position: absolute;
  inset: 0;
  transform: translateX(calc(var(--offset) * 100% + var(--drag)));
  transition: transform var(--duration-slower) var(--ease-out);
  animation: slide-in var(--duration-base) var(--ease-out);

  .is-dragging & {
    transition: none;
  }
}

.projects__dots {
  position: absolute;
  bottom: var(--space-5);
  left: 50%;
  display: flex;
  align-items: center;
  padding: 0 var(--space-2);
  border-radius: var(--radius-pill);
  background: rgb(18 18 18 / 0.32);
  backdrop-filter: blur(var(--blur-md));
  -webkit-backdrop-filter: blur(var(--blur-md));
  transform: translateX(-50%);
  cursor: default;
}

.projects__dot {
  display: grid;
  place-items: center;
  padding: var(--space-3) var(--space-1);
}

.projects__pip {
  position: relative;
  width: 0.5rem;
  height: 0.5rem;
  overflow: hidden;
  border-radius: var(--radius-pill);
  background: rgb(255 255 255 / 0.45);
  transition:
    width var(--duration-base) var(--ease-out),
    background-color var(--duration-base) var(--ease-out);

  .projects__dot:hover & {
    background: rgb(255 255 255 / 0.75);
  }

  .is-active & {
    width: 2rem;
    background: rgb(255 255 255 / 0.35);

    @media (prefers-reduced-motion: reduce) {
      background: #fff;
    }
  }
}

.projects__fill {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: #fff;
  transform-origin: left;
  animation: fill linear both paused;

  &.is-running {
    animation-play-state: running;
  }
}

@keyframes fill {
  from {
    transform: scaleX(0);
  }

  to {
    transform: scaleX(1);
  }
}

@keyframes slide-in {
  from {
    opacity: 0;
  }
}
</style>
