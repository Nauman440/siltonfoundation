import type { Metadata } from 'next'
import Link from 'next/link'
import { HeroSlider } from '@/components/HeroSlider'
import { Icon } from '@/components/Icon'
import { PopupCard } from '@/components/PopupCard'
import { RichText } from '@/components/RichText'
import { SanityImage } from '@/components/SanityImage'
import { SocialIcons } from '@/components/SocialIcons'
import { SplitHeading } from '@/components/SplitHeading'
import { getHome, getSettings } from '@/sanity/lib/data'
import { imageUrl } from '@/sanity/lib/image'

export async function generateMetadata(): Promise<Metadata> {
  const home = await getHome()
  return { title: home.seoTitle ? { absolute: home.seoTitle } : undefined, description: home.seoDescription }
}

export default async function HomePage() {
  const [home, settings] = await Promise.all([getHome(), getSettings()])

  const slides = (home.heroSlides ?? [])
    .map((s, i) => ({ src: imageUrl(s, 1740) ?? '', alt: s.alt || `Slide ${i + 1}` }))
    .filter((s) => s.src)

  const conventions = home.conventions ?? []
  const perColumn = Math.ceil(conventions.length / 3)
  const conventionColumns = [0, 1, 2].map((c) => conventions.slice(c * perColumn, (c + 1) * perColumn))

  return (
    <div className="home">
      {/* Hero with vertical side links */}
      <section className="hero">
        {settings.sidebarSocials?.length ? (
          <ul className="hero__socials">
            {settings.sidebarSocials.map((s) => (
              <li key={s._key ?? s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  <Icon name={s.platform === 'facebook' ? 'facebook-f' : s.platform} />
                  <span>{s.platform}</span>
                </a>
              </li>
            ))}
          </ul>
        ) : null}
        <HeroSlider slides={slides} />
        {home.sideButtons?.length ? (
          <ul className="hero__side-buttons">
            {home.sideButtons.map((b) => (
              <li key={b._key ?? b.href}>
                <Link href={b.href}>{b.label}</Link>
              </li>
            ))}
          </ul>
        ) : null}
      </section>

      {/* About */}
      <section className="container two-col about">
        <div className="two-col__media">
          <SanityImage image={home.aboutImage} width={1100} className="framed" />
        </div>
        <div className="two-col__text">
          <SplitHeading value={home.aboutHeading} stacked className="about__heading" />
          <RichText value={home.aboutBody} className="prose prose--spaced" />
        </div>
      </section>

      {/* What we do */}
      <section className="container what-we-do">
        <SplitHeading value={home.whatWeDoHeading} className="section-heading section-heading--center" />
        <ul className="features">
          {home.features?.map((f) => (
            <li key={f._key ?? f.title} className="feature">
              <Icon name={f.icon} className="feature__icon" />
              <div>
                <h3 className="feature__title">{f.title}</h3>
                {f.text ? <p className="feature__text">{f.text}</p> : null}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Origin story */}
      <section className="container two-col origin">
        <div className="two-col__text">
          <h2 className="section-heading section-heading--40">{home.originHeading}</h2>
          <RichText value={home.originBody} className="prose" />
        </div>
        <div className="two-col__media">
          <SanityImage image={home.originImage} width={1026} className="framed framed--dark origin__image" />
        </div>
      </section>

      {/* Mission */}
      <section className="container two-col mission">
        <div className="two-col__media">
          <SanityImage image={home.missionImage} width={1100} className="framed muted" />
        </div>
        <div className="two-col__text">
          <h2 className="section-heading section-heading--36">{home.missionHeading}</h2>
          <RichText value={home.missionBody} className="prose" />
        </div>
      </section>

      {/* Vision */}
      <section className="container two-col vision">
        <div className="two-col__text">
          <h2 className="section-heading section-heading--36">{home.visionHeading}</h2>
          <RichText value={home.visionBody} className="prose prose--spaced" />
        </div>
        <div className="two-col__media">
          <SanityImage image={home.visionImage} width={1100} className="framed muted" />
        </div>
      </section>

      {/* Conventions */}
      <section className="container conventions" id="event">
        <h2 className="conventions__heading">{home.conventionsHeading}</h2>
        <div className="conventions__columns">
          {conventionColumns.map((col, i) => (
            <ul key={i}>
              {col.map((c) => (
                <li key={c._key ?? c.name}>
                  <Icon name="chevron-right" className="conventions__chevron" />
                  {c.url ? (
                    <a href={c.url} target="_blank" rel="noopener noreferrer">
                      {c.name}
                    </a>
                  ) : (
                    <span>{c.name}</span>
                  )}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* Board */}
      <section className="container board">
        <SplitHeading value={home.boardHeading} className="section-heading section-heading--center" />
        <ul className="board__grid">
          {home.boardMembers?.filter(Boolean).map((m) => (
            <li key={m._id} className="board-member">
              <PopupCard
                label={`Read ${m.name}'s bio`}
                card={<SanityImage image={m.photo} width={198} height={240} alt={m.name} className="board-member__photo" />}
                popup={
                  <div className="popup-layout">
                    <SanityImage image={m.bioImage ?? m.photo} width={660} alt={m.name} className="popup-layout__image" />
                    <div className="popup-layout__text">
                      <h2>{m.name}</h2>
                      <RichText value={m.bio} className="popup-prose" />
                    </div>
                  </div>
                }
              />
              <h3 className="board-member__name">{m.name}</h3>
              {m.role ? <p className="board-member__role">{m.role}</p> : null}
              <SocialIcons links={m.socials} className="board-member__socials" />
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
