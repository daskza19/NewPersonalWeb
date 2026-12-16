<script setup lang="ts">
import { useI18n } from 'vue-i18n'

defineProps<{ columns: string[] }>()

const { t } = useI18n()
</script>

<template>
  <div class="columns">
    <p v-for="column in columns" :key="column" class="columns__item">{{ t(column) }}</p>
  </div>
</template>

<style scoped lang="scss">
.columns {
  display: grid;
  gap: var(--space-5);

  @include from(md) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--space-6);
  }
}

.columns__item {
  font-size: var(--font-size-sm);
  line-height: var(--line-height-normal);
  color: var(--color-ink-soft);
}
</style>
