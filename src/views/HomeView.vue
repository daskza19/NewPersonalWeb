<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import AboutSection from '@/components/home/AboutSection.vue'
import ContactSection from '@/components/home/ContactSection.vue'
import HeroSection from '@/components/home/HeroSection.vue'
import ProjectsSection from '@/components/home/ProjectsSection.vue'
import TimelineSection from '@/components/home/TimelineSection.vue'
import SectionRuler from '@/components/layout/SectionRuler.vue'
import { usePageTitle } from '@/composables/usePageTitle'
import { HOME_SECTIONS } from '@/config/sections'

const { t } = useI18n()

usePageTitle(() => t('meta.title'))
</script>

<template>
  <main class="page">
    <HeroSection />
    <AboutSection />
    <TimelineSection />
    <ProjectsSection />
    <ContactSection />
    <SectionRuler :sections="HOME_SECTIONS" />
  </main>
</template>
