import type { Metadata } from 'next'
import { RichText } from '@/components/RichText'
import { SanityImage } from '@/components/SanityImage'
import { getDonations, getSettings } from '@/sanity/lib/data'

export async function generateMetadata(): Promise<Metadata> {
  const p = await getDonations()
  return { title: p.seoTitle || 'Donations', description: p.seoDescription }
}

export default async function DonationsPage() {
  const [page, settings] = await Promise.all([getDonations(), getSettings()])
  return (
    <div className="container donations">
      <div className="page-title page-title--xl">
        <h1>{page.title}</h1>
        <hr className="gold-rule" style={{ width: 117 }} />
      </div>
      <section className="donations__intro">
        <div>
          <h2 className="donations__heading">{page.heading}</h2>
          <RichText value={page.body} className="prose donations__body" />
        </div>
        <SanityImage image={page.image} width={1052} className="framed donations__image" />
      </section>
      {page.ctaHighlight || page.ctaText ? (
        <h2 className="donations__cta">
          {settings.donateUrl ? (
            <a href={settings.donateUrl} target="_blank" rel="noopener noreferrer">
              {page.ctaHighlight}
            </a>
          ) : (
            <span className="accent">{page.ctaHighlight}</span>
          )}{' '}
          {page.ctaText}
        </h2>
      ) : null}
      <div className="donations__thanks">
        {page.thankYou ? <p className="donations__thank-you">{page.thankYou}</p> : null}
        {page.donorsHeading ? <p className="donations__donors-heading">{page.donorsHeading}</p> : null}
        {page.donors?.length ? (
          <ul className="donations__donors">
            {page.donors.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        ) : null}
        <RichText value={page.eventNote} className="donations__note" />
        <RichText value={page.eventsThanks} className="donations__events" />
      </div>
    </div>
  )
}
