import { defineField, defineType } from 'sanity'
import { CogIcon } from '@sanity/icons/Cog'
import { HomeIcon } from '@sanity/icons/Home'
import { DocumentIcon } from '@sanity/icons/Document'
import { UserIcon } from '@sanity/icons/User'
import { StarIcon } from '@sanity/icons/Star'
import { CalendarIcon } from '@sanity/icons/Calendar'
import { EnvelopeIcon } from '@sanity/icons/Envelope'
import { imageWithAlt } from './objects'

const seoGroup = { name: 'seo', title: 'SEO' }
const seoFields = [
  defineField({ name: 'seoTitle', title: 'SEO title', type: 'string', group: 'seo' }),
  defineField({ name: 'seoDescription', title: 'SEO description', type: 'text', rows: 2, group: 'seo' }),
]

// ---------------- Singletons ----------------

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  icon: CogIcon,
  groups: [{ name: 'general', title: 'General', default: true }, { name: 'header', title: 'Header' }, { name: 'footer', title: 'Footer & contact' }],
  fields: [
    defineField({ name: 'title', title: 'Site title', type: 'string', group: 'general' }),
    defineField({ name: 'description', title: 'Default SEO description', type: 'text', rows: 2, group: 'general' }),
    imageWithAlt('favicon', 'Favicon', { group: 'general' }),
    imageWithAlt('logo', 'Logo (desktop)', { group: 'header' }),
    imageWithAlt('mobileLogo', 'Logo (mobile)', { group: 'header' }),
    defineField({ name: 'navigation', title: 'Main menu', type: 'array', of: [{ type: 'navItem' }], group: 'header' }),
    defineField({ name: 'sidebarSocials', title: 'Social links (left edge of home page)', type: 'array', of: [{ type: 'socialLink' }], group: 'header' }),
    defineField({ name: 'phone', type: 'string', group: 'footer' }),
    defineField({ name: 'email', type: 'string', group: 'footer' }),
    defineField({ name: 'donateLabel', title: 'Donate button text', type: 'string', group: 'footer' }),
    defineField({ name: 'donateUrl', title: 'Donate button link', type: 'url', group: 'footer' }),
    defineField({ name: 'applicationFormUrl', title: 'Scholarship application form URL', type: 'url', group: 'general' }),
  ],
  preview: { prepare: () => ({ title: 'Site settings' }) },
})

export const homePage = defineType({
  name: 'homePage',
  title: 'Home / About',
  type: 'document',
  icon: HomeIcon,
  groups: [
    { name: 'hero', title: 'Hero', default: true },
    { name: 'about', title: 'About' },
    { name: 'features', title: 'What we do' },
    { name: 'story', title: 'Origin, mission, vision' },
    { name: 'conventions', title: 'Conventions' },
    { name: 'board', title: 'Board' },
    seoGroup,
  ],
  fields: [
    defineField({
      name: 'heroSlides',
      title: 'Hero slider images',
      type: 'array',
      group: 'hero',
      description: 'Wide images, ideally 1740×781.',
      of: [{ type: 'image', options: { hotspot: true }, fields: [defineField({ name: 'alt', title: 'Alt text', type: 'string' })] }],
    }),
    defineField({ name: 'sideButtons', title: 'Vertical buttons (right edge)', type: 'array', of: [{ type: 'navItem' }], group: 'hero' }),
    defineField({ name: 'aboutHeading', title: 'Heading', type: 'splitHeading', group: 'about' }),
    defineField({ name: 'aboutBody', title: 'Text', type: 'richText', group: 'about' }),
    imageWithAlt('aboutImage', 'Image', { group: 'about' }),
    defineField({ name: 'whatWeDoHeading', title: 'Heading', type: 'splitHeading', group: 'features' }),
    defineField({ name: 'features', title: 'Features', type: 'array', of: [{ type: 'feature' }], group: 'features' }),
    defineField({ name: 'originHeading', title: 'Origin heading', type: 'string', group: 'story' }),
    defineField({ name: 'originBody', title: 'Origin text', type: 'richText', group: 'story' }),
    imageWithAlt('originImage', 'Origin image', { group: 'story' }),
    defineField({ name: 'missionHeading', title: 'Mission heading', type: 'string', group: 'story' }),
    defineField({ name: 'missionBody', title: 'Mission text', type: 'richText', group: 'story' }),
    imageWithAlt('missionImage', 'Mission image', { group: 'story' }),
    defineField({ name: 'visionHeading', title: 'Vision heading', type: 'string', group: 'story' }),
    defineField({ name: 'visionBody', title: 'Vision text', type: 'richText', group: 'story' }),
    imageWithAlt('visionImage', 'Vision image', { group: 'story' }),
    defineField({ name: 'conventionsHeading', title: 'Heading', type: 'string', group: 'conventions' }),
    defineField({ name: 'conventions', type: 'array', of: [{ type: 'convention' }], group: 'conventions' }),
    defineField({ name: 'boardHeading', title: 'Heading', type: 'splitHeading', group: 'board' }),
    defineField({
      name: 'boardMembers',
      title: 'Board members (drag to reorder)',
      type: 'array',
      group: 'board',
      of: [{ type: 'reference', to: [{ type: 'boardMember' }] }],
    }),
    ...seoFields,
  ],
  preview: { prepare: () => ({ title: 'Home / About' }) },
})

