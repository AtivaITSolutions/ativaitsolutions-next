# Agenzo theme: notes for Claude Code

This folder is a Next.js 16 + Tailwind CSS 4 + Motion rebuild of the "Agenzo" Framer template, made in a claude.ai session using the Framer MCP. Sizes, spacing, colors, text styles, breakpoints and animations were copied from the Framer source, so keep them the same unless the user asks for a change.

Next goal: this theme becomes a front end driven by **Payload CMS** (self-hosted on the user's VPS, MongoDB). The user will replace the images, videos and logos with their own company assets.

## Stack and conventions
- Next.js 16 App Router with `cacheComponents` and `partialPrefetching` turned on (next.config.ts). `params` is a Promise; detail pages use `generateStaticParams`.
- Tailwind v4 runs through the `@tailwindcss/turbopack` loader rule in next.config.ts. **Don't remove that rule**, or the CSS build breaks at `@theme`.
- Breakpoints match Framer's: base classes = phone, `md:` = tablet (≥810px), `xl:` = desktop (≥1440px).
- Design tokens (colors, fonts, easings) live in `src/app/globals.css` `@theme`. Typography uses the `.t-*` preset classes in globals.css (for example `t-h2`, `t-p16-lh24-sb`). Reuse these presets and don't write raw font sizes.
- Animation building blocks are in `src/components/fx/`: WordReveal, RollText, Ticker, Counter. Use them so motion stays consistent.
- Layout: `Shell` in `components/sections/Shell.tsx`. `template="main"` gives the light header (Home, Contact, 404); `"inner"` gives the dark header (every other page).

## Where content lives (the seams to move into Payload)
- `src/data/projects.ts` → Projects collection (7 items; see the `Project` type for its fields).
- `src/data/blogs.ts` → Posts collection (6 items; see the `Blog` type).
- Copy written directly into the section components (Hero, About, Members, Testimonials, Pricing, Faq, Process, Awards, Partners, Footer, Legal TERMS/PRIVACY data in `sections/inner/Legal.tsx`, ServiceCards). Move these into Payload globals or blocks, one section at a time.
- Media: every image and video URL goes through `img(id)` / `asset(id)` in `src/lib/framer.ts`, and both currently point at framerusercontent.com. Replace them with Payload media (upload field → URL) and update `images.remotePatterns` in next.config.ts for the new host.
- Forms with a TODO: the contact form (`sections/Contact.tsx`) and the newsletter (`sections/inner/BlogSections.tsx`).

## Rules for the Payload integration
- Keep the components presentational: pass content in as props, and fetch in the page or route files.
- `cacheComponents` is on, so wrap Payload fetches in `'use cache'` functions (with `cacheTag`/`cacheLife`), or put request-time data inside `<Suspense>`. Revalidate tags from Payload `afterChange` hooks.
- Small UI changes are fine. Keep the spacing, the type presets and the motion timings so the premium feel survives.

## Payload integration — done so far
- **Blog is live from Payload** (collection `posts`, 92 items). Seams:
  - `src/lib/posts.ts` — client-safe types (`PostCard`/`PostDetail`), `BRAND_AUTHOR`, `coverGradient`, `CMS_URL`. Import this from client components (never `cms.ts`, which pulls `next/cache`).
  - `src/lib/cms.ts` — server fetchers `getPosts`/`getPost`/`getPostSlugs`, each `'use cache'` tagged `posts` / `posts:<slug>` with `cacheLife("hours")`.
  - `src/app/api/revalidate/route.ts` — purges those tags on the CMS `afterChange` ping (`x-revalidate-secret` = `REVALIDATE_SECRET`).
  - Posts have no cover image/author in the CMS, so cards/hero use a deterministic on-brand gradient (`coverGradient`) and fall back to the Ativa brand author. Add `coverImage`/`author` in the CMS and they override automatically.
  - Detail page renders the post's WordPress `bodyHtml` inside the original shell (title hero + meta table + sticky author rail). Body styled by `.article-html` in `globals.css`. The old Framer `sub[]/desc[]` 2-image layout is gone (freeform HTML can't fill fixed slots).
  - `src/data/blogs.ts` is now unused (left in place; safe to delete).
- **Env:** `NEXT_PUBLIC_CMS_URL` (defaults to the live CMS in code) and `REVALIDATE_SECRET` live in `.env.local` (gitignored). `REVALIDATE_SECRET` must match the CMS `.env`.
- **Still on template content:** home sections (Hero/About/Members/…), Services, Projects, legal pages, forms (contact + newsletter still TODO).

## Run
`npm install` · `npm run dev` · `npm run build` (all routes are statically generated)

## Services — detail template (2026-12-09)
- `src/data/services.ts` is the single source for `/services` cards (grouped by `category`: SEO / Marketing / Development / E-Commerce) and `/services/[slug]` (13 real Ativa services from the live-site menus, each with `legacyUrl` for future 301s). Copy is written; `stats` are PLACEHOLDERS except the 4.8 Google rating; images still Framer; field shape (facts/overview/features/stats/process/tools/faqs) is meant to become Payload array fields on the `services` collection.
- Template UI: `src/components/sections/inner/ServiceDetail.tsx` (hero + facts card → hero image → overview → features grid → dark stats band → process → tools ticker → other services → dark CTA). Page adds the shared `Faq` (now takes `items`/`caption`/`title` props) + `TextTicker`.
- `/services/[slug]` uses `export const instant = false` + top-level `await params` so unknown slugs return a real 404 (`dynamicParams` is not allowed with cacheComponents; reading params inside <Suspense> made notFound() return 200).
