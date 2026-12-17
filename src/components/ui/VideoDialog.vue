<script setup lang="ts">
import { useTemplateRef, watch } from 'vue'

defineProps<{ src: string; title: string; closeLabel: string }>()

const open = defineModel<boolean>('open', { default: false })
const dialog = useTemplateRef<HTMLDialogElement>('dialog')

watch(open, (value) => {
  if (!dialog.value) return
  if (value && !dialog.value.open) dialog.value.showModal()
  if (!value && dialog.value.open) dialog.value.close()
})

const close = () => dialog.value?.close()
</script>

<template>
  <dialog ref="dialog" class="video" :aria-label="title" @close="open = false" @click.self="close">
    <iframe
      v-if="open"
      class="video__frame"
      :src="src"
      :title="title"
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      allowfullscreen
    />
    <button type="button" class="video__close" :aria-label="closeLabel" @click="close">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
    </button>
  </dialog>
</template>

<style scoped lang="scss">
.video {
  width: min(92vw, calc(80svh * 16 / 9));
  max-width: none;
  aspect-ratio: 16 / 9;
  padding: 0;
  border: 0;
  border-radius: var(--radius-md);
  background: var(--color-ink);
  box-shadow: var(--shadow-float);
  overflow: visible;

  &[open] {
    animation: video-in var(--duration-slow) var(--ease-out);
  }

  &::backdrop {
    background: color-mix(in srgb, var(--color-ink) 70%, transparent);
    backdrop-filter: blur(var(--blur-md));
  }
}

.video__frame {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
  border-radius: inherit;
}

.video__close {
  position: absolute;
  right: 0;
  bottom: calc(100% + var(--space-3));
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border: 1px solid var(--color-glass-border);
  border-radius: var(--radius-round);
  color: var(--color-ink);
  @include glass(var(--color-glass-strong));

  svg {
    width: 1.1rem;
    height: 1.1rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
  }

  @include hover {
    background: var(--color-surface);
  }
}

@keyframes video-in {
  from {
    opacity: 0;
    transform: translateY(var(--space-4)) scale(0.97);
  }
}
</style>
