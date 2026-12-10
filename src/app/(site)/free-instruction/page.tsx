import type { Metadata } from 'next'
import { PageTitle } from '@/components/PageTitle'
import { RichText } from '@/components/RichText'
import { getFreeInstruction } from '@/sanity/lib/data'

export async function generateMetadata(): Promise<Metadata> {
  const p = await getFreeInstruction()
  return { title: p.seoTitle || 'Free Instruction', description: p.seoDescription }
}

function youtubeId(url: string): string | null {
  try {
    const u = new URL(url)
    if (u.hostname === 'youtu.be') return u.pathname.slice(1) || null
    if (u.searchParams.get('v')) return u.searchParams.get('v')
    const m = u.pathname.match(/\/(?:embed|shorts|live)\/([\w-]{6,})/)
    return m ? m[1] : null
  } catch {
    return null
  }
}

export default async function FreeInstructionPage() {
  const page = await getFreeInstruction()
  return (
    <div className="container free-instruction">
      <PageTitle title={page.heading} size="xl" ruleWidth={258} />
      {page.intro ? <p className="free-instruction__intro">{page.intro}</p> : null}
      <ul className="video-grid">
        {page.videos?.map((v, i) => {
          const id = youtubeId(v.youtubeUrl)
          if (!id) return null
          return (
            <li key={v._key ?? i}>
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`}
                title={v.title || `West Coast Swing instructional video ${i + 1}`}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </li>
          )
        })}
      </ul>
      <RichText value={page.links} className="free-instruction__links" />
    </div>
  )
}
