import type { SplitHeading as SplitHeadingValue } from '@/lib/types'

/** Black + gold two-tone heading (replaces the Elementor "dual header" widget). */
export function SplitHeading({
  value,
  as: Tag = 'h2',
  className,
  stacked = false,
}: {
  value?: SplitHeadingValue
  as?: 'h1' | 'h2' | 'h3'
  className?: string
  stacked?: boolean
}) {
  if (!value?.dark && !value?.accent) return null
  return (
    <Tag className={`split-heading${stacked ? ' split-heading--stacked' : ''}${className ? ` ${className}` : ''}`}>
      {value.dark ? <span className="split-heading__dark">{value.dark}</span> : null}
      {value.dark && value.accent && !stacked ? ' ' : null}
      {value.accent ? <span className="split-heading__accent">{value.accent}</span> : null}
    </Tag>
  )
}
