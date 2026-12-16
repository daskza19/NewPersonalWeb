<script setup lang="ts">
import { computed } from 'vue'

import { parseRichText } from '@/utils/richText'

const props = withDefaults(defineProps<{ text: string; tag?: string }>(), { tag: 'p' })

const segments = computed(() => parseRichText(props.text))
</script>

<template>
  <component :is="tag">
    <template v-for="(segment, index) in segments" :key="index">
      <strong v-if="segment.style === 'bold'">{{ segment.text }}</strong>
      <em v-else-if="segment.style === 'emphasis'" class="emphasis">{{ segment.text }}</em>
      <template v-else>{{ segment.text }}</template>
    </template>
  </component>
</template>

<style scoped lang="scss">
.emphasis {
  font-family: var(--font-family-emphasis);
  font-size: calc(1em * var(--emphasis-scale));
  font-style: italic;
  font-weight: var(--font-weight-regular);
  line-height: 1;
  letter-spacing: 0;
  color: var(--color-ink);
}
</style>
