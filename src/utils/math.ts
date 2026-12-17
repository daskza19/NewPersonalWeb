export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))

export const pad = (value: number) => String(value).padStart(2, '0')

export const random = (min: number, max: number) => min + Math.random() * (max - min)

export const shuffle = <T>(items: readonly T[]) =>
  items
    .map((item) => ({ item, key: Math.random() }))
    .sort((a, b) => a.key - b.key)
    .map(({ item }) => item)
