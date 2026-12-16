<script setup lang="ts">
withDefaults(
  defineProps<{
    swapKey: string | number
    direction?: 'up' | 'down'
    tag?: string
  }>(),
  { direction: 'up', tag: 'div' },
)
</script>

<template>
  <component :is="tag" class="swap" :class="`swap--${direction}`">
    <Transition name="swap">
      <component :is="tag" :key="swapKey" class="swap__item">
        <slot />
      </component>
    </Transition>
  </component>
</template>

<style scoped lang="scss">
.swap {
  display: grid;
  overflow-x: visible;
  overflow-y: clip;
  vertical-align: bottom;
}

.swap__item {
  display: block;
  grid-area: 1 / 1;
}

.swap-enter-active,
.swap-leave-active {
  transition:
    transform var(--duration-slow) var(--swap-ease, var(--ease-out)),
    opacity var(--duration-slow) var(--swap-ease, var(--ease-out)),
    filter var(--duration-slow) var(--swap-ease, var(--ease-out));
}

.swap-enter-from,
.swap-leave-to {
  opacity: 0;
  filter: blur(var(--blur-sm));
}

.swap--down {
  .swap-enter-from {
    transform: translateY(-100%);
  }

  .swap-leave-to {
    transform: translateY(100%);
  }
}

.swap--up {
  .swap-enter-from {
    transform: translateY(100%);
  }

  .swap-leave-to {
    transform: translateY(-100%);
  }
}
</style>
