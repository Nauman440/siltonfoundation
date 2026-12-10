import type { StructureResolver } from 'sanity/structure'
import { CogIcon } from '@sanity/icons/Cog'
import { HomeIcon } from '@sanity/icons/Home'
import { DocumentIcon } from '@sanity/icons/Document'
import { EnvelopeIcon } from '@sanity/icons/Envelope'
import { UserIcon } from '@sanity/icons/User'
import { StarIcon } from '@sanity/icons/Star'
import { CalendarIcon } from '@sanity/icons/Calendar'
import { InboxIcon } from '@sanity/icons/Inbox'

const singleton = (S: Parameters<StructureResolver>[0], type: string, title: string, icon = DocumentIcon) =>
  S.listItem().title(title).id(type).icon(icon).child(S.document().schemaType(type).documentId(type).title(title))

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      singleton(S, 'siteSettings', 'Site settings', CogIcon),
      S.divider(),
      singleton(S, 'homePage', 'Home / About', HomeIcon),
      singleton(S, 'applyPage', 'Apply'),
      singleton(S, 'recipientsPage', 'Recipients page'),
      singleton(S, 'successStoriesPage', 'Success Stories page'),
      singleton(S, 'freeInstructionPage', 'Free Instruction'),
      singleton(S, 'donationsPage', 'Donations'),
      singleton(S, 'contactPage', 'Contact', EnvelopeIcon),
      S.divider(),
      S.documentTypeListItem('boardMember').title('Board members').icon(UserIcon),
      S.documentTypeListItem('successStory').title('Success stories').icon(StarIcon),
      S.listItem()
        .title('Recipients by year')
        .icon(CalendarIcon)
        .child(S.documentTypeList('recipientYear').title('Recipients by year').defaultOrdering([{ field: 'year', direction: 'desc' }])),
      S.divider(),
      S.listItem()
        .title('Contact messages')
        .icon(InboxIcon)
        .child(S.documentTypeList('contactSubmission').title('Contact messages').defaultOrdering([{ field: 'submittedAt', direction: 'desc' }])),
    ])
