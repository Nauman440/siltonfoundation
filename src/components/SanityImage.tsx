import { imageUrl } from '@/sanity/lib/image'
import type { Img } from '@/lib/types'

/**
 * Plain <img> on purpose: Sanity's image CDN already resizes and serves
 * modern formats, so next/image would only add a second optimisation pass.
 */
export function SanityImage({
  image,
  width,
  height,
  alt,
  className,
  priority = false,
}: {
  image?: Img
  width?: number
  height?: number
  alt?: string
  className?: string
  priority?: boolean
}) {
  const src = imageUrl(image, width, height)
  if (!src) return null
  const src2x = image?._localPath ? undefined : imageUrl(image, width ? width * 2 : undefined, height ? height * 2 : undefined)
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      srcSet={src2x ? `${src} 1x, ${src2x} 2x` : undefined}
      alt={alt ?? image?.alt ?? ''}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
    />
  )
}
