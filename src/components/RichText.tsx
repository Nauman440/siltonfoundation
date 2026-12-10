import { PortableText, type PortableTextComponents } from '@portabletext/react'
import Link from 'next/link'
import type { RichText as RichTextValue } from '@/lib/types'

const isInternal = (href: string) => href.startsWith('/') && !href.startsWith('//')

const components: PortableTextComponents = {
  marks: {
    link: ({ value, children }) => {
      const href: string = value?.href ?? '#'
      if (isInternal(href)) return <Link href={href}>{children}</Link>
      const external = /^https?:/.test(href)
      return (
        <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {children}
        </a>
      )
    },
  },
  block: {
    normal: ({ children }) => <p>{children}</p>,
  },
  hardBreak: () => <br />,
}

export function RichText({ value, className }: { value?: RichTextValue; className?: string }) {
  if (!value?.length) return null
  return (
    <div className={className}>
      <PortableText value={value} components={components} />
    </div>
  )
}
