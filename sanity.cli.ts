import { defineCliConfig } from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '5b3agb5c',
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  },
})
