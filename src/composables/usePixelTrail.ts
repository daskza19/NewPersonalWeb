import { type MaybeRefOrGetter, onBeforeUnmount, onMounted, toValue, watch } from 'vue'

import { createNoiseField } from '@/utils/noiseField'
import { createPatternSprites, patternFor, type PatternSprites } from '@/utils/pixelPatterns'

interface PixelTokens {
  size: number
  gap: number
  noise: string
  trail: string
  radius: number
  lifetime: number
  density: number
  driftAmount: number
  driftFade: number
}

interface Point {
  x: number
  y: number
}

const TRAIL_ALPHA = { min: 0.12, range: 0.16 }
const NOISE_ALPHA = { min: 0.07, range: 0.04 }
const NOISE_MAX_LEVEL = 0.79
const GRID_ALPHA = 0.022
const SPARKLE_EVERY = 240
const DRIFT_FRAME = 66

const DEFAULT_TOKENS: PixelTokens = {
  size: 14,
  gap: 1,
  noise: '18 18 18',
  trail: '18 18 18',
  radius: 2.6,
  lifetime: 900,
  density: 0.14,
  driftAmount: 0.004,
  driftFade: 2000,
}

const toNumber = (raw: string, fallback: number) => {
  const value = parseFloat(raw)
  return Number.isFinite(value) ? value : fallback
}

const toMs = (raw: string, fallback: number) =>
  toNumber(raw, fallback) * (/\ds$/.test(raw) ? 1000 : 1)

const toFraction = (raw: string, fallback: number) => toNumber(raw, fallback * 100) / 100

const readTokens = (): PixelTokens => {
  const styles = getComputedStyle(document.documentElement)
  const read = (name: string) => styles.getPropertyValue(name).trim()
  const base = DEFAULT_TOKENS
  return {
    size: toNumber(read('--pixel-size'), 0) || base.size,
    gap: toNumber(read('--pixel-gap'), base.gap),
    noise: read('--pixel-noise-rgb') || base.noise,
    trail: read('--pixel-trail-rgb') || base.trail,
    radius: toNumber(read('--pixel-trail-radius'), base.radius),
    lifetime: toMs(read('--pixel-trail-lifetime'), base.lifetime),
    density: toFraction(read('--pixel-noise-density'), base.density),
    driftAmount: toFraction(read('--pixel-drift-amount'), base.driftAmount),
    driftFade: toMs(read('--pixel-drift-fade'), base.driftFade),
  }
}

