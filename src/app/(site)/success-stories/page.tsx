import type { Metadata } from 'next'
import { PageTitle } from '@/components/PageTitle'
import { PopupCard } from '@/components/PopupCard'
import { RichText } from '@/components/RichText'
import { SanityImage } from '@/components/SanityImage'
import { getSuccessStories } from '@/sanity/lib/data'

export async function generateMetadata(): Promise<Metadata> {
  const { page } = await getSuccessStories()
  return { title: page.seoTitle || 'Success Stories', description: page.seoDescription }
}

export default async function SuccessStoriesPage() {
  const { page, stories } = await getSuccessStories()
  return (
    <div className="container success-stories">
      <PageTitle title={page.title || 'Success Stories'} size="lg" ruleWidth={115} />
      <ul className="story-grid">
        {stories.map((s) => (
          <li key={s._id}>
            <PopupCard
              label={`Read ${s.name}'s story`}
              className="story-card"
              card={
                <>
                  <SanityImage image={s.thenImage} width={740} alt={s.name} className="story-card__image" />
                  <span className="story-card__text">
                    <span className="story-card__name">{s.name}</span>
                    {s.location ? <span className="story-card__meta">{s.location}</span> : null}
                    {s.year ? <span className="story-card__meta">{s.year}</span> : null}
                  </span>
                </>
              }
              popup={
                <div className="popup-layout">
                  <SanityImage image={s.nowImage ?? s.thenImage} width={660} alt={s.name} className="popup-layout__image" />
                  <div className="popup-layout__text">
                    <h2>{s.name}</h2>
                    <RichText value={s.story} className="popup-prose" />
                  </div>
                </div>
              }
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