export const applyPage = defineType({
  name: 'applyPage',
  title: 'Apply',
  type: 'document',
  icon: DocumentIcon,
  groups: [{ name: 'content', title: 'Content', default: true }, seoGroup],
  fields: [
    defineField({ name: 'title', type: 'string', group: 'content' }),
    defineField({ name: 'notice', title: 'Notice', type: 'text', rows: 4, group: 'content' }),
    defineField({ name: 'ctaText', title: 'Gold call-to-action text', type: 'string', group: 'content' }),
    defineField({ name: 'ctaUrl', title: 'Call-to-action link', type: 'url', group: 'content', description: 'Leave empty to use the application form URL from Site settings.' }),
    imageWithAlt('image', 'Image', { group: 'content' }),
    ...seoFields,
  ],
  preview: { prepare: () => ({ title: 'Apply' }) },
})

export const contactPage = defineType({
  name: 'contactPage',
  title: 'Contact',
  type: 'document',
  icon: EnvelopeIcon,
  groups: [{ name: 'content', title: 'Content', default: true }, seoGroup],
  fields: [
    defineField({ name: 'title', type: 'string', group: 'content' }),
    defineField({ name: 'phoneLabel', title: 'Phone (as displayed)', type: 'string', group: 'content' }),
    defineField({ name: 'emailLabel', title: 'Email (as displayed)', type: 'string', group: 'content' }),
    imageWithAlt('image', 'Image', { group: 'content' }),
    defineField({ name: 'formHeading', title: 'Form heading', type: 'string', group: 'content' }),
    defineField({ name: 'submitLabel', title: 'Submit button text', type: 'string', group: 'content' }),
    defineField({ name: 'successMessage', title: 'Message shown after sending', type: 'string', group: 'content' }),
    ...seoFields,
  ],
  preview: { prepare: () => ({ title: 'Contact' }) },
})

export const donationsPage = defineType({
  name: 'donationsPage',
  title: 'Donations',
  type: 'document',
  icon: DocumentIcon,
  groups: [{ name: 'content', title: 'Content', default: true }, seoGroup],
  fields: [
    defineField({ name: 'title', type: 'string', group: 'content' }),
    defineField({ name: 'heading', title: 'Section heading', type: 'string', group: 'content' }),
    defineField({ name: 'body', title: 'Text', type: 'richText', group: 'content' }),
    imageWithAlt('image', 'Image', { group: 'content' }),
    defineField({ name: 'ctaHighlight', title: 'Donate line – gold link text', type: 'string', group: 'content', description: 'Links to the donate URL in Site settings.' }),
    defineField({ name: 'ctaText', title: 'Donate line – rest of sentence', type: 'string', group: 'content' }),
    defineField({ name: 'thankYou', title: 'Thank-you line', type: 'string', group: 'content' }),
    defineField({ name: 'donorsHeading', title: 'Donors heading', type: 'string', group: 'content' }),
    defineField({ name: 'donors', title: 'Main donors', type: 'array', of: [{ type: 'string' }], group: 'content' }),
    defineField({ name: 'eventNote', title: 'Note for events', type: 'richText', group: 'content' }),
    defineField({ name: 'eventsThanks', title: 'Thanks to events', type: 'richText', group: 'content' }),
    ...seoFields,
  ],
  preview: { prepare: () => ({ title: 'Donations' }) },
})

