<script setup lang="ts">
import { pad } from '@/utils/math'

defineProps<{ index: number; total: number; category: string; title: string }>()
</script>

<template>
  <div class="meta-bar">
    <span class="meta-bar__number">{{ pad(index + 1) }}</span>
    <p class="meta-bar__center">
      <span>{{ category }}</span>
      <strong>{{ title }}</strong>
    </p>
    <span class="meta-bar__number">{{ pad(total) }}</span>
  </div>
</template>

<style scoped lang="scss">
.meta-bar {
  display: grid;
  grid-template-columns: 3rem minmax(0, 1fr) 3rem;
  align-items: center;
  gap: var(--space-3);
}

.meta-bar__number {
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
  font-variant-numeric: tabular-nums;

  &:last-child {
    text-align: right;
  }
}

.meta-bar__center {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: var(--font-size-2xs);
  line-height: var(--line-height-snug);
  letter-spacing: var(--letter-spacing-wide);
  text-transform: uppercase;
  text-align: center;
  color: var(--color-muted);

  strong {
    overflow: hidden;
    max-width: 100%;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}
</style>
