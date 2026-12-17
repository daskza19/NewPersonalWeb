<script setup lang="ts">
import { computed } from 'vue'

import RichText from '@/components/ui/RichText.vue'
import { PROJECT_TEXT } from '@/config/sections'

const props = defineProps<{ text: string }>()

const paragraphs = computed(() =>
  props.text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean),
)
const columns = computed(() => Math.min(paragraphs.value.length, PROJECT_TEXT.maxColumns))
</script>

<template>
  <div class="text" :style="{ '--text-columns': columns }">
    <RichText
      v-for="(paragraph, index) in paragraphs"
      :key="index"
      :text="paragraph"
      class="text__paragraph"
    />
  </div>
</template>

<style scoped lang="scss">
.text {
  --text-gap: var(--space-6);

  display: grid;
  align-content: start;
  row-gap: 0.9em;
  font-size: var(--text-size, var(--font-size-sm));
  line-height: var(--line-height-normal);
  color: var(--color-ink-soft);

  @include from(md) {
    grid-template-columns: repeat(var(--text-columns), minmax(0, 1fr));
    column-gap: var(--text-gap);
  }
}

.text__paragraph {
  text-wrap: pretty;
}
</style>
