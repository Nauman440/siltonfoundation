import { revalidateTag } from 'next/cache'
import { type NextRequest, NextResponse } from 'next/server'
import { parseBody } from 'next-sanity/webhook'
import { SANITY_TAG } from '@/sanity/lib/data'

/**
 * Sanity webhook target: refreshes the site as soon as content is published.
 * Configure in sanity.io/manage → API → Webhooks (see README).
 */
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET
  if (!secret) {
    return NextResponse.json({ message: 'SANITY_REVALIDATE_SECRET is not set' }, { status: 500 })
  }
  try {
    const { isValidSignature, body } = await parseBody<{ _type?: string }>(req, secret)
    if (!isValidSignature) {
      return NextResponse.json({ message: 'Invalid signature' }, { status: 401 })
    }
    // Every page reads settings (header/footer), so refresh everything:
    // the site is small and pages re-render on their next visit.
    revalidateTag(SANITY_TAG, { expire: 0 })
    return NextResponse.json({ revalidated: true, type: body?._type ?? null })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ message: 'Error revalidating' }, { status: 500 })
  }
}
