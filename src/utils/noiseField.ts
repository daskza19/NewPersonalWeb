import { patternFor, type PatternSprites } from '@/utils/pixelPatterns'

interface Fade {
  from: number
  to: number
  progress: number
}

export interface NoiseFieldOptions {
  cols: number
  rows: number
  size: number
  gap: number
  dpr: number
  sprites: PatternSprites
  density: number
  maxLevel: number
  alpha: { min: number; range: number }
}

const EMPTY = -1
const MAX_ATTEMPTS = 12

const isVisibleChange = (from: number, to: number) =>
  from === EMPTY || to === EMPTY ? from !== to : patternFor(from) !== patternFor(to)

const hash = (x: number, y: number) => {
  const seed = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return seed - Math.floor(seed)
}

export function createNoiseField(options: NoiseFieldOptions) {
  const { cols, rows, size, gap, dpr, sprites, density, maxLevel, alpha } = options
  const inner = size - gap
  const levels = new Float32Array(cols * rows)
  const fading = new Map<number, Fade>()
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(cols * size * dpr)
  canvas.height = Math.round(rows * size * dpr)
  const painter = canvas.getContext('2d')
  painter?.scale(dpr, dpr)

  const levelFrom = (seed: number) => (seed < density ? (seed / density) * maxLevel : EMPTY)

  const stamp = (index: number, level: number, weight: number) => {
    if (!painter || level === EMPTY || weight <= 0) return
    painter.globalAlpha = (alpha.min + level * alpha.range) * weight
    painter.drawImage(
      sprites[patternFor(level)],
      (index % cols) * size,
      Math.floor(index / cols) * size,
      inner,
      inner,
    )
    painter.globalAlpha = 1
  }

  const paintCell = (index: number) => {
    painter?.clearRect((index % cols) * size, Math.floor(index / cols) * size, size, size)
    const fade = fading.get(index)
    if (!fade) return stamp(index, levels[index] ?? EMPTY, 1)
    stamp(index, fade.from, 1 - fade.progress)
    stamp(index, fade.to, fade.progress)
  }

  const drift = (changes: number) => {
    for (let change = 0; change < changes; change++) {
      for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
        const index = Math.floor(Math.random() * levels.length)
        const from = levels[index] ?? EMPTY
        const to = levelFrom(Math.random())
        if (fading.has(index) || !isVisibleChange(from, to)) continue
        fading.set(index, { from, to, progress: 0 })
        break
      }
    }
  }

  const advance = (step: number) => {
    const changed: number[] = []
    fading.forEach((fade, index) => {
      fade.progress = Math.min(1, fade.progress + step)
      if (fade.progress >= 1) {
        levels[index] = fade.to
        fading.delete(index)
      }
      paintCell(index)
      changed.push(index)
    })
    return changed
  }

  levels.forEach((_, index) => {
    levels[index] = levelFrom(hash(index % cols, Math.floor(index / cols)))
    paintCell(index)
  })

  return { canvas, drift, advance }
}
