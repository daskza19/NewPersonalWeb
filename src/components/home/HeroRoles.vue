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

useInterval(() => {
  index.value = (index.value + 1) % roles.length
}, TIMINGS.heroRole)
</script>

<template>
  <p class="roles" :aria-label="t('hero.rolesLabel')">
    <span class="chip">
      <span class="chip__sizer" aria-hidden="true">
        <span v-for="item in roles" :key="item.key" class="chip__content">
          <span class="chip__icon" />
          {{ t(item.key) }}
        </span>
      </span>
      <VerticalSwap :swap-key="index" direction="down" tag="span" class="chip__swap">
        <span class="chip__content">
          <img :src="asset(role.icon)" alt="" class="chip__icon" draggable="false" />
          {{ t(role.key) }}
        </span>
      </VerticalSwap>
    </span>
  </p>
</template>

<style scoped lang="scss">
.chip {
  display: inline-grid;
  padding: var(--space-2) var(--space-5) var(--space-2) var(--space-2);
  border: 1px solid var(--color-glass-border);
  border-radius: var(--radius-pill);
  box-shadow: var(--shadow-soft);
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-medium);
  letter-spacing: var(--letter-spacing-snug);
  color: var(--color-ink);
  @include glass(var(--color-glass-strong));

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

.chip__swap {
  justify-items: start;
}

.chip__content {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  white-space: nowrap;
}

.chip__icon {
  width: 1.6em;
  height: 1.6em;
  flex-shrink: 0;
  border-radius: var(--radius-round);
  object-fit: cover;
}
</style>
