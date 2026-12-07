const defaultWidths = [480, 768, 1080, 1440, 1920]

export function unsplashUrl(id: string, width: number, quality = 72) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=${quality}`
}

export function unsplashSrcSet(id: string, widths: number[] = defaultWidths) {
  return widths.map((width) => `${unsplashUrl(id, width)} ${width}w`).join(', ')
}
