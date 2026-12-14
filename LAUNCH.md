# Launch tracker: ativaitsolutions-next

Single source of truth for what is done and what is pending before and during
the switch from the staging domain to the production domain.

- **Staging (now):** https://new.ativaitsolutions.com (live, `noindex`)
- **Production (goal):** https://ativaitsolutions.com (+ www)
- **CMS:** https://cms.ativaitsolutions.com (Payload, same VPS)
- **Host:** VPS + aaPanel, Docker. Container `ativa-next` on `127.0.0.1:3002`,
  aaPanel Nginx reverse-proxies the public domain to it.

How to use this file: keep every box honest. Anything still unchecked when we
move to the production domain is a release blocker or a known-gap we accept on
purpose. Update it in the same commit as the change it tracks.

---

## A. Infrastructure / deploy

- [x] Repo on GitHub: `AtivaITSolutions/ativaitsolutions-next`
- [x] Docker build files: `Dockerfile` (standalone), `.dockerignore`, `docker-compose.yml`, `.env.example`
- [x] `output: "standalone"` in `next.config.ts`
- [x] Built and running on the VPS (`docker compose up -d --build`)
- [x] Staging domain `new.ativaitsolutions.com` + SSL + reverse proxy (aaPanel)
- [x] CMS `FRONTEND_URLS` includes staging + prod domains
- [x] Staging kept out of search: `robots.ts` + `robots: noindex` metadata, driven by `SITE_INDEXABLE` (false on staging)
- [ ] `sitemap.ts` added (currently none; needed before go-live for SEO)
- [ ] TLS protocols tightened to 1.2/1.3 in aaPanel (optional)

## B. Production go-live checklist (do these when switching to ativaitsolutions.com)

Run top to bottom. Nothing here needs a code change except the rebuild.

1. [ ] DNS: A records `@` and `www` -> VPS IP
2. [ ] aaPanel: add site `ativaitsolutions.com` (+ `www`), Static type, no DB
3. [ ] aaPanel: SSL (Let's Encrypt) for both, then Force HTTPS
4. [ ] aaPanel: Reverse proxy -> `http://127.0.0.1:3002` (same container)
5. [ ] On the VPS, edit `/www/docker/ativaitsolutions-next/.env`:
       - `NEXT_PUBLIC_SITE_URL=https://ativaitsolutions.com`
       - `SITE_INDEXABLE=true`
6. [ ] Rebuild so the canonical host + indexable flag bake in:
       `git pull && docker compose up -d --build`
7. [ ] Verify `https://ativaitsolutions.com/robots.txt` now allows crawling
8. [ ] aaPanel: 301 redirect `new.ativaitsolutions.com` -> `https://ativaitsolutions.com`
9. [ ] CMS `.env` `FRONTEND_URLS` already lists the prod domain (verify, no change expected), then `docker compose up -d` in the CMS folder
10. [ ] Submit `sitemap.xml` in Google Search Console; request indexing
11. [ ] Set up 301s from old WordPress URLs to the new pages (see `legacyUrl` in `src/data/services.ts`)

## C. Content still on template / placeholder (replace before or soon after launch)

Source of truth for each seam is noted. Check off as real Ativa content lands.

- [ ] Home sections copy: Hero, About, Testimonials, Pricing, Faq, Process, Awards, Partners (hardcoded in `src/components/sections/`)
- [ ] Services: real `stats` numbers (only 4.8 Google rating is real) in `src/data/services.ts`
- [ ] Services + everything else: replace `framerusercontent.com` images with own / Payload assets (`src/lib/framer.ts`, update `images.remotePatterns`)
- [ ] Projects: real project content (`src/data/projects.ts`)
- [ ] Legal pages: real Terms + Privacy copy (`src/components/sections/inner/Legal.tsx`)
- [ ] Contact form wired to a real endpoint (`src/components/sections/Contact.tsx`, currently TODO)
- [ ] Newsletter form wired (`src/components/sections/inner/BlogSections.tsx`, currently TODO)

## D. CMS-side prerequisites (so the landing pages have real data)

These run in the CMS repo (`my-cms`), not here. Migrations auto-apply on CMS
rebuild; seed scripts are manual. See the CMS `DEPLOY.md`.

- [ ] Industries live: `docker compose exec payload pnpm payload run src/scripts/seed-industries.ts`
- [ ] Locations live: `... src/scripts/seed-locations.ts`
- [ ] Seller categories live: `... src/scripts/seed-seller-categories.ts`
- [ ] Move home / services / projects content into Payload collections/globals (one section at a time)

---

_Last updated: 2026-12-14. Keep this current._
