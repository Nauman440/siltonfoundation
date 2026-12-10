import 'server-only'
import { cacheLife, cacheTag } from 'next/cache'
import seed from '../../../seed/content.json'
import { isSanityConfigured } from '../env'
import { client } from './client'
import { homeQuery, recipientsQuery, settingsQuery, singletonQuery, successStoriesQuery } from './queries'
import type {
  ApplyPage,
  BoardMember,
  ContactPage,
  DonationsPage,
  FreeInstructionPage,
  HomePage,
  RecipientYear,
  SimplePage,
  SiteSettings,
  SuccessStory,
} from '@/lib/types'

/**
 * All Sanity reads are cached under one tag. The cache refreshes itself every
 * minute; the Sanity webhook (/api/revalidate) refreshes it instantly on publish.
 */
export const SANITY_TAG = 'sanity'

async function query<T>(groq: string, params: Record<string, unknown> = {}): Promise<T> {
  'use cache'
  cacheTag(SANITY_TAG)
  cacheLife('minutes')
  return client.fetch<T>(groq, params)
}

// ---- Seed fallback (used until NEXT_PUBLIC_SANITY_PROJECT_ID is set) ----
type SeedDoc = { _id: string; _type: string; [k: string]: unknown }
const docs = seed as unknown as SeedDoc[]
const byId = (id: string) => docs.find((d) => d._id === id)
const byType = (type: string) => docs.filter((d) => d._type === type)

function seedHome(): HomePage {
  const home = byId('homePage') as unknown as Omit<HomePage, 'boardMembers'> & { boardMembers?: { _ref: string }[] }
  return {
    ...home,
    boardMembers: (home.boardMembers ?? []).map((r) => byId(r._ref) as unknown as BoardMember),
  }
}

// ---- Public API ----
export const getSettings = async (): Promise<SiteSettings> =>
  isSanityConfigured ? ((await query<SiteSettings>(settingsQuery)) ?? {}) : (byId('siteSettings') as SiteSettings)

export const getHome = async (): Promise<HomePage> =>
  isSanityConfigured ? ((await query<HomePage>(homeQuery)) ?? {}) : seedHome()

async function singleton<T>(id: string): Promise<T> {
  if (!isSanityConfigured) return (byId(id) ?? {}) as T
  return ((await query<T>(singletonQuery, { id })) ?? {}) as T
}

export const getApply = () => singleton<ApplyPage>('applyPage')
export const getContact = () => singleton<ContactPage>('contactPage')
export const getDonations = () => singleton<DonationsPage>('donationsPage')
export const getFreeInstruction = () => singleton<FreeInstructionPage>('freeInstructionPage')

export const getRecipients = async (): Promise<{ page: SimplePage; years: RecipientYear[] }> => {
  if (isSanityConfigured) {
    const r = await query<{ page: SimplePage | null; years: RecipientYear[] }>(recipientsQuery)
    return { page: r.page ?? {}, years: r.years ?? [] }
  }
  const years = (byType('recipientYear') as unknown as RecipientYear[]).sort((a, b) => b.year - a.year)
  return { page: byId('recipientsPage') as SimplePage, years }
}

export const getSuccessStories = async (): Promise<{ page: SimplePage; stories: SuccessStory[] }> => {
  if (isSanityConfigured) {
    const r = await query<{ page: SimplePage | null; stories: SuccessStory[] }>(successStoriesQuery)
    return { page: r.page ?? {}, stories: r.stories ?? [] }
  }
  const stories = (byType('successStory') as unknown as (SuccessStory & { order: number })[]).sort((a, b) => a.order - b.order)
  return { page: byId('successStoriesPage') as SimplePage, stories }
}
