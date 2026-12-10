export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2026-12-01'

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'

// Empty until a Sanity project is connected. Without it the site renders the
// bundled seed content (seed/content.json) so it still works locally.
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || ''

export const isSanityConfigured = Boolean(projectId)
