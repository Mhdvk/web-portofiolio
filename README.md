# Portfolio Website — Muhammad Mahdavikia Abdillah

Multi-page, dark-mode-first portfolio built with **Next.js (App Router)** and **Tailwind CSS**, featuring English (`en`, default) and Indonesian (`id`) i18n routing.

## Routes

- `/` — Redirects to `/en` (or saved language preference)
- `/en`, `/id` — Home (hero, stats, core stack, featured projects, contact CTA)
- `/en/about`, `/id/about` — Bio, skills by area, education, highlighted projects
- `/en/experience`, `/id/experience` — Filterable experience timeline
- `/en/projects`, `/id/projects` — Searchable & filterable projects (+ `/projects/[slug]` detail pages)
- `/en/certificates`, `/id/certificates` — Filterable certificates & achievements with lightbox
- `/en/contact`, `/id/contact` — Formspree contact form + direct channels

## Commands

```bash
npm install
npm run dev      # Start local dev server
npm run check    # TypeScript diagnostics (tsc --noEmit)
npm run build    # Production build
npm run start    # Start production server
```

## Environment

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FORMSPREE_ID` for the contact form.

## Deploy to Vercel

Push to GitHub and import in Vercel — Next.js is auto-detected.
