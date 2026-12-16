<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{ text: string; progress: number; tag?: string }>(), {
  tag: 'p',
})

const words = computed(() => props.text.split(/\s+/).filter(Boolean))
const painted = computed(() => Math.round(props.progress * words.value.length))
</script>

<template>
  <component :is="tag" class="paint" :aria-label="text">
    <template v-for="(word, index) in words" :key="`${index}-${word}`">
      <span class="paint__word" :class="{ 'is-painted': index < painted }" aria-hidden="true">{{
        word
      }}</span>
      {{ ' ' }}
    </template>
  </component>
</template>

<style scoped lang="scss">
.paint__word {
  display: inline-block;
  color: var(--color-faint);
  filter: blur(var(--blur-xs));
  transition:
    color var(--duration-slow) var(--ease-out),
    filter var(--duration-slow) var(--ease-out);

  &.is-painted {
    color: var(--color-ink);
    filter: none;
  }
}
</style>
