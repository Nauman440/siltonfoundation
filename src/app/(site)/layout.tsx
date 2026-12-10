import type { Metadata } from 'next'
import '@fontsource/montserrat/300.css'
import '@fontsource/montserrat/400.css'
import '@fontsource/montserrat/500.css'
import '@fontsource/montserrat/600.css'
import '@fontsource/montserrat/700.css'
import '@fontsource/montserrat/900.css'
import '@fontsource/lato/400.css'
import '@fontsource/lato/700.css'
import './site.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { getSettings } from '@/sanity/lib/data'
import { imageUrl } from '@/sanity/lib/image'

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings()
  const icon = imageUrl(s.favicon, 192, 192)
  return {
    title: { default: s.title || 'The Silton Foundation', template: `%s – ${s.title || 'The Silton Foundation'}` },
    description: s.description,
    icons: icon ? { icon, apple: icon } : undefined,
  }
}

export default async function SiteLayout({ children }: LayoutProps<'/'>) {
  const settings = await getSettings()
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Header
        logoSrc={imageUrl(settings.logo, 646)}
        mobileLogoSrc={imageUrl(settings.mobileLogo ?? settings.logo, 400)}
        logoAlt={settings.logo?.alt || settings.title || 'The Silton Foundation'}
        navigation={settings.navigation ?? []}
      />
      <main id="content">{children}</main>
      <Footer settings={settings} />
    </>
  )
}
