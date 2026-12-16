<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import ProjectColumns from '@/components/project/ProjectColumns.vue'
import ProjectMetaBar from '@/components/project/ProjectMetaBar.vue'
import AppButton from '@/components/ui/AppButton.vue'
import ArrowIcon from '@/components/ui/ArrowIcon.vue'
import MediaVideo from '@/components/ui/MediaVideo.vue'
import type { Project } from '@/types/content'
import { asset } from '@/utils/asset'

defineProps<{ project: Project; index: number; total: number }>()

const { t } = useI18n()
</script>

<template>
  <article class="slide">
    <ProjectMetaBar
      :index="index"
      :total="total"
      :category="t(project.category)"
      :title="t(project.title)"
    />
    <div class="slide__banner">
      <MediaVideo :src="asset(project.video)" :poster="asset(project.poster)" />
    </div>
    <div class="slide__footer">
      <div class="slide__brand">
        <img
          :src="asset(project.logo)"
          :alt="t('projects.logoAlt', { project: t(project.title) })"
          class="slide__logo"
          draggable="false"
        />
        <AppButton
          :to="{ name: 'project', params: { slug: project.slug } }"
          variant="glass"
          size="sm"
        >
          {{ t('projects.more') }}
          <ArrowIcon />
        </AppButton>
      </div>
      <ProjectColumns class="slide__columns" :columns="project.columns" />
    </div>
  </article>
</template>

<style scoped lang="scss">
.slide {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  height: 100%;
}

.slide__banner {
  flex: 1;
  min-height: 0;
  overflow: hidden;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-float);
}

.slide__footer {
  display: grid;
  gap: var(--space-5);

  @include from(lg) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 2.4fr);
    align-items: start;
    gap: var(--space-7);
  }
}

.slide__brand {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);

  @include from(lg) {
    flex-direction: column;
    align-items: flex-start;
  }
}

.slide__logo {
  height: 3rem;
  width: auto;
  border-radius: var(--radius-sm);

  @include from(md) {
    height: 3.75rem;
  }
}

.slide__columns {
  display: none;

  @include from(md) {
    display: grid;
  }
}
</style>
