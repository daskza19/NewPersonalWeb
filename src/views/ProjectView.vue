<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink, useRouter } from 'vue-router'

import ProjectColumns from '@/components/project/ProjectColumns.vue'
import ProjectMetaBar from '@/components/project/ProjectMetaBar.vue'
import AppButton from '@/components/ui/AppButton.vue'
import ArrowIcon from '@/components/ui/ArrowIcon.vue'
import MediaVideo from '@/components/ui/MediaVideo.vue'
import SiteCredits from '@/components/ui/SiteCredits.vue'
import { usePageTitle } from '@/composables/usePageTitle'
import { projects } from '@/data'
import { asset } from '@/utils/asset'
import NotFoundView from '@/views/NotFoundView.vue'

const props = defineProps<{ slug: string }>()

const { t } = useI18n()
const router = useRouter()

const index = computed(() => projects.findIndex((item) => item.slug === props.slug))
const project = computed(() => projects[index.value])
const next = computed(() =>
  projects.length > 1 ? projects[(index.value + 1) % projects.length] : undefined,
)

const details = computed(() =>
  project.value
    ? [
        { label: 'projects.role', value: t(project.value.role) },
        { label: 'projects.team', value: t(project.value.team) },
        { label: 'projects.year', value: String(project.value.year) },
      ]
    : [],
)

usePageTitle(() =>
  project.value
    ? t('meta.projectTitle', { project: t(project.value.title) })
    : t('meta.notFoundTitle'),
)

const goBack = () => {
  if (window.history.state?.back) router.back()
  else router.push({ name: 'home', hash: '#projects' })
}
</script>

<template>
  <main v-if="project" class="page project">
    <ProjectMetaBar
      class="project__meta"
      :index="index"
      :total="projects.length"
      :category="t(project.category)"
      :title="t(project.title)"
    />
    <div class="project__banner">
      <MediaVideo :key="project.slug" :src="asset(project.video)" :poster="asset(project.poster)" />
    </div>
    <section class="project__body">
      <div class="project__heading">
        <img
          :src="asset(project.logo)"
          :alt="t('projects.logoAlt', { project: t(project.title) })"
          class="project__logo"
        />
        <h1 class="project__title">{{ t(project.title) }}</h1>
        <p class="project__headline">{{ t(project.headline) }}</p>
      </div>
      <ProjectColumns :columns="project.columns" />
    </section>
    <dl class="project__details">
      <div v-for="detail in details" :key="detail.label" class="project__detail">
        <dt>{{ t(detail.label) }}</dt>
        <dd>{{ detail.value }}</dd>
      </div>
    </dl>
    <nav class="project__nav">
      <AppButton variant="ghost" @click="goBack">
        <ArrowIcon direction="left" />
        {{ t('projects.back') }}
      </AppButton>
      <RouterLink
        v-if="next"
        :to="{ name: 'project', params: { slug: next.slug } }"
        class="project__next"
      >
        <span class="project__next-label">{{ t('projects.next') }}</span>
        <span class="project__next-title">
          {{ t(next.title) }}
          <ArrowIcon />
        </span>
      </RouterLink>
    </nav>
    <SiteCredits />
  </main>
  <NotFoundView v-else />
</template>

<style scoped lang="scss">
.project {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
  max-width: var(--content-max);
  margin: 0 auto;
  padding: calc(var(--header-height) + var(--space-4)) var(--space-gutter) 0;
}

.project__meta {
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--color-line);
}

.project__banner {
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-float);

  @include from(md) {
    aspect-ratio: 16 / 8;
  }
}

.project__body {
  display: grid;
  gap: var(--space-6);
  padding: var(--space-5) 0;

  @include from(lg) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 2.2fr);
    gap: var(--space-8);
  }
}

.project__heading {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-3);
}

.project__logo {
  height: 3rem;
  width: auto;
  border-radius: var(--radius-sm);
}

.project__title {
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-medium);
  line-height: var(--line-height-tight);
}

.project__headline {
  font-size: var(--font-size-lg);
  color: var(--color-muted);
}

.project__details {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
  gap: var(--space-5);
  margin: 0;
  padding: var(--space-5) 0;
  border-top: 1px solid var(--color-line);
  border-bottom: 1px solid var(--color-line);
}

.project__detail {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);

  dt {
    @include eyebrow;
  }

  dd {
    margin: 0;
    font-weight: var(--font-weight-medium);
  }
}

.project__nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-5);
  padding: var(--space-4) 0 var(--space-7);
}

.project__next {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: var(--space-1);
  margin-left: auto;
  text-align: right;

  @include hover {
    .project__next-title {
      gap: var(--space-4);
    }
  }
}

.project__next-label {
  @include eyebrow;
}

.project__next-title {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-semibold);
  letter-spacing: var(--letter-spacing-tight);
  transition: gap var(--duration-base) var(--ease-out);
}
</style>
