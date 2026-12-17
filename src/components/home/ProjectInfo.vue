<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import ProjectText from '@/components/project/ProjectText.vue'
import AppButton from '@/components/ui/AppButton.vue'
import ArrowIcon from '@/components/ui/ArrowIcon.vue'
import PlayIcon from '@/components/ui/PlayIcon.vue'
import VerticalSwap from '@/components/ui/VerticalSwap.vue'
import VideoDialog from '@/components/ui/VideoDialog.vue'
import type { Project } from '@/types/content'
import { asset } from '@/utils/asset'
import { youtubeEmbed } from '@/utils/youtube'

const props = defineProps<{ projects: Project[]; index: number }>()

const { t } = useI18n()

const videoOpen = defineModel<boolean>('videoOpen', { default: false })

const project = computed(() => props.projects[props.index] ?? props.projects[0]!)
const video = computed(() =>
  project.value.cta === 'video' ? youtubeEmbed(project.value.youtube ?? '') : '',
)
</script>

<template>
  <div class="info" :style="{ '--button-tint': project.color }">
    <div class="info__brand">
      <div class="info__stack info__logo-box">
        <div class="info__sizer" aria-hidden="true">
          <img
            v-for="item in projects"
            :key="item.slug"
            :src="asset(item.logo)"
            alt=""
            class="info__logo"
          />
        </div>
        <VerticalSwap :swap-key="project.slug" direction="down" class="info__swap">
          <div class="info__cell">
            <img
              :src="asset(project.logo)"
              :alt="t('projects.logoAlt', { project: t(project.title) })"
              class="info__logo"
              draggable="false"
            />
          </div>
        </VerticalSwap>
        <AppButton
          v-if="video"
          class="info__cta"
          variant="tinted"
          size="chip"
          @click="videoOpen = true"
        >
          {{ t('projects.watchVideo') }}
          <PlayIcon />
        </AppButton>
        <AppButton
          v-else
          class="info__cta"
          :to="{ name: 'project', params: { slug: project.slug } }"
          variant="tinted"
          size="chip"
        >
          {{ t('projects.more') }}
          <ArrowIcon />
        </AppButton>
      </div>
    </div>
    <div class="info__stack info__text-box">
      <div class="info__sizer" aria-hidden="true">
        <ProjectText
          v-for="item in projects"
          :key="item.slug"
          class="info__text"
          :text="t(item.text)"
        />
      </div>
      <VerticalSwap :swap-key="project.slug" direction="down" class="info__swap">
        <div class="info__cell">
          <ProjectText class="info__text" :text="t(project.text)" />
        </div>
      </VerticalSwap>
    </div>
    <VideoDialog
      v-model:open="videoOpen"
      :src="video"
      :title="t('projects.videoTitle', { project: t(project.title) })"
      :close-label="t('projects.closeVideo')"
    />
  </div>
</template>

<style scoped lang="scss">
.info {
  --column-gap: var(--space-6);

  display: grid;
  gap: var(--space-5);

  @include from(lg) {
    grid-template-columns: minmax(0, 1.4fr) repeat(3, minmax(0, 1fr));
    column-gap: var(--column-gap);
  }
}

.info__brand {
  display: flex;
  align-items: center;
  justify-self: center;

  @include from(lg) {
    margin-right: var(--space-6);
  }
}

.info__stack {
  display: grid;

  > * {
    grid-area: 1 / 1;
  }
}

.info__sizer {
  display: grid;
  visibility: hidden;

  > * {
    grid-area: 1 / 1;
  }
}

.info__cell {
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 100%;
}

.info__logo-box {
  position: relative;
  width: 100%;
  max-width: var(--project-logo-max);
}

.info__logo {
  display: block;
  width: 100%;
  height: auto;
  border-radius: var(--radius-sm);
}

.info__cta {
  position: absolute;
  right: 0;
  bottom: 0;
  z-index: 1;
  max-width: 100%;
  translate: 0 var(--project-cta-offset);

  @include from(md) {
    bottom: -0.5rem;
  }
}

.info__text-box {
  display: none;

  @include from(md) {
    display: grid;
  }

  @include from(lg) {
    grid-column: 2 / -1;
  }
}

.info__text {
  --text-size: var(--font-size-lg);
  --text-gap: var(--column-gap);

  @include from(lg) {
    width: calc(
      (100% - 2 * var(--column-gap)) / 3 * var(--text-columns) + (var(--text-columns) - 1) *
        var(--column-gap)
    );
    margin-inline: auto;
  }
}
</style>
