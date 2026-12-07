import { useState } from 'react'
import { unsplashSrcSet, unsplashUrl } from '../../lib/images'
import type { ImageAsset } from '../../types'
import { LogoMark } from './Logo'

type PhotoProps = {
  image: ImageAsset
  sizes: string
  className?: string
  widths?: number[]
  priority?: boolean
}

export function Photo({ image, sizes, className = '', widths, priority = false }: PhotoProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div role="img" aria-label={image.alt} className={`grid place-items-center bg-graphite ${className}`}>
        <LogoMark className="size-10 opacity-40" />
      </div>
    )
  }

  return (
    <img
      src={unsplashUrl(image.id, 1080)}
      srcSet={unsplashSrcSet(image.id, widths)}
      sizes={sizes}
      alt={image.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setFailed(true)}
      style={image.position ? { objectPosition: image.position } : undefined}
      className={`object-cover ${className}`}
    />
  )
}
