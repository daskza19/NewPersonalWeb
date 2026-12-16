<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <p class="credits">{{ t('footer.credits') }}</p>
</template>

<style scoped lang="scss">
.credits {
  padding: var(--space-5) var(--space-gutter);
  font-size: var(--font-size-xs);
  color: var(--color-muted);
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
