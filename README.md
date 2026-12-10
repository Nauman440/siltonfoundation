# The Silton Foundation – Next.js + Sanity

A rebuild of the WordPress/Elementor site at thesiltonfoundation.org. The design is the same. All text and images are now edited in **Sanity Studio**, which is built into the site at `/studio`.

- **Next.js 16** (App Router, Cache Components) with plain CSS in `src/app/(site)/site.css`
- **Sanity 7** for content and images, with the Studio mounted at `/studio`
- Fonts: Montserrat (headings) and Lato (body), self-hosted via `@fontsource`

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000 for the site and http://localhost:3000/studio for Sanity Studio. The site is already connected to the Sanity project `5b3agb5c` (the default in `src/sanity/env.ts`), so it works even without a `.env.local` file. You only need `.env.local` for the contact form token (see below).

## Connect Sanity (one-time)

1. Create a project at https://www.sanity.io/manage (or run `npx sanity@latest init --bare`), using the dataset `production`.
2. Copy `.env.example` to `.env.local` and fill it in:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID`: your project ID
   - `SANITY_API_WRITE_TOKEN`: create one under **API → Tokens** with **Editor** permissions
   - `SANITY_REVALIDATE_SECRET`: any long random string
3. Under **API → CORS origins**, add `http://localhost:3000` and your production URL, both **with credentials**.
4. Import the existing content and images:
   ```bash
   npm run sanity:import
   ```
   This uploads every image to Sanity and creates all the documents. Re-running it overwrites those documents with the seed version, so run it only once (or to reset).
5. Restart `npm run dev`. The site now reads from Sanity, and you can edit at http://localhost:3000/studio.

## What editors can change in the Studio

| Studio item | Controls |
| --- | --- |
| Site settings | Logos, favicon, main menu, phone, email, donate button and link, application form URL, side social links |
| Home / About | Hero slider images, side buttons, About, What We Do (icon, title, text), Origin, Mission, Vision, conventions list, board order |
| Apply / Donations / Contact / Free Instruction | All text, images, donors list, YouTube videos and links on those pages |
| Board members | Photo, popup photo, name, role, bio, social links |
| Success stories | Card photo, popup photo, name, location, year, story, sort order |
| Recipients by year | One document per year with grouped recipients, plus whether that year shows in the year menu |
| Contact messages | Messages sent through the contact form (read-only) |

Images support hotspot and crop, and are served resized in WebP/AVIF from Sanity's CDN.

## Publishing updates instantly

Pages cache Sanity content and refresh it at least once a minute. To make edits appear immediately after **Publish**, add a webhook in sanity.io/manage → **API → Webhooks**:

- URL: `https://YOUR-DOMAIN/api/revalidate`
- Dataset: `production`, trigger on Create, Update and Delete
- HTTP method: `POST`
- Secret: the same value as `SANITY_REVALIDATE_SECRET`

## Contact form

Messages are saved in Sanity (Studio → **Contact messages**) using `SANITY_API_WRITE_TOKEN`. The form never exposes the token to the browser. To also get an email for each message, add a second Sanity webhook filtered to `_type == "contactSubmission"` that points at your email service, or extend `src/app/(site)/contact/actions.ts`.

## Deploying (e.g. Vercel)

1. Push this folder to a Git repository and import it in Vercel.
2. Add the four environment variables from `.env.example`.
3. Add the production URL to Sanity's CORS origins, then set up the webhook above.
4. Point the domain at Vercel once you're happy with it.

## Project layout

```
src/app/(site)/          public pages, layout (header/footer), site.css
src/app/studio/          embedded Sanity Studio
src/app/api/revalidate/  Sanity webhook → cache refresh
src/components/          Header, Footer, HeroSlider, Modal/PopupCard, RichText, Icon …
src/sanity/schemaTypes/  content model
src/sanity/structure.ts  Studio sidebar (singleton pages + collections)
src/sanity/lib/data.ts   all data loading (Sanity, or the seed fallback)
seed/content.json        content scraped from the WordPress site
public/seed/             images scraped from the WordPress site
scripts/import-to-sanity.mjs
```

Once the content lives in Sanity, `seed/` and `public/seed/` are only used as a fallback. You can delete them, but then also remove the fallback in `src/sanity/lib/data.ts`.
