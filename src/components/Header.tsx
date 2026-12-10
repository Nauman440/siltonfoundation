'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import type { NavItem } from '@/lib/types'

const normalize = (p: string) => (p.length > 1 ? p.replace(/\/$/, '') : p)

export function Header({
  logoSrc,
  mobileLogoSrc,
  logoAlt,
  navigation,
}: {
  logoSrc?: string
  mobileLogoSrc?: string
  logoAlt: string
  navigation: NavItem[]
}) {
  const pathname = normalize(usePathname() || '/')
  // The menu is "open on" a given path, so it closes itself after navigation.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname

  const links = navigation.map((item) => {
    const active = normalize(item.href) === pathname
    return (
      <li key={item._key ?? item.href}>
        <Link href={item.href} className={active ? 'is-active' : undefined} aria-current={active ? 'page' : undefined}>
          {item.label}
        </Link>
      </li>
    )
  })

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="site-header__logo" aria-label="The Silton Foundation – home">
          {logoSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logoSrc} alt={logoAlt} className="logo-desktop" width={323} height={44} />
          ) : null}
          {mobileLogoSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={mobileLogoSrc} alt={logoAlt} className="logo-mobile" width={160} height={22} />
          ) : null}
        </Link>
        <nav className="site-nav" aria-label="Main">
          <ul>{links}</ul>
        </nav>
        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpenOn(open ? null : pathname)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <nav id="mobile-nav" className={`mobile-nav${open ? ' is-open' : ''}`} aria-label="Mobile">
        <ul>{links}</ul>
      </nav>
    </header>
  )
}
