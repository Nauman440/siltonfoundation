'use server'

import { createClient } from 'next-sanity'
import { apiVersion, dataset, projectId } from '@/sanity/env'

export type ContactState = { status: 'idle' | 'success' | 'error'; message?: string }

export async function sendContactMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real people never fill this hidden field.
  if (formData.get('company')) return { status: 'success' }

  const name = String(formData.get('name') ?? '').trim().slice(0, 200)
  const email = String(formData.get('email') ?? '').trim().slice(0, 200)
  const message = String(formData.get('message') ?? '').trim().slice(0, 5000)

  if (!name || !email || !message) return { status: 'error', message: 'Please fill in your name, email and message.' }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { status: 'error', message: 'Please enter a valid email address.' }

  const token = process.env.SANITY_API_WRITE_TOKEN
  if (!projectId || !token) {
    console.error('Contact form: NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_WRITE_TOKEN is not set')
    return { status: 'error', message: 'Sorry, the form is not available right now. Please email us instead.' }
  }

  try {
    const writeClient = createClient({ projectId, dataset, apiVersion, token, useCdn: false })
    await writeClient.create({ _type: 'contactSubmission', name, email, message, submittedAt: new Date().toISOString() })
    return { status: 'success' }
  } catch (err) {
    console.error('Contact form: failed to save message', err)
    return { status: 'error', message: 'Sorry, something went wrong. Please email us instead.' }
  }
}
