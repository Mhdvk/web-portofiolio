# PRD: Portfolio Website

**Owner:** Muhammad Mahdavikia Abdillah\
**Status:** Draft v0.1

## 1. Overview

A personal portfolio website that presents who I am, what I have done, and what I can build. It must let recruiters, lecturers, and collaborators understand my profile and best work within about 1 minute, whether they are recruiters, clients, lecturers, or peers.

### 1.1 Existing Website & Refactor Scope

A portfolio website already exists, but its design is not good enough. This project is a redesign and refactor of it, not a content rewrite.

- **Keep:** existing content (projects, certificates, text, images) and the Vercel deployment.
- **Change:** visual design (dark mode first), page structure (multi-page routing), code structure, and performance.

**Instructions for the coding agent**

1. Audit the current repo first (stack, pages, components, assets) and summarize it before changing anything.
2. Move the existing content into the content model in section 7 instead of rewriting the copy.
3. Do not reuse the old styling. Build a new design system (colors, typography, spacing) for dark mode.
4. Work in small steps on a separate branch and keep the site deployable on Vercel.
5. Remove an old page only after the new pages cover its content.
6. Finish with a short report of what was kept, changed, and removed.

## 2. Goals & Non-Goals

**Goals**

- Show a clear personal brand and strongest projects quickly.
- Organize experience, projects, and certificates so they are easy to filter and scan.
- Make contacting me (or opening CV/GitHub/LinkedIn) one click away.
- Be fast, responsive, and easy to update.

**Non-Goals (v1)**

- User accounts / login for visitors.
- Blog or comment system.
- Complex backend; content can be static or from a lightweight CMS/JSON.

## 3. Target Users

| User | What they want |
| --- | --- |
| Recruiter / HR | Skills, experience, CV, contact |
| Tech lead / interviewer | Project depth, tech stack, repo/demo links |
| Lecturer / peers | Achievements, certificates, organization history |
| Freelance clients | Past work, services, how to hire me |

## 4. Site Structure

Multi-page site with separate routes: / (Home), /about, /experience, /projects (+ /projects/\[slug\] detail), /certificates, /contact. Global navbar with EN/ID language switcher, and a footer with socials.

## 5. Functional Requirements

### 5.1 Home / Landing Page

- Hero: name, role/tagline, short intro, profile photo or illustration.
- CTAs: View Projects, Download CV, Contact Me.
- Featured projects (3 cards), quick stats (years, projects, certificates), tech stack strip.
- Short contact section/footer with social links.

### 5.2 About

- Short bio (who I am, education, interests).
- Skills grouped by area (frontend, mobile, backend, UI/UX, tools).
- Highlighted projects (links to Projects detail).
- Optional: timeline of education.

### 5.3 Experience

Categories (tabs or filter chips): **Organization**, **Certification**, **Work**, **Freelance**.

- Each entry: role, institution/client, period, short description, key achievements, tech/tools used.
- Sorted newest first; Work and Freelance can link to related projects.

### 5.4 Projects

Categories (filter): **UI/UX**, **Web**, **Mobile**, **Backend**.

- Project card: thumbnail, title, one-line summary, tags, category.
- Project detail page: problem, solution, role, tech stack, screenshots, outcome, links (live demo, GitHub, Figma/case study).
- UI/UX projects emphasize process (research, wireframe, prototype); Backend projects show architecture/API docs.
- Search + multi-tag filtering; "Featured" flag.

### 5.5 Certificates

Categories (filter): **Competition**, **Course**, **Webinar**, **Committee**.

- Entry: title, issuer/organizer, date, category, image/preview, credential link or ID.
- Grid view with lightbox preview; sorted by date; Competition entries can show rank/result.

* Every entry has a proof image (certificate scan, photo, or screenshot): JPG, PNG, or WebP.
* Images are added as files in the project (no admin upload page in v1) and auto-optimized to thumbnails.
* Clicking an entry opens a full-size lightbox with zoom; alt text is required.

### 5.6 Contact

- Separate /contact page with a form: name, email, subject, message.
- Validation, spam protection (honeypot or captcha), and clear success/error states.
- Submissions delivered to my email through Formspree (no backend needed).
- Also shows email, social links, and CV download.

### 5.7 Language Switcher (EN / ID)

- Switcher in the navbar; English is the default.
- Language is part of the URL (/en/..., /id/...) and the choice is remembered for the next visit.
- All UI text and content (project, experience, certificate descriptions) available in both languages.

## 6. Non-Functional Requirements

- **Performance:** Lighthouse ≥ 90 on all metrics; images lazy-loaded and optimized.
- **Responsive:** mobile-first; works on 360px up to desktop.
- **SEO:** meta tags, Open Graph preview, sitemap, semantic HTML.
- **Accessibility:** WCAG AA contrast, keyboard navigation, alt text.
- **Maintainability:** content stored in structured data (JSON/Markdown/CMS) so adding a project or certificate needs no layout change.
- **Theme:** dark mode as the default look, with an optional light mode toggle.

## 7. Content Model (per item)

- **Experience:** id, category, title, organization, startDate, endDate, description, highlights\[\], tags\[\]
- **Project:** id, category, title, summary, description, role, techStack\[\], images\[\], demoUrl, repoUrl, featured
- **Certificate:** id, category, title, issuer, date, image, credentialUrl, result

## 8. Suggested Tech Stack (to confirm)

Next.js or Astro + Tailwind CSS, content in MDX/JSON with EN/ID translations (i18n routing), deployed on Vercel. Figma for design.

## 9. Success Metrics

- Visitors reach Projects page within 2 clicks.
- CV download and contact clicks tracked (basic analytics).
- Page load < 2s on mobile 4G.

## 10. Milestones

1. Content collection and Figma wireframe
2. UI design (home, listing, detail)
3. Development: layout, pages, filtering
4. Content entry, SEO, testing
5. Deploy, custom domain, analytics

## 11. Open Questions

- Domain name: undecided; use the free vercel.app address until chosen.
