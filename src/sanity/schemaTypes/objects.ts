import { defineArrayMember, defineField, defineType } from 'sanity'
import { featureIconOptions, socialPlatformOptions } from '@/lib/iconOptions'

export const imageWithAlt = (name: string, title: string, extra: Record<string, unknown> = {}) =>
  defineField({
    name,
    title,
    type: 'image',
    options: { hotspot: true },
    fields: [defineField({ name: 'alt', title: 'Alt text', type: 'string', description: 'Describe the image for screen readers and SEO.' })],
    ...extra,
  })

export const richText = defineType({
  name: 'richText',
  title: 'Rich text',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [{ title: 'Normal', value: 'normal' }],
      lists: [],
      marks: {
        decorators: [
          { title: 'Bold', value: 'strong' },
          { title: 'Italic', value: 'em' },
        ],
        annotations: [
          defineArrayMember({
            name: 'link',
            title: 'Link',
            type: 'object',
            fields: [
              defineField({
                name: 'href',
                title: 'URL',
                type: 'string',
                description: 'Full URL (https://…), a page path (/contact), mailto: or tel: link.',
                validation: (r) => r.required(),
              }),
            ],
          }),
        ],
      },
    }),
  ],
})

export const splitHeading = defineType({
  name: 'splitHeading',
  title: 'Two-tone heading',
  type: 'object',
  description: 'The first part shows in black, the second in the gold accent colour.',
  fields: [
    defineField({ name: 'dark', title: 'Black text', type: 'string' }),
    defineField({ name: 'accent', title: 'Gold text', type: 'string' }),
  ],
  options: { columns: 2 },
})

export const navItem = defineType({
  name: 'navItem',
  title: 'Link',
  type: 'object',
  fields: [
    defineField({ name: 'label', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'href', title: 'URL or path', type: 'string', validation: (r) => r.required() }),
  ],
  preview: { select: { title: 'label', subtitle: 'href' } },
})

export const socialLink = defineType({
  name: 'socialLink',
  title: 'Social link',
  type: 'object',
  fields: [
    defineField({ name: 'platform', type: 'string', options: { list: socialPlatformOptions }, validation: (r) => r.required() }),
    defineField({ name: 'url', title: 'URL', type: 'url', validation: (r) => r.required().uri({ scheme: ['http', 'https'] }) }),
  ],
  preview: { select: { title: 'platform', subtitle: 'url' } },
})

export const feature = defineType({
  name: 'feature',
  title: 'Feature',
  type: 'object',
  fields: [
    defineField({ name: 'icon', type: 'string', options: { list: featureIconOptions }, validation: (r) => r.required() }),
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'text', type: 'text', rows: 2 }),
  ],
  preview: { select: { title: 'title', subtitle: 'text' } },
})

export const convention = defineType({
  name: 'convention',
  title: 'Convention',
  type: 'object',
  fields: [
    defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'url', title: 'Website', type: 'url' }),
  ],
  preview: { select: { title: 'name', subtitle: 'url' } },
})

export const video = defineType({
  name: 'video',
  title: 'YouTube video',
  type: 'object',
  fields: [
    defineField({ name: 'title', type: 'string', description: 'Optional, used for accessibility.' }),
    defineField({ name: 'youtubeUrl', title: 'YouTube URL', type: 'url', validation: (r) => r.required() }),
  ],
  preview: { select: { title: 'title', subtitle: 'youtubeUrl' } },
})

export const recipient = defineType({
  name: 'recipient',
  title: 'Recipient',
  type: 'object',
  fields: [
    defineField({ name: 'name', title: 'Bold part', type: 'string', description: 'e.g. "1st Place – Trenton Jackson"', validation: (r) => r.required() }),
    defineField({ name: 'details', title: 'Details', type: 'string', description: 'e.g. "– from Phoenix, AZ – awarded $1,500 …"' }),
  ],
  preview: { select: { title: 'name', subtitle: 'details' } },
})

export const recipientGroup = defineType({
  name: 'recipientGroup',
  title: 'Group',
  type: 'object',
  fields: [
    defineField({ name: 'heading', type: 'string', description: 'Optional, e.g. "West Coast Grant Winners:"' }),
    defineField({ name: 'entries', title: 'Recipients', type: 'array', of: [{ type: 'recipient' }] }),
  ],
  preview: {
    select: { title: 'heading', entries: 'entries' },
    prepare: ({ title, entries }) => ({ title: title || '(no heading)', subtitle: `${entries?.length ?? 0} recipients` }),
  },
})
