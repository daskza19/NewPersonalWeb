export const preloadImages = (urls: string[]) =>
  urls.forEach((url) => {
    const image = new Image()
    image.decoding = 'async'
    image.src = url
  })

export const loadImageRatio = async (url: string) => {
  const image = new Image()
  image.src = url
  await image.decode()
  return image.naturalWidth / image.naturalHeight
}
