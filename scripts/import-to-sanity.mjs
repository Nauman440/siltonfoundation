#!/usr/bin/env node
/**
 * One-time import of the content scraped from the WordPress site into Sanity.
 *
 *   npm run sanity:import
 *
 * Needs NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET and
 * SANITY_API_WRITE_TOKEN (an "Editor" token) in .env.local.
 *
 * Safe to re-run: documents keep fixed IDs (createOrReplace) and Sanity
 * de-duplicates identical image uploads. Re-running OVERWRITES edits made in
 * the Studio for these documents, so only run it to (re)seed.
 */
import { createClient } from '@sanity/client'
import { createReadStream, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const { NEXT_PUBLIC_SANITY_PROJECT_ID: projectId, NEXT_PUBLIC_SANITY_DATASET: dataset = 'production', SANITY_API_WRITE_TOKEN: token } = process.env

if (!projectId || !token) {
  console.error('Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_WRITE_TOKEN. Add them to .env.local (see README).')
  process.exit(1)
}

const client = createClient({ projectId, dataset, token, apiVersion: '2026-12-01', useCdn: false })
const docs = JSON.parse(readFileSync(path.join(root, 'seed', 'content.json'), 'utf8'))

const uploaded = new Map()
async function upload(localPath) {
  if (!uploaded.has(localPath)) {
    const file = path.join(root, 'public', localPath)
    uploaded.set(
      localPath,
      client.assets.upload('image', createReadStream(file), { filename: path.basename(file) }).then((asset) => {
        console.log(`  uploaded ${path.basename(file)}`)
        return asset._id
      }),
    )
  }
  return uploaded.get(localPath)
}

/** Recursively replace {_localPath} images with real Sanity asset references. */
async function resolveImages(value) {
  if (Array.isArray(value)) return Promise.all(value.map(resolveImages))
  if (value && typeof value === 'object') {
    if (value._localPath) {
      const { _localPath, ...rest } = value
      return { ...rest, _type: 'image', asset: { _type: 'reference', _ref: await upload(_localPath) } }
    }
    const out = {}
    for (const [k, v] of Object.entries(value)) out[k] = await resolveImages(v)
    return out
  }
  return value
}

console.log(`Importing ${docs.length} documents into ${projectId}/${dataset}…`)
const resolved = []
for (const doc of docs) resolved.push(await resolveImages(doc))

// References (home → board members) must exist first, so write in one transaction.
const tx = client.transaction()
for (const doc of resolved) tx.createOrReplace(doc)
await tx.commit({ visibility: 'sync' })
console.log(`Done: ${resolved.length} documents, ${uploaded.size} images.`)
