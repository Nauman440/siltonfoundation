import type { SplitHeading } from '@/lib/types'

/** Centered page title with the short gold rule underneath. */
export function PageTitle({ title, size = 'lg', ruleWidth }: { title?: string | SplitHeading; size?: 'md' | 'lg' | 'xl'; ruleWidth?: number }) {
  const value: SplitHeading = typeof title === 'string' ? { dark: title } : title ?? {}
  return (
    <div className={`page-title page-title--${size}`}>
      <h1>
        {value.dark ? <span>{value.dark}</span> : null}
        {value.dark && value.accent ? ' ' : null}
        {value.accent ? <span className="accent">{value.accent}</span> : null}
      </h1>
      <hr className="gold-rule" style={ruleWidth ? { width: ruleWidth } : undefined} />
    </div>
  )
}
