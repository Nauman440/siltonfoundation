import type { PortableTextBlock } from '@portabletext/react'

export type Img = {
  _type?: 'image'
  _key?: string
  asset?: { _ref: string; _type?: 'reference' }
  /** Only in bundled seed content: path under /public */
  _localPath?: string
  alt?: string
  hotspot?: unknown
  crop?: unknown
}

export type RichText = PortableTextBlock[]
export type SplitHeading = { dark?: string; accent?: string }
export type NavItem = { _key?: string; label: string; href: string }
export type SocialLink = { _key?: string; platform: string; url: string }

export type SiteSettings = {
  title?: string
  description?: string
  favicon?: Img
  logo?: Img
  mobileLogo?: Img
  navigation?: NavItem[]
  sidebarSocials?: SocialLink[]
  phone?: string
  email?: string
  donateLabel?: string
  donateUrl?: string
  applicationFormUrl?: string
}

type Seo = { seoTitle?: string; seoDescription?: string }

export type BoardMember = {
  _id: string
  name: string
  role?: string
  photo?: Img
  bioImage?: Img
  bio?: RichText
  socials?: SocialLink[]
}

export type HomePage = Seo & {
  heroSlides?: Img[]
  sideButtons?: NavItem[]
  aboutHeading?: SplitHeading
  aboutBody?: RichText
  aboutImage?: Img
  whatWeDoHeading?: SplitHeading
  features?: { _key?: string; icon: string; title: string; text?: string }[]
  originHeading?: string
  originBody?: RichText
  originImage?: Img
  missionHeading?: string
  missionBody?: RichText
  missionImage?: Img
  visionHeading?: string
  visionBody?: RichText
  visionImage?: Img
  conventionsHeading?: string
  conventions?: { _key?: string; name: string; url?: string }[]
  boardHeading?: SplitHeading
  boardMembers?: BoardMember[]
}

export type ApplyPage = Seo & { title?: string; notice?: string; ctaText?: string; ctaUrl?: string; image?: Img }

export type ContactPage = Seo & {
  title?: string
  phoneLabel?: string
  emailLabel?: string
  image?: Img
  formHeading?: string
  submitLabel?: string
  successMessage?: string
}

export type DonationsPage = Seo & {
  title?: string
  heading?: string
  body?: RichText
  image?: Img
  ctaHighlight?: string
  ctaText?: string
  thankYou?: string
  donorsHeading?: string
  donors?: string[]
  eventNote?: RichText
  eventsThanks?: RichText
}

export type FreeInstructionPage = Seo & {
  heading?: SplitHeading
  intro?: string
  videos?: { _key?: string; title?: string; youtubeUrl: string }[]
  links?: RichText
}

export type RecipientYear = {
  _id: string
  year: number
  title?: string
  showInYearNav?: boolean
  groups?: { _key?: string; heading?: string; entries?: { _key?: string; name: string; details?: string }[] }[]
}

export type SuccessStory = {
  _id: string
  name: string
  location?: string
  year?: string
  thenImage?: Img
  nowImage?: Img
  story?: RichText
}

export type SimplePage = Seo & { title?: string }
