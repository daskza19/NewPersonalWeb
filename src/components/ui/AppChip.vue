<script setup lang="ts">
withDefaults(defineProps<{ color?: string; tag?: string }>(), { color: undefined, tag: 'span' })
</script>

<template>
  <component :is="tag" class="chip" :style="color ? { '--chip-color': color } : undefined">
    <slot />
  </component>
</template>

<style scoped lang="scss">
.chip {
  display: inline-flex;
  align-items: center;
  gap: 0.55em;
  width: fit-content;
  min-height: calc(2.4em + 2px);
  padding: 0 1em;
  border-radius: var(--radius-pill);
  font-size: var(--font-size-role);
  font-weight: var(--font-weight-medium);
  letter-spacing: var(--letter-spacing-snug);
  white-space: nowrap;
  transition:
    background-color var(--duration-slow) var(--ease-out),
    color var(--duration-slow) var(--ease-out);
  @include tinted-glass(var(--chip-color, var(--color-surface)));
}
</style>
