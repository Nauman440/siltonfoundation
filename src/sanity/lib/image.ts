import { createImageUrlBuilder } from '@sanity/image-url'
import { dataset, projectId } from '../env'
import type { Img } from '@/lib/types'

const builder = createImageUrlBuilder({ projectId: projectId || 'missing-project-id', dataset })

/**
 * URL for an image field. Sanity images go through the Sanity image CDN
 * (resized, auto WebP/AVIF, hotspot-aware crop); bundled seed images are
 * served as-is from /public.
 */
export function imageUrl(img: Img | undefined | null, width?: number, height?: number): string | undefined {
  if (!img) return undefined
  if (img._localPath) return img._localPath
  if (!img.asset?._ref) return undefined
  let b = builder.image(img).auto('format').quality(85)
  if (width) b = b.width(width)
  if (height) b = b.height(height).fit('crop')
  return b.url()
}
