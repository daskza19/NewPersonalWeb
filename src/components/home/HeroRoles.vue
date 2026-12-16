<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'

import VerticalSwap from '@/components/ui/VerticalSwap.vue'
import { useInterval } from '@/composables/useInterval'
import { TIMINGS } from '@/config/sections'
import { roles } from '@/data'
import { asset } from '@/utils/asset'

const { t } = useI18n()

const index = ref(0)
const role = computed(() => roles[index.value] ?? roles[0]!)
const iconStyle = computed(() => ({ '--role-icon': `url("${asset(role.value.icon)}")` }))

useInterval(() => {
  index.value = (index.value + 1) % roles.length
}, TIMINGS.heroRole)
</script>

<template>
  <p class="roles" :aria-label="t('hero.rolesLabel')">
    <span class="chip" :style="{ '--role-color': role.color }">
      <span class="chip__sizer" aria-hidden="true">
        <span v-for="item in roles" :key="item.key" class="chip__content">
          <span class="chip__icon" />
          <span class="chip__label">{{ t(item.key) }}</span>
        </span>
      </span>
      <VerticalSwap :swap-key="index" direction="down" tag="span">
        <span class="chip__content">
          <span class="chip__icon" :style="iconStyle" />
          <span class="chip__label">{{ t(role.key) }}</span>
        </span>
      </VerticalSwap>
    </span>
  </p>
</template>

<style scoped lang="scss">
.chip {
  --role-ink: var(--color-ink);
  --swap-ease: var(--ease-bounce);

  display: inline-grid;
  padding: 0.35em 1em 0.35em 0.35em;
  border: 1px solid var(--color-glass-border);
  border-radius: var(--radius-pill);
  box-shadow: var(--shadow-soft);
  font-size: var(--font-size-role);
  font-weight: var(--font-weight-medium);
  letter-spacing: var(--letter-spacing-snug);
  color: var(--role-ink);
  transition:
    background-color var(--duration-slow) var(--ease-out),
    color var(--duration-slow) var(--ease-out);
  @include glass(
    color-mix(
      in srgb,
      var(--role-color, var(--color-surface)) var(--role-chip-opacity),
      transparent
    )
  );

  @supports (color: oklch(from red l c h)) {
    --role-ink: oklch(
      from var(--role-color, var(--color-ink)) var(--role-ink-lightness)
        calc(c * var(--role-ink-chroma)) h
    );
  }

  > * {
    grid-area: 1 / 1;
  }
}

.chip__sizer {
  display: grid;
  visibility: hidden;

  > * {
    grid-area: 1 / 1;
  }
}

.chip__content {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 0.55em;
  white-space: nowrap;
}

.chip__label {
  line-height: 1;
  text-align: center;
  text-box: trim-both cap alphabetic;
}

.chip__icon {
  position: relative;
  width: 1.7em;
  height: 1.7em;
  background-color: currentColor;
  mask: var(--role-icon) center / contain no-repeat;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background-color: var(--role-color);
    mask: var(--role-icon) center / contain no-repeat luminance;
  }
}
</style>
