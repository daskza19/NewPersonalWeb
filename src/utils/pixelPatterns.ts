export const PIXEL_PATTERNS = ['dot', 'slash', 'lines', 'cross', 'fill'] as const

export type PixelPattern = (typeof PIXEL_PATTERNS)[number]
export type PatternSprites = Record<PixelPattern, HTMLCanvasElement>

export const patternFor = (level: number): PixelPattern => {
  const index = Math.floor(level * PIXEL_PATTERNS.length)
  return PIXEL_PATTERNS[Math.min(PIXEL_PATTERNS.length - 1, Math.max(0, index))]!
}

const line = (painter: CanvasRenderingContext2D, from: [number, number], to: [number, number]) => {
  painter.moveTo(...from)
  painter.lineTo(...to)
}

const paint = (painter: CanvasRenderingContext2D, pattern: PixelPattern, size: number) => {
  const edge = 1.5
  const far = size - edge
  painter.beginPath()
  switch (pattern) {
    case 'dot': {
      const dot = Math.max(2, Math.round(size * 0.24))
      painter.fillRect((size - dot) / 2, (size - dot) / 2, dot, dot)
      return
    }
    case 'slash':
      line(painter, [edge, far], [far, edge])
      break
    case 'lines':
      line(painter, [edge, size * 0.33], [far, size * 0.33])
      line(painter, [edge, size * 0.67], [far, size * 0.67])
      break
    case 'cross':
      line(painter, [edge, far], [far, edge])
      line(painter, [edge, edge], [far, far])
      break
    case 'fill':
      painter.fillRect(0, 0, size, size)
      return
  }
  painter.stroke()
}

export function createPatternSprites(size: number, dpr: number, rgb: string): PatternSprites {
  const entries = PIXEL_PATTERNS.map((pattern) => {
    const sprite = document.createElement('canvas')
    sprite.width = Math.ceil(size * dpr)
    sprite.height = Math.ceil(size * dpr)
    const painter = sprite.getContext('2d')
    if (painter) {
      painter.scale(dpr, dpr)
      painter.fillStyle = `rgb(${rgb})`
      painter.strokeStyle = `rgb(${rgb})`
      painter.lineWidth = 1
      paint(painter, pattern, size)
    }
    return [pattern, sprite] as const
  })
  return Object.fromEntries(entries) as PatternSprites
}
