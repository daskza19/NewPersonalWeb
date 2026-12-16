<script setup lang="ts">
import { RouterView } from 'vue-router'

import PixelBackground from '@/components/layout/PixelBackground.vue'
import SiteHeader from '@/components/layout/SiteHeader.vue'
</script>

<template>
  <PixelBackground />
  <SiteHeader />
  <RouterView v-slot="{ Component, route }">
    <component :is="Component" :key="route.path" />
  </RouterView>
</template>
