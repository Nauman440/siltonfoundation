import { defineQuery } from 'next-sanity'

export const settingsQuery = defineQuery(`*[_id == "siteSettings"][0]`)

export const homeQuery = defineQuery(`*[_id == "homePage"][0]{
  ...,
  boardMembers[]->{_id, name, role, photo, bioImage, bio, socials}
}`)

export const singletonQuery = defineQuery(`*[_id == $id][0]`)

export const recipientsQuery = defineQuery(`{
  "page": *[_id == "recipientsPage"][0],
  "years": *[_type == "recipientYear"] | order(year desc)
}`)

export const successStoriesQuery = defineQuery(`{
  "page": *[_id == "successStoriesPage"][0],
  "stories": *[_type == "successStory"] | order(order asc, _createdAt asc)
}`)