export function usePixelTrail(
  canvasTarget: MaybeRefOrGetter<HTMLCanvasElement | null>,
  enabled: MaybeRefOrGetter<boolean>,
) {
  const energy = new Map<number, number>()
  let canvas: HTMLCanvasElement | null = null
  let context: CanvasRenderingContext2D | null = null
  let grid: HTMLCanvasElement | null = null
  let field: ReturnType<typeof createNoiseField> | null = null
  let trailSprites: PatternSprites | null = null
  let tokens = DEFAULT_TOKENS
  let cols = 0
  let rows = 0
  let width = 0
  let height = 0
  let dpr = 1
  let changeBudget = 0
  let frame = 0
  let lastTime = 0
  let pointer: Point | null = null
  let sparkleTimer: ReturnType<typeof setInterval> | undefined
  let driftTimer: ReturnType<typeof setInterval> | undefined
  let observer: ResizeObserver | undefined

  const paintGrid = () => {
    grid = document.createElement('canvas')
    grid.width = Math.round(width * dpr)
    grid.height = Math.round(height * dpr)
    const painter = grid.getContext('2d')
    if (!painter) return
    painter.scale(dpr, dpr)
    const inner = tokens.size - tokens.gap
    painter.fillStyle = `rgb(${tokens.noise} / ${GRID_ALPHA})`
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++)
        painter.fillRect(x * tokens.size, y * tokens.size, inner, inner)
    }
  }

  const createField = () => {
    field = createNoiseField({
      cols,
      rows,
      dpr,
      size: tokens.size,
      gap: tokens.gap,
      sprites: createPatternSprites(tokens.size - tokens.gap, dpr, tokens.noise),
      density: tokens.density,
      maxLevel: NOISE_MAX_LEVEL,
      alpha: NOISE_ALPHA,
    })
  }

  const draw = () => {
    if (!context || !grid) return
    context.clearRect(0, 0, width, height)
    context.drawImage(grid, 0, 0, width, height)
    if (field) context.drawImage(field.canvas, 0, 0, cols * tokens.size, rows * tokens.size)
    const inner = tokens.size - tokens.gap
    const sprites = trailSprites
    if (!sprites) return
    energy.forEach((value, key) => {
      const x = key % cols
      const y = Math.floor(key / cols)
      context!.globalAlpha = TRAIL_ALPHA.min + value * TRAIL_ALPHA.range
      context!.drawImage(sprites[patternFor(value)], x * tokens.size, y * tokens.size, inner, inner)
    })
    context.globalAlpha = 1
  }

  const tick = (time: number) => {
    const delta = lastTime ? Math.min(time - lastTime, 100) : 16
    lastTime = time
    const decay = delta / tokens.lifetime
    energy.forEach((value, key) => {
      if (value - decay <= 0) energy.delete(key)
      else energy.set(key, value - decay)
    })
    draw()
    frame = energy.size > 0 ? requestAnimationFrame(tick) : 0
    if (!frame) lastTime = 0
  }

  const wake = () => {
    if (!frame) frame = requestAnimationFrame(tick)
  }

  const light = (x: number, y: number, value: number) => {
    if (x < 0 || y < 0 || x >= cols || y >= rows) return
    const key = y * cols + x
    energy.set(key, Math.min(1, Math.max(energy.get(key) ?? 0, value)))
  }

  const stamp = ({ x, y }: Point) => {
    const cx = x / tokens.size
    const cy = y / tokens.size
    const radius = tokens.radius
    for (let row = Math.floor(cy - radius); row <= Math.ceil(cy + radius); row++) {
      for (let col = Math.floor(cx - radius); col <= Math.ceil(cx + radius); col++) {
        const distance = Math.hypot(col + 0.5 - cx, row + 0.5 - cy) / radius
        if (distance > 1 || Math.random() < distance * 0.55) continue
        light(col, row, 1 - distance * 0.6)
      }
    }
  }

  const trace = (next: Point) => {
    if (!toValue(enabled)) return
    const from = pointer ?? next
    const steps = Math.max(1, Math.ceil(Math.hypot(next.x - from.x, next.y - from.y) / tokens.size))
    for (let step = 1; step <= steps; step++) {
      const t = step / steps
      stamp({ x: from.x + (next.x - from.x) * t, y: from.y + (next.y - from.y) * t })
    }
    pointer = next
    wake()
  }

  const sparkle = () => {
    if (document.hidden || !cols) return
    light(
      Math.floor(Math.random() * cols),
      Math.floor(Math.random() * rows),
      0.35 + Math.random() * 0.4,
    )
    wake()
  }

  const patchCell = (index: number) => {
    if (!context || !grid || !field) return
    const size = tokens.size
    const x = (index % cols) * size
    const y = Math.floor(index / cols) * size
    const source = [x * dpr, y * dpr, size * dpr, size * dpr] as const
    context.clearRect(x, y, size, size)
    context.drawImage(grid, ...source, x, y, size, size)
    context.drawImage(field.canvas, ...source, x, y, size, size)
  }

  const driftFrame = () => {
    if (document.hidden || !field) return
    changeBudget += cols * rows * tokens.driftAmount * (DRIFT_FRAME / 1000)
    const changes = Math.floor(changeBudget)
    changeBudget -= changes
    field.drift(changes)
    const changed = field.advance(DRIFT_FRAME / Math.max(tokens.driftFade, DRIFT_FRAME))
    if (!frame) changed.forEach(patchCell)
  }

  const resize = () => {
    if (!canvas) return
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    tokens = readTokens()
    width = canvas.clientWidth
    height = canvas.clientHeight
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    context = canvas.getContext('2d')
    context?.setTransform(dpr, 0, 0, dpr, 0, 0)
    cols = Math.ceil(width / tokens.size)
    rows = Math.ceil(height / tokens.size)
    energy.clear()
    trailSprites = createPatternSprites(tokens.size - tokens.gap, dpr, tokens.trail)
    paintGrid()
    createField()
    draw()
  }

  const onPointerMove = (event: PointerEvent) => trace({ x: event.clientX, y: event.clientY })
  const onTouchMove = (event: TouchEvent) => {
    const touch = event.touches[0]
    if (touch) trace({ x: touch.clientX, y: touch.clientY })
  }
  const release = () => {
    pointer = null
  }

  const toggleAmbient = (active: boolean) => {
    clearInterval(sparkleTimer)
    clearInterval(driftTimer)
    if (!active) return
    sparkleTimer = setInterval(sparkle, SPARKLE_EVERY)
    driftTimer = setInterval(driftFrame, DRIFT_FRAME)
  }

  onMounted(() => {
    canvas = toValue(canvasTarget)
    if (!canvas) return
    observer = new ResizeObserver(resize)
    observer.observe(canvas)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('touchend', release)
    document.documentElement.addEventListener('pointerleave', release)
    toggleAmbient(toValue(enabled))
  })

  watch(() => toValue(enabled), toggleAmbient)

  onBeforeUnmount(() => {
    observer?.disconnect()
    window.removeEventListener('pointermove', onPointerMove)
    window.removeEventListener('touchmove', onTouchMove)
    window.removeEventListener('touchend', release)
    document.documentElement.removeEventListener('pointerleave', release)
    toggleAmbient(false)
    cancelAnimationFrame(frame)
  })
}
