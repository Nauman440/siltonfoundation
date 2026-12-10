import type { Metadata } from 'next'
import { PageTitle } from '@/components/PageTitle'
import { getRecipients } from '@/sanity/lib/data'

export async function generateMetadata(): Promise<Metadata> {
  const { page } = await getRecipients()
  return { title: page.seoTitle || 'Recipients', description: page.seoDescription }
}

export default async function RecipientsPage() {
  const { page, years } = await getRecipients()
  const navYears = years.filter((y) => y.showInYearNav !== false)
  return (
    <div className="container recipients">
      <PageTitle title={page.title || 'Recipients'} size="xl" ruleWidth={164} />
      {navYears.length ? (
        <nav className="recipients__years" aria-label="Jump to year">
          {navYears.map((y) => (
            <a key={y._id} href={`#year-${y.year}`}>
              {y.year}
            </a>
          ))}
        </nav>
      ) : null}
      {years.map((y, i) => (
        <section key={y._id} id={`year-${y.year}`} className="recipient-year">
          {i > 0 ? <hr className="gold-rule recipient-year__rule" /> : null}
          <h2>{y.title || `${y.year} Recipients`}</h2>
          {y.groups?.map((g, gi) => (
            <div key={g._key ?? gi} className="recipient-group">
              {g.heading ? <h3>{g.heading}</h3> : null}
              {g.entries?.map((e, ei) => (
                <p key={e._key ?? ei}>
                  <strong>{e.name}</strong> {e.details}
                </p>
              ))}
            </div>
          ))}
        </section>
      ))}
    </div>
  )
}
