import type { Metadata } from 'next'
import { telHref } from '@/components/Footer'
import { Icon } from '@/components/Icon'
import { PageTitle } from '@/components/PageTitle'
import { SanityImage } from '@/components/SanityImage'
import { getContact, getSettings } from '@/sanity/lib/data'
import { ContactForm } from './ContactForm'

export async function generateMetadata(): Promise<Metadata> {
  const p = await getContact()
  return { title: p.seoTitle || 'Contact', description: p.seoDescription }
}

export default async function ContactPage() {
  const [page, settings] = await Promise.all([getContact(), getSettings()])
  const phone = settings.phone ?? ''
  const email = settings.email ?? ''
  return (
    <div className="container contact">
      <PageTitle title={page.title} size="md" ruleWidth={112} />
      <ul className="contact__details">
        {phone ? (
          <li>
            <a href={telHref(phone)} className="contact__icon" aria-hidden="true" tabIndex={-1}>
              <Icon name="phone" />
            </a>
            <a href={telHref(phone)}>{page.phoneLabel || phone}</a>
          </li>
        ) : null}
        {email ? (
          <li>
            <a href={`mailto:${email}`} className="contact__icon" aria-hidden="true" tabIndex={-1}>
              <Icon name="mail-bulk" />
            </a>
            <a href={`mailto:${email}`}>{page.emailLabel || email}</a>
          </li>
        ) : null}
      </ul>
      <div className="contact__body">
        <SanityImage image={page.image} width={1080} className="contact__image muted-67" />
        <div className="contact__form">
          <h2>{page.formHeading}</h2>
          <ContactForm submitLabel={page.submitLabel || 'Send'} successMessage={page.successMessage || 'Thank you! Your message has been sent.'} />
        </div>
      </div>
    </div>
  )
}
