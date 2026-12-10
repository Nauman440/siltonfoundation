import { Icon } from './Icon'
import type { SocialLink } from '@/lib/types'

const labels: Record<string, string> = { facebook: 'Facebook', instagram: 'Instagram', youtube: 'YouTube', tiktok: 'TikTok', x: 'X', website: 'Website' }

export function SocialIcons({ links, className }: { links?: SocialLink[]; className?: string }) {
  if (!links?.length) return null
  return (
    <ul className={`social-icons ${className ?? ''}`}>
      {links.map((l) => (
        <li key={l._key ?? l.url}>
          <a href={l.url} target="_blank" rel="noopener noreferrer" aria-label={labels[l.platform] ?? l.platform}>
            <Icon name={l.platform} />
          </a>
        </li>
      ))}
    </ul>
  )
}
