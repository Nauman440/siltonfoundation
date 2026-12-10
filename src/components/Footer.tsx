import type { SiteSettings } from '@/lib/types'

const telHref = (phone: string) => 'tel:' + phone.replace(/[^\d+]/g, '')

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="site-footer">
      <div className="site-footer__contact">
        <ul>
          {settings.phone ? (
            <li>
              <a href={telHref(settings.phone)}>{settings.phone}</a>
            </li>
          ) : null}
          {settings.email ? (
            <li>
              <a href={`mailto:${settings.email}`}>{settings.email}</a>
            </li>
          ) : null}
        </ul>
      </div>
      {settings.donateUrl ? (
        <div className="site-footer__donate">
          <a className="btn-outline" href={settings.donateUrl} target="_blank" rel="noopener noreferrer">
            {settings.donateLabel || 'Click here to make a donation'}
          </a>
        </div>
      ) : null}
    </footer>
  )
}

export { telHref }
