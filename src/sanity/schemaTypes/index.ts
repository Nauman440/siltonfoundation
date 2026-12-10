import { convention, feature, navItem, recipient, recipientGroup, richText, socialLink, splitHeading, video } from './objects'
import {
  applyPage,
  boardMember,
  contactPage,
  contactSubmission,
  donationsPage,
  freeInstructionPage,
  homePage,
  recipientYear,
  recipientsPage,
  siteSettings,
  successStoriesPage,
  successStory,
} from './documents'

export const schemaTypes = [
  richText,
  splitHeading,
  navItem,
  socialLink,
  feature,
  convention,
  video,
  recipient,
  recipientGroup,
  siteSettings,
  homePage,
  applyPage,
  contactPage,
  donationsPage,
  freeInstructionPage,
  recipientsPage,
  successStoriesPage,
  boardMember,
  successStory,
  recipientYear,
  contactSubmission,
]

/** Document types that exist exactly once (no create / delete / duplicate). */
export const singletonTypes = new Set([
  'siteSettings',
  'homePage',
  'applyPage',
  'contactPage',
  'donationsPage',
  'freeInstructionPage',
  'recipientsPage',
  'successStoriesPage',
])
