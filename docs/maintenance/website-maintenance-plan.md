# Website Maintenance Plan — Whataburger Menu Guide

The long-term care plan for the v1 site. Everything here is free and local: existing npm commands, four small scripts in `scripts/`, and the project's own documentation. There is no paid monitoring service and no external dependency. The monthly checklist (`monthly-maintenance-checklist.md`) is the operational version of this plan.

## The maintenance system at a glance

| Check | Tool | How often |
|---|---|---|
| Automated test suite (data, SEO, security config) | `npm test` | Every change; monthly |
| Types + lint | `npx tsc --noEmit` · `npm run lint` | Every change; monthly |
| Production build health | `npm run build` | Every change; monthly |
| Security headers on the served build | `npm run check:headers` | Every change; monthly |
| Environment configuration sanity | `npm run check:env` | Before deployment; monthly |
| Sitemap/robots/canonicals/404 (served or live) | `npm run check:site -- <baseUrl>` | After deployment: monthly; after any routing change |
| Menu-data freshness deadlines | `npm run check:freshness` | Monthly (it exits non-zero when a tier is overdue) |
| Dependency vulnerabilities | `npm audit` (deployment pipeline / owner's machine — blocked in the build sandbox) | Monthly |
| Dependency freshness | `npm outdated` | Monthly, informational |

Serve the production build locally for the served checks: `npm run build && npm run start` (then pass `http://localhost:3000` — or the port you used — to the scripts).

## Technical monitoring

- **Availability / HTTP errors:** after deployment, `check:site` against the live origin proves every sitemap URL answers 200. For between-checks awareness, any free uptime pinger is optional and owner-approved only — none is configured.
- **Broken internal links:** the test suite + `check:site` canonical pass cover the sitemap set; internal link integrity was crawl-verified in 6B-3/6B-4 and is re-verified whenever routes change.
- **Broken external source links:** the site links out to official Whataburger pages (menu, locator). Spot-check them in the monthly pass — a moved official page means updating `lib/menu/evidence.ts`, an owner-visible content change.
- **Unexpected 404s:** after deployment, Search Console's Pages report shows URLs Google found broken; review it monthly. Locally, `check:site` proves invalid URLs 404 *on purpose* and valid ones don't.
- **Build health:** a green `npm run build` + `npm test` is the definition of a healthy tree. Never leave the repo in a failing state.

## Security monitoring

- **Dependencies:** monthly `npm audit`; patch-level updates are applied deliberately — targeted, one package at a time, followed by the full regression (tsc, lint, tests, build, header/site checks), following the "Updating dependencies safely" procedure in the owner runbook. Never `npm update` blindly. Major-version updates are projects, not maintenance.
- **Environment:** `check:env` before every deployment and monthly; the two public variables are the only ones that exist. Any new variable needs a line in `.env.example` and a note in `docs/security/security-audit.md` — and a hard stop if it is ever a real secret proposed as `NEXT_PUBLIC_*`.
- **Headers:** `check:headers` after any `next.config.ts` change and monthly against production.
- **Configuration drift:** the repo is under git (since 6B-5). `git status` / `git diff` before and after every session; commit working states with clear messages. An unexplained diff is a stop-and-ask event.

## Content monitoring (the freshness policy)

Approved review deadlines — **review** deadlines, not accuracy guarantees:

- **Limited-time prices: 30 days** from verification.
- **Core prices: 90 days.**
- **Nutrition and allergens: 180 days**, or sooner when a recipe change is known.

Current cycle (evidence dated November 22, 2026): LTO review by **December 22, 2026** · core prices by **February 20, 2027** · nutrition/allergens by **May 21, 2027**. `npm run check:freshness` recomputes these from the data itself and fails loudly when a tier passes its deadline.

A re-verification pass means re-reading the official menu at Store #111 (the workflow in the phase 3–4 reports) and updating the canonical data **with the new evidence date** — never editing a figure without new evidence, and never quietly extending a deadline. When data changes, update the sitemap `lastModified` for the affected tier in the same change.

## Changes that require the owner's approval

- Any change to verified menu data (prices, nutrition, allergens, ingredients, product status).
- Adding or removing pages, routes, or product eligibility.
- Dependency major updates; adding any new dependency.
- Any CSP loosening or security-header change beyond the documented HSTS step.
- Domain, hosting, or monetization changes (including anything that would make the site "commercial" under a free host's terms).
- Adding a git remote or uploading the code anywhere.

---

## Launch-period and recurring schedule (added Phase 6B-6)

Realistic for one person, zero budget. The monthly checklist remains the detailed monthly procedure; this schedule sets the cadence around it.

### After launch
- **First 24 hours:** confirm the live site loads on desktop and phone; run `npm run check:site -- https://<domain>` and `npm run check:headers -- https://<domain>` against the live origin (all must pass); confirm HTTPS works, http:// redirects to https://, and the non-preferred domain form (www vs non-www) redirects to the preferred one; submit the sitemap in Search Console; open one product page, the Drinks page, and the price table and eyeball them.
- **First 7 days:** re-run the live `check:site` once; check Search Console for crawl errors or security issues; confirm no unexpected 404s; verify the contact email shown on the site is the real inbox and send it a test message.
- **First 30 days:** first full monthly checklist pass; first `npm audit` in a normal environment (pipeline or owner's machine); review Search Console indexing (sitemap URLs being picked up); confirm the backup copy exists off this machine (folder copy or approved private remote).

### Recurring
- **Weekly (≈10 minutes):** open the live site on a phone; glance at Search Console for errors/security flags; note anything odd in the incident log if it happens.
- **Monthly (≈30–45 minutes):** the full monthly checklist — tree health, served/live checks, `npm audit` + deliberate patch updates, `check:freshness`, outbound-link spot check, backup copy, pass log entry.
- **Quarterly (≈1 hour):** recovery and security review — re-run the restore drill (clone → `npm ci` → tests → build) in a scratch folder; re-read `docs/security/security-audit.md` and confirm nothing has drifted (headers, env vars, git state); review dependency majors as a possible project; confirm the incident log and maintenance pass log are current.
