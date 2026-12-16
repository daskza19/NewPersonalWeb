export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))

export const pad = (value: number) => String(value).padStart(2, '0')
