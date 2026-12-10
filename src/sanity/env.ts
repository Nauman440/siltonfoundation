export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2026-12-01'

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'

// The Silton Foundation's Sanity project. Project IDs are public, so it is the
// default here; NEXT_PUBLIC_SANITY_PROJECT_ID can still override it.
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '5b3agb5c'

// Always true with the default above. If you remove the default and leave the
// env var unset, the site falls back to the bundled seed content (seed/content.json).
export const isSanityConfigured = Boolean(projectId)
