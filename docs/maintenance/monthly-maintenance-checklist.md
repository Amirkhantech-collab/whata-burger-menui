# Monthly Maintenance Checklist — Whataburger Menu Guide

One pass, roughly 30–45 minutes. Work top to bottom; a failed step stops the pass until it is understood (see `incident-response.md` if the site is affected). Record the date and outcome of each pass at the bottom.

## 1. Tree health

- [ ] `git status` — clean tree before starting; commit anything pending with a clear message.
- [ ] `npx tsc --noEmit` — passes.
- [ ] `npm run lint` — passes.
- [ ] `npm test` — all tests pass (18 as of Nov 2026; the count grows over time — what matters is zero failures).
- [ ] `npm run build` — succeeds, 78+ static pages.

## 2. Served-site checks

Serve the production build (`npm run start`) or use the live origin after deployment:

- [ ] `npm run check:site -- <baseUrl>` — robots, sitemap, all URLs 200, canonicals self-referencing, invalid URL 404.
- [ ] `npm run check:headers -- <baseUrl>` — all header checks pass (HSTS expected only after the deployment-day step).
- [ ] `npm run check:env` — no failures; warnings resolved before any deployment.

## 3. Security and dependencies

- [ ] `npm audit` (pipeline or owner's machine — the build sandbox blocks the audit endpoint) — review every finding; production-path criticals/highs become an immediate patch task (see the incident playbook §5).
- [ ] `npm outdated` — note patch-level updates; apply them deliberately, one package group at a time, re-running §1–2 after each. Majors are projects, not checklist items.
- [ ] Skim `git log` since the last pass — every change is expected and explained.

## 4. Content freshness

- [ ] `npm run check:freshness` — no tier OVERDUE. Current deadlines from the Nov 22, 2026 evidence: LTO prices **Dec 22, 2026** · core prices **Feb 20, 2027** · nutrition/allergens **May 21, 2027** (the script recomputes from the data — trust it over this line).
- [ ] If a tier is due within 30 days, schedule the Store #111 re-verification pass (official-site workflow from the phase 3–4 reports). Data changes only with new evidence, and sitemap dates move in the same change.
- [ ] Spot-check the outbound official links (menu, locator) still resolve.

## 5. After deployment only

- [ ] Search Console: Pages report (no unexpected 404s/indexing drops), Security & Manual Actions (clean).
- [ ] Host dashboard: latest deployment is the intended commit; environment variables unchanged (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`).
- [ ] Open the live site on a phone: homepage, one category, Drinks, prices, one product page — layout and tap targets sane.

## 6. Backup

- [ ] Copy the project folder (including `.git`) to the owner's second location, or push to the private remote if one has been approved and configured.
- [ ] Append the pass record below.

## Pass log

| Date | By | Result | Notes |
|---|---|---|---|
| 2026-11-23 | Muse (Phase 6B-5) | Pass (pre-deployment subset) | System created; site not yet deployed, so §5 items are pending by definition. |
