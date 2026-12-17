<script setup lang="ts">
import { computed } from 'vue'
import { type RouteLocationRaw, RouterLink } from 'vue-router'

const props = withDefaults(
  defineProps<{
    to?: RouteLocationRaw
    variant?: 'solid' | 'glass' | 'ghost' | 'tinted'
    size?: 'sm' | 'md' | 'chip'
    type?: 'button' | 'submit'
    disabled?: boolean
  }>(),
  { to: undefined, variant: 'solid', size: 'md', type: 'button', disabled: false },
)

const tag = computed(() => (props.to ? RouterLink : 'button'))
const attrs = computed(() =>
  props.to ? { to: props.to } : { type: props.type, disabled: props.disabled },
)
</script>

<template>
  <component
    :is="tag"
    v-bind="attrs"
    class="button"
    :class="[`button--${variant}`, `button--${size}`]"
  >
    <slot />
  </component>
</template>

<style scoped lang="scss">
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  border-radius: var(--radius-pill);
  font-weight: var(--font-weight-medium);
  letter-spacing: var(--letter-spacing-snug);
  white-space: nowrap;
  transition:
    background-color var(--duration-base) var(--ease-out),
    color var(--duration-base) var(--ease-out),
    transform var(--duration-base) var(--ease-out),
    opacity var(--duration-base) var(--ease-out);

  &:active {
    transform: scale(0.97);
  }

  &:disabled {
    opacity: 0.55;
    cursor: progress;
  }
}

.button--md {
  min-height: 3rem;
  padding: 0 var(--space-5);
  font-size: var(--font-size-sm);
}

.button--sm {
  min-height: 2.5rem;
  padding: 0 var(--space-4);
  font-size: var(--font-size-xs);
}

.button--chip {
  min-height: calc(2.4em + 2px);
  padding: 0 1em;
  gap: 0.55em;
  font-size: var(--font-size-role);
}

.button--solid {
  background: var(--color-ink);
  color: var(--color-bg);

  @include hover {
    background: var(--color-ink-soft);
  }
}

.button--glass {
  @include glass(var(--color-glass-strong));
  border: 1px solid var(--color-glass-border);
  box-shadow: var(--shadow-soft);

  @include hover {
    background: var(--color-surface);
  }
}

.button--tinted {
  @include tinted-glass(var(--button-tint, var(--color-surface)));

  @include hover {
    background: var(--button-tint, var(--color-surface));
  }
}

.button--ghost {
  border: 1px solid var(--color-line);

  @include hover {
    background: var(--color-glass);
  }
}
</style>
