> For shared hosting use [the Hostinger export procedure](hostinger.md). The Next.js server directions below apply to Node hosting.

# Deployment checklist — Whataburger Menu Guide

Rewritten November 23, 2026 for the finished website (78-page production build, 66 sitemap URLs). This checklist assumes the owner already has a hosting arrangement and a domain — it does not select or recommend providers. The step-by-step companion is `docs/operations/production-owner-runbook.md` (§9), which explains each live check in plain language. **Do not deploy with placeholder values still in place.**

## 1. The two owner inputs (decisions — nothing to guess)

- [ ] Production domain, as a full URL with no trailing slash, e.g. `https://your-real-domain.com`
- [ ] A monitored contact inbox for the site's contact page

## 2. Configure them (environment variables — no code edits)

- [ ] Set `NEXT_PUBLIC_SITE_URL` to the production domain (see `.env.example`):
  - Local/testing: copy `.env.example` to `.env.local` and edit the values.
  - Hosted: set the same variables in the host's environment-variable settings.
- [ ] Set `NEXT_PUBLIC_CONTACT_EMAIL` to the monitored inbox.
- [ ] Confirm the placeholders are gone from the built site: after building, no page may reference `whataburger-menu-guide.example.com` or `hello@example.com`.
- [ ] `npm run check:env` reports **0 failures** with the real values set.

## 3. Verify locally before deploying

Run the full regression and confirm every line matches:

- [ ] `npm ci` — installs cleanly from the lockfile
- [ ] `npx tsc --noEmit` — no errors · `npm run lint` — no errors
- [ ] `npm test` — **19/19 pass**
- [ ] `npm run build` — finishes with **78 pages**
- [ ] `npm run check:freshness` — no tier overdue (deadlines: limited-time prices Dec 22, 2026 · core prices Feb 20, 2027 · nutrition May 21, 2027)
- [ ] A known-good Git commit exists for the exact code being deployed (`git status` clean)

## 4. Verify on the live domain (deployment day)

- [ ] **HTTPS works** on the production domain with a valid certificate, no browser warnings
- [ ] **HTTP redirects to HTTPS**, and only one preferred domain form serves the site (the other redirects to it)
- [ ] **Canonicals point at the real domain:** `npm run check:site -- https://your-real-domain.com` — all PASS (it fetches every one of the **66 sitemap URLs**, checks each returns 200 with a self-referencing canonical on the live domain, and probes an invalid menu URL)
- [ ] **Security headers are live:** `npm run check:headers -- https://your-real-domain.com` — all PASS, and the production Content-Security-Policy contains **no** `'unsafe-eval'` (that token is development-only)
- [ ] **HSTS — only now, and only if the two HTTPS items above hold:** enable `Strict-Transport-Security: max-age=31536000; includeSubDomains` at the host (no `preload` without a separate decision). Rationale: `docs/security/security-headers.md`
- [ ] **Robots & sitemap:** `/robots.txt` loads and references the sitemap on the real domain; `/sitemap.xml` lists the 66 URLs on the real domain
- [ ] **Genuine 404s:** an invalid address (e.g. `/menu/burgers/does-not-exist`) returns a real 404 status with the site's not-found page — not a redirect to the homepage (no soft 404s)
- [ ] **No private files exposed:** `/package.json`, `/.env.example`, and `/.git/config` return 404 on the live domain — deploy the build output, never the raw project folder
- [ ] **No production source maps** are served
- [ ] **Contact works:** the contact page's email action opens a message to the real monitored inbox; send a test
- [ ] **Key pages eyeballed** on a real phone and a desktop: homepage, one category page, one product page, `/menu-prices` — layout, images, and tables all render
- [ ] **Backup exists off this computer:** a copy of the whole project folder (including `.git`) in a second owner-controlled location, or a **private** git remote — the repository contains the full research and strategy record and must never be made public
- [ ] **`npm audit` run once** on a normal machine or in the host's pipeline (it is blocked inside the development sandbox this project was built in, so dependency-vulnerability status is unknown until this is done). Note the result; follow the runbook's "Updating dependencies safely" procedure for any fix — never `npm update` blindly

## 5. Search Console & after launch

- [ ] Add the property in Google Search Console and **submit the sitemap** (requires the live domain — cannot be done locally)
- [ ] In the first week, re-run `check:site` against the live domain and review Search Console for crawl errors and any security issues
- [ ] Follow the runbook's schedule: first-24-hours, first-7-days, and first-30-days checks, then weekly/monthly maintenance (`docs/maintenance/`)
- [ ] **Honesty rule:** do not claim rankings, traffic, PageSpeed/Core Web Vitals scores, or live indexing status until each has actually been measured on the live domain

---

*History: this checklist replaces the October 17, 2026 version, which described the pre-verification scaffold (14 sitemap URLs, values awaiting verification, configuration by editing `lib/site.ts`). The menu-verification method that version sketched was carried out in full during November 2026 and is documented in `docs/data-sources.md` and the phase reports in `docs/verification/`.*
