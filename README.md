# Agenzo: Next.js port of the Framer site

A Next.js 16 + Tailwind CSS 4 + Motion (Framer Motion) rebuild of the full **Agenzo** site. Every value comes straight from the Framer project through the Framer MCP: layer sizes, padding, gaps, color styles, text styles, breakpoints, appear/hover/scroll effects, springs and easings.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Structure

```
src/
  app/globals.css          Design tokens: Framer color styles, 38 text-style presets (t-*), breakpoints, easings
  app/layout.tsx           Fonts (Clash Display via Fontshare, Inter via Google Fonts), metadata
  app/page.tsx             Home page sections in canvas order
  lib/framer.ts            Asset URL helpers + Framer spring/tween presets
  lib/useBreakpoint.ts     phone < 810 ≤ tablet < 1440 ≤ desktop (same as Framer)
  data/                    CMS content (projects, blog) pulled from the Framer CMS
  components/fx/           WordReveal (Framer text effect), RollText (button hover), Ticker, Counter
  components/ui/           Buttons, Caption, SocialIcon, Avatar, LoadingBar, ScrollBar, NavLink, cards
  components/sections/     Header, Menu, Hero, About, Projects, Members, Testimonials, Partners,
                           Showreel, Awards, Process, Pricing, Faq, Blog, TextTicker, Contact, Footer, Shell
```

## Routes

| Route | Framer page | Template |
|---|---|---|
| `/` | Home | main (light header) |
| `/about-us` | Studio | inner (dark header) |
| `/services` | Services | inner |
| `/project`, `/project/[slug]` | Project list + CMS detail (7 projects) | inner |
| `/blog`, `/blog/[slug]` | Blog list + CMS detail (6 posts) | inner |
| `/contact` | Contact | main |
| `/terms-of-use`, `/privacy-policy` | Legal pages | inner |
| any unknown URL (incl. `/404`) | 404, via `app/not-found.tsx` | main |

Inner-page sections live in `components/sections/inner/`. All routes are statically generated.

## Breakpoints

Tailwind is configured with Framer's breakpoints: base classes = **phone**, `md:` = **tablet (≥810px)**, `xl:` = **desktop (≥1440px)**.

## Things to wire up / know

- **Images and videos** load from `framerusercontent.com` (the Framer asset CDN). Download them into `/public` before launch if you don't want to depend on Framer hosting.
- **Contact form and newsletter** have TODOs (`Contact.tsx`, `BlogSections.tsx`): point them at your API route or form service.
- **Adding projects/posts**: edit `src/data/projects.ts` / `src/data/blogs.ts`; detail pages are generated from those arrays.
- **Showreel** uses a placeholder YouTube ID (`YOUTUBE_ID` in `Showreel.tsx`), because the Framer YouTube component was left on its default video.
- **Icons**: Framer's Phosphor icon set is replaced by `@phosphor-icons/react` (same icons). The arrow/chevron set in Framer is a different icon library, so those use the closest Phosphor equivalents.
- **Omitted on purpose**: Framer's "New Template Card" marketplace badge and the "Layout Jump Preventer" helper.
- Fonts: Clash Display comes from Fontshare (free licence from the Indian Type Foundry). If you self-host it, update `layout.tsx`.
