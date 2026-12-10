import type { Metadata } from 'next'
import { PageTitle } from '@/components/PageTitle'
import { SanityImage } from '@/components/SanityImage'
import { getApply, getSettings } from '@/sanity/lib/data'

export async function generateMetadata(): Promise<Metadata> {
  const p = await getApply()
  return { title: p.seoTitle || 'Apply', description: p.seoDescription }
}

export default async function ApplyPage() {
  const [page, settings] = await Promise.all([getApply(), getSettings()])
  const ctaUrl = page.ctaUrl || settings.applicationFormUrl
  return (
    <div className="container apply">
      <PageTitle title={page.title} size="xl" ruleWidth={176} />
      {page.notice ? <p className="apply__notice">{page.notice}</p> : null}
      {page.ctaText ? (
        <p className="apply__cta">
          {ctaUrl ? (
            <a href={ctaUrl} target="_blank" rel="noopener noreferrer">
              {page.ctaText}
            </a>
          ) : (
            page.ctaText
          )}
        </p>
      ) : null}
      <SanityImage image={page.image} width={1276} className="apply__image" />
    </div>
  )
}
