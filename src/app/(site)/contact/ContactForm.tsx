'use client'

import { useActionState } from 'react'
import { sendContactMessage, type ContactState } from './actions'

export function ContactForm({ submitLabel, successMessage }: { submitLabel: string; successMessage: string }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContactMessage, { status: 'idle' })

  if (state.status === 'success') {
    return (
      <p className="contact-form__success" role="status">
        {successMessage}
      </p>
    )
  }

  return (
    <form action={action} className="contact-form">
      <div className="contact-form__row">
        <label className="visually-hidden" htmlFor="cf-name">Name</label>
        <input id="cf-name" name="name" type="text" placeholder="Enter your name" required autoComplete="name" />
        <label className="visually-hidden" htmlFor="cf-email">Email</label>
        <input id="cf-email" name="email" type="email" placeholder="Enter your email" required autoComplete="email" />
      </div>
      <label className="visually-hidden" htmlFor="cf-message">Message</label>
      <textarea id="cf-message" name="message" placeholder="Enter your message" rows={4} required />
      <div className="visually-hidden" aria-hidden="true">
        <input name="company" tabIndex={-1} autoComplete="off" />
      </div>
      {state.status === 'error' ? (
        <p className="contact-form__error" role="alert">
          {state.message}
        </p>
      ) : null}
      <button type="submit" className="btn-outline btn-outline--white" disabled={pending}>
        {pending ? 'Sending…' : submitLabel}
      </button>
    </form>
  )
}
