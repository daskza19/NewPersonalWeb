<script setup lang="ts">
defineProps<{ logos: string[] }>()

const COPIES = 4
</script>

<template>
  <div class="marquee" aria-hidden="true">
    <div class="marquee__track">
      <template v-for="copy in COPIES" :key="copy">
        <img
          v-for="logo in logos"
          :key="`${copy}-${logo}`"
          :src="logo"
          alt=""
          class="marquee__logo"
          loading="lazy"
          draggable="false"
        />
      </template>
    </div>
  </div>
</template>

<style scoped lang="scss">
.marquee {
  width: 100%;
  overflow: hidden;
  mask-image: linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent);
}

.marquee__track {
  display: flex;
  width: max-content;
  animation: marquee 40s linear infinite;
}

.marquee__logo {
  height: 2.75rem;
  width: auto;
  margin-inline-end: var(--space-6);
  border-radius: var(--radius-md);
  user-select: none;

  @include from(md) {
    height: 3.5rem;
    margin-inline-end: var(--space-7);
  }
}

@keyframes marquee {
  to {
    transform: translateX(-50%);
  }
}
</style>
