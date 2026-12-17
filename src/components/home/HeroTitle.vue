<script setup lang="ts">
import { useId } from 'vue'
import { useI18n } from 'vue-i18n'

const LAYERS = ['sharp', 'mid', 'strong'] as const
const GRAIN = 0.22
const GRAIN_FREQUENCY = 0.85

const { t } = useI18n()
const grainId = `grain-${useId()}`
const speckle = (sign: 1 | -1, tone: 0 | 1) =>
  `0 0 0 0 ${tone}  0 0 0 0 ${tone}  0 0 0 0 ${tone}  ${sign * 2 * GRAIN} 0 0 0 ${-sign * GRAIN}`
</script>

<template>
  <div class="hero-title" aria-hidden="true" :style="{ '--grain': `url(#${grainId})` }">
    <svg class="hero-title__defs" width="0" height="0">
      <filter :id="grainId" color-interpolation-filters="sRGB">
        <feTurbulence
          type="fractalNoise"
          :baseFrequency="GRAIN_FREQUENCY"
          numOctaves="2"
          stitchTiles="stitch"
          result="noise"
        />
        <feColorMatrix in="noise" type="matrix" :values="speckle(1, 1)" result="light" />
        <feColorMatrix in="noise" type="matrix" :values="speckle(-1, 0)" result="dark" />
        <feComposite in="light" in2="SourceGraphic" operator="in" result="light-in" />
        <feComposite in="dark" in2="SourceGraphic" operator="in" result="dark-in" />
        <feMerge>
          <feMergeNode in="SourceGraphic" />
          <feMergeNode in="light-in" />
          <feMergeNode in="dark-in" />
        </feMerge>
      </filter>
    </svg>
    <span v-for="layer in LAYERS" :key="layer" class="hero-title__layer" :class="`is-${layer}`">
      <span class="hero-title__text">
        <span>{{ t('hero.titleTop') }}</span>
        <span>{{ t('hero.titleBottom') }}</span>
      </span>
    </span>
  </div>
</template>

<style scoped lang="scss">
@use 'sass:list';
@use 'sass:math';

$falloff: (
  0: 1,
  0.25: 0.84,
  0.5: 0.5,
  0.75: 0.16,
  1: 0,
);
$side-path: (14% 22%, 26% 16%, 22% 50%, 28% 84%, 12% 80%, 8% 50%);

@function orb($x, $y, $solid, $edge) {
  $stops: ();
  @each $t, $alpha in $falloff {
    $at: calc(#{$solid} + (#{$edge} - #{$solid}) * #{$t});
    $stops: list.append($stops, rgb(0 0 0 / #{$alpha}) $at, $separator: comma);
  }
  @return radial-gradient(circle #{$edge} at #{$x} #{$y}, $stops);
}

@function mirror($path) {
  $mirrored: ();
  @each $x, $y in $path {
    $mirrored: list.append($mirrored, (100% - $x) $y, $separator: comma);
  }
  @return $mirrored;
}

@mixin orbit($name, $x, $y, $path, $offset) {
  $count: list.length($path);
  @keyframes #{$name} {
    @for $step from 0 through $count {
      $point: list.nth($path, ($step + $offset) % $count + 1);
      #{math.percentage(math.div($step, $count))} {
        #{$x}: list.nth($point, 1);
        #{$y}: list.nth($point, 2);
      }
    }
  }
}

@each $name, $initial in (orb-a-x: 14%, orb-a-y: 22%, orb-b-x: 72%, orb-b-y: 84%) {
  @property --#{$name} {
    syntax: '<percentage>';
    inherits: true;
    initial-value: $initial;
  }
}

@include orbit(orb-a, --orb-a-x, --orb-a-y, $side-path, 0);
@include orbit(orb-b, --orb-b-x, --orb-b-y, mirror($side-path), 3);

.hero-title {
  --bleed: 0.2em;
  --a-edge: var(--hero-orb-size);
  --a-mid: calc(var(--a-edge) * 0.6);
  --a-core: calc(var(--a-edge) * 0.25);
  --b-edge: calc(var(--hero-orb-size) * 0.85);
  --b-mid: calc(var(--b-edge) * 0.6);
  --b-core: calc(var(--b-edge) * 0.25);
  --orb-a-outer: #{orb(var(--orb-a-x), var(--orb-a-y), var(--a-mid), var(--a-edge))};
  --orb-a-inner: #{orb(var(--orb-a-x), var(--orb-a-y), var(--a-core), var(--a-mid))};
  --orb-b-outer: #{orb(var(--orb-b-x), var(--orb-b-y), var(--b-mid), var(--b-edge))};
  --orb-b-inner: #{orb(var(--orb-b-x), var(--orb-b-y), var(--b-core), var(--b-mid))};

  display: grid;
  isolation: isolate;
  font-size: var(--font-size-hero);
  font-weight: var(--font-weight-bold);
  font-style: italic;
  line-height: var(--line-height-none);
  letter-spacing: var(--letter-spacing-tighter);
  user-select: none;
  animation:
    orb-a var(--hero-orb-duration) linear infinite,
    orb-b calc(var(--hero-orb-duration) * 1.3) linear infinite;
}

.hero-title__defs {
  position: absolute;
}

.hero-title__layer {
  grid-area: 1 / 1;
  margin: calc(var(--bleed) * -1);
}

.hero-title__text {
  --aberration: drop-shadow(calc(var(--shift, 0) * -1) 0 var(--hero-aberration-pink))
    drop-shadow(var(--shift, 0) 0 var(--hero-aberration-green));

  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--bleed);
}

.is-sharp {
  mask-image: linear-gradient(#000, #000), var(--orb-a-outer), var(--orb-b-outer);
  mask-composite: subtract, add;
}

.is-mid {
  mix-blend-mode: plus-lighter;
  mask-image: var(--orb-a-outer), var(--orb-b-outer);
  mask-composite: add;

  .hero-title__text {
    --shift: calc(var(--hero-aberration-offset) * 0.5);

    filter: var(--aberration) blur(calc(var(--hero-orb-blur) * 0.4)) var(--grain);
    mask-image: linear-gradient(#000, #000), var(--orb-a-inner), var(--orb-b-inner);
    mask-composite: subtract, add;
  }
}

.is-strong {
  mix-blend-mode: plus-lighter;
  mask-image: var(--orb-a-inner), var(--orb-b-inner);
  mask-composite: add;

  .hero-title__text {
    --shift: var(--hero-aberration-offset);

    filter: var(--aberration) blur(var(--hero-orb-blur)) var(--grain);
  }
}
</style>
