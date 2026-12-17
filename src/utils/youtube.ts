const VIDEO_ID = /^[\w-]{11}$/

export const youtubeId = (value: string): string => {
  if (VIDEO_ID.test(value)) return value
  try {
    const url = new URL(value)
    const candidate = url.hostname.endsWith('youtu.be')
      ? url.pathname.slice(1)
      : (url.searchParams.get('v') ?? url.pathname.split('/').filter(Boolean).pop() ?? '')
    return VIDEO_ID.test(candidate) ? candidate : ''
  } catch {
    return ''
  }
}

export const youtubeEmbed = (value: string): string => {
  const id = youtubeId(value)
  return id ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0` : ''
}
