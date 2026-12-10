import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import {
  faGraduationCap,
  faHeart,
  faHandHoldingHeart,
  faMusic,
  faUsers,
  faStar,
  faTrophy,
  faPlane,
  faTicket,
  faVideo,
  faGlobe,
} from '@fortawesome/free-solid-svg-icons'
import { faTiktok, faXTwitter } from '@fortawesome/free-brands-svg-icons'
import { originalIcons } from '@/lib/icons.generated'

const extraIcons: Record<string, IconDefinition> = {
  'graduation-cap': faGraduationCap,
  heart: faHeart,
  'hand-holding-heart': faHandHoldingHeart,
  music: faMusic,
  users: faUsers,
  star: faStar,
  trophy: faTrophy,
  plane: faPlane,
  ticket: faTicket,
  video: faVideo,
  website: faGlobe,
  tiktok: faTiktok,
  x: faXTwitter,
}

export function Icon({ name, className, title }: { name: string; className?: string; title?: string }) {
  const original = originalIcons[name]
  let viewBox: string
  let d: string
  if (original) {
    viewBox = original.viewBox
    d = original.d
  } else {
    const fa = extraIcons[name]
    if (!fa) return null
    const [w, h, , , path] = fa.icon
    viewBox = `0 0 ${w} ${h}`
    d = Array.isArray(path) ? path.join(' ') : path
  }
  return (
    <svg className={className} viewBox={viewBox} aria-hidden={title ? undefined : true} role={title ? 'img' : undefined} fill="currentColor">
      {title ? <title>{title}</title> : null}
      <path d={d} />
    </svg>
  )
}