export const freeInstructionPage = defineType({
  name: 'freeInstructionPage',
  title: 'Free Instruction',
  type: 'document',
  icon: DocumentIcon,
  groups: [{ name: 'content', title: 'Content', default: true }, seoGroup],
  fields: [
    defineField({ name: 'heading', type: 'splitHeading', group: 'content' }),
    defineField({ name: 'intro', type: 'text', rows: 2, group: 'content' }),
    defineField({ name: 'videos', type: 'array', of: [{ type: 'video' }], group: 'content' }),
    defineField({ name: 'links', title: 'Links below the videos', type: 'richText', group: 'content' }),
    ...seoFields,
  ],
  preview: { prepare: () => ({ title: 'Free Instruction' }) },
})

export const recipientsPage = defineType({
  name: 'recipientsPage',
  title: 'Recipients page',
  type: 'document',
  icon: DocumentIcon,
  groups: [{ name: 'content', title: 'Content', default: true }, seoGroup],
  fields: [
    defineField({ name: 'title', type: 'string', group: 'content', description: 'Recipients themselves are edited under "Recipients by year".' }),
    ...seoFields,
  ],
  preview: { prepare: () => ({ title: 'Recipients page' }) },
})

export const successStoriesPage = defineType({
  name: 'successStoriesPage',
  title: 'Success Stories page',
  type: 'document',
  icon: DocumentIcon,
  groups: [{ name: 'content', title: 'Content', default: true }, seoGroup],
  fields: [
    defineField({ name: 'title', type: 'string', group: 'content', description: 'Stories themselves are edited under "Success stories".' }),
    ...seoFields,
  ],
  preview: { prepare: () => ({ title: 'Success Stories page' }) },
})

// ---------------- Collections ----------------

export const boardMember = defineType({
  name: 'boardMember',
  title: 'Board member',
  type: 'document',
  icon: UserIcon,
  fields: [
    defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'role', type: 'string' }),
    imageWithAlt('photo', 'Card photo (201×240)'),
    imageWithAlt('bioImage', 'Popup photo', { description: 'Shown in the bio popup. Falls back to the card photo.' }),
    defineField({ name: 'bio', type: 'richText' }),
    defineField({ name: 'socials', type: 'array', of: [{ type: 'socialLink' }] }),
    defineField({ name: 'order', type: 'number', hidden: true }),
  ],
  preview: { select: { title: 'name', subtitle: 'role', media: 'photo' } },
})

export const successStory = defineType({
  name: 'successStory',
  title: 'Success story',
  type: 'document',
  icon: StarIcon,
  fields: [
    defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'location', type: 'string' }),
    defineField({ name: 'year', title: 'Scholarship year', type: 'string' }),
    imageWithAlt('thenImage', 'Card photo ("then")'),
    imageWithAlt('nowImage', 'Popup photo ("now")'),
    defineField({ name: 'story', type: 'richText' }),
    defineField({ name: 'order', title: 'Sort order', type: 'number', description: 'Lower numbers show first.' }),
  ],
  orderings: [{ title: 'Sort order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'name', subtitle: 'year', media: 'thenImage' } },
})

export const recipientYear = defineType({
  name: 'recipientYear',
  title: 'Recipients year',
  type: 'document',
  icon: CalendarIcon,
  fields: [
    defineField({ name: 'year', type: 'number', validation: (r) => r.required().integer() }),
    defineField({ name: 'title', type: 'string', description: 'e.g. "2025 Recipients"' }),
    defineField({ name: 'showInYearNav', title: 'Show in year menu at top of page', type: 'boolean', initialValue: true }),
    defineField({ name: 'groups', type: 'array', of: [{ type: 'recipientGroup' }] }),
  ],
  orderings: [{ title: 'Year, newest first', name: 'yearDesc', by: [{ field: 'year', direction: 'desc' }] }],
  preview: { select: { title: 'title', year: 'year' }, prepare: ({ title, year }) => ({ title: title || String(year) }) },
})

export const contactSubmission = defineType({
  name: 'contactSubmission',
  title: 'Contact message',
  type: 'document',
  icon: EnvelopeIcon,
  readOnly: true,
  fields: [
    defineField({ name: 'name', type: 'string' }),
    defineField({ name: 'email', type: 'string' }),
    defineField({ name: 'message', type: 'text' }),
    defineField({ name: 'submittedAt', type: 'datetime' }),
  ],
  orderings: [{ title: 'Newest first', name: 'newest', by: [{ field: 'submittedAt', direction: 'desc' }] }],
  preview: { select: { title: 'name', subtitle: 'email' } },
})
