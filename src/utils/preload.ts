export const preloadImages = (urls: string[]) =>
  urls.forEach((url) => {
    const image = new Image()
    image.decoding = 'async'
    image.src = url
  })
