import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useRef, type KeyboardEvent, type TouchEvent } from 'react'
import { galleryCategories } from '../../config/gallery'
import { unsplashSrcSet, unsplashUrl } from '../../lib/images'
import type { GalleryItem } from '../../types'

type LightboxProps = {
  items: GalleryItem[]
  index: number | null
  onChange: (index: number | null) => void
}

export function Lightbox({ items, index, onChange }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const touchStart = useRef<number | null>(null)
  const item = index === null ? null : items[index]

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (index !== null && !dialog.open) dialog.showModal()
    if (index === null && dialog.open) dialog.close()
  }, [index])

  const step = (direction: 1 | -1) => {
    if (index === null) return
    onChange((index + direction + items.length) % items.length)
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') step(1)
    if (event.key === 'ArrowLeft') step(-1)
  }

  const onTouchEnd = (event: TouchEvent) => {
    if (touchStart.current === null) return
    const delta = event.changedTouches[0].clientX - touchStart.current
    if (Math.abs(delta) > 50) step(delta < 0 ? 1 : -1)
    touchStart.current = null
  }

  const controlClass =
    'grid size-12 place-items-center border border-paper/20 bg-night/70 text-paper backdrop-blur transition-colors hover:border-gold hover:text-gold-soft'

  return (
    <dialog
      ref={dialogRef}
      aria-label="Преглед на снимка"
      onClose={() => onChange(null)}
      onKeyDown={onKeyDown}
      onClick={(event) => event.target === event.currentTarget && onChange(null)}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-paper"
    >
      {item && index !== null && (
        <div
          className="flex h-full flex-col"
          onTouchStart={(event) => (touchStart.current = event.touches[0].clientX)}
          onTouchEnd={onTouchEnd}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-8">
            <p className="text-sm text-mist" aria-live="polite">
              {index + 1} / {items.length}
            </p>
            <button type="button" onClick={() => onChange(null)} aria-label="Затвори" className={controlClass}>
              <X className="size-5" />
            </button>
          </div>

          <figure
            className="flex min-h-0 flex-1 flex-col items-center justify-center px-4 sm:px-24"
            onClick={(event) => event.target === event.currentTarget && onChange(null)}
          >
            <img
              key={item.image.id}
              src={unsplashUrl(item.image.id, 1920, 80)}
              srcSet={unsplashSrcSet(item.image.id, [768, 1080, 1440, 1920, 2560])}
              sizes="(min-width: 640px) calc(100vw - 12rem), 100vw"
              alt={item.image.alt}
              className="max-h-[calc(100dvh-11rem)] w-auto max-w-full animate-rise object-contain [animation-duration:0.5s]"
            />
            <figcaption className="mt-4 text-center">
              <span className="block text-paper">{item.caption}</span>
              <span className="mt-1 block text-sm text-mist">{galleryCategories[item.category]}</span>
            </figcaption>
          </figure>

          <div className="flex justify-center gap-3 py-5 sm:pointer-events-none sm:absolute sm:inset-x-6 sm:top-1/2 sm:-translate-y-1/2 sm:justify-between sm:py-0">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Предишна снимка"
              className={`${controlClass} sm:pointer-events-auto`}
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Следваща снимка"
              className={`${controlClass} sm:pointer-events-auto`}
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  )
}
