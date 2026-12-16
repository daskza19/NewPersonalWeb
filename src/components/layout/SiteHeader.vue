<script setup lang="ts">
import LanguageSwitcher from '@/components/layout/LanguageSwitcher.vue'
</script>

<template>
  <header class="header">
    <LanguageSwitcher />
  </header>
</template>

<style scoped lang="scss">
.header {
  position: fixed;
  inset: 0 0 auto;
  z-index: var(--z-header);
  display: flex;
  align-items: center;
  justify-content: flex-end;
  height: var(--header-height);
  padding: 0 var(--space-gutter);
  pointer-events: none;

  &::before {
    content: '';
    position: absolute;
    inset: 0 0 -60%;
    z-index: -1;
    backdrop-filter: blur(var(--blur-md));
    -webkit-backdrop-filter: blur(var(--blur-md));
    background: linear-gradient(to bottom, var(--color-bg-veil), transparent);
    mask-image: linear-gradient(to bottom, #000 40%, transparent);
  }

  > * {
    pointer-events: auto;
  }
}
</style>
