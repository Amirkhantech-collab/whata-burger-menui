# Phase 6B-4 — Final Website QA & Deployment Readiness

**Project:** Whataburger Menu Guide (v1 only — `~/workspace/whataburger-menu-guide/`)
**Phase:** 6B-4
**Date:** November 23, 2026
**Reference store:** Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412, USA

> **Outcome in one line:** the full production build was audited route by route, and the audit found real defects — all in accessibility and production configuration, none in the verified data: **broken heading order on 5 pages, two colour-contrast failures, a framework fingerprint header, and a hardcoded placeholder contact email.** All are fixed and re-verified on the served build. One requirement could not be completed in this environment — true visual/device inspection (see §2, stated plainly, with the attempt documented). **The site is not deployed; deployment awaits your approval and a domain/hosting decision (§12–14).**

---

## 1. Total routes audited

**66 of 66 sitemap routes** fetched and inspected from the served production build (status, size, error markers, noindex, heading structure), plus `/robots.txt`, `/sitemap.xml`, and invalid-URL probes (excluded product, nonexistent product, nonexistent category, nested invalid path, case variants, trailing-slash variants). Results: every valid route returns 200 with complete content (no blank or undersized pages, no error text, no `noindex`); every invalid route returns a genuine 404; trailing-slash variants return the single consistent 308 redirect to the canonical URL. The build contains 78 static pages + the proxy, as before. Representative pages from every category and every route group (home, hub, all 7 categories, product pages in 5 categories, prices, nutrition, allergens, locations, sources, about, contact, privacy, disclaimer) were individually examined.

## 2. Desktop and mobile inspection results — LIMITATION, stated plainly

**True visual inspection was not possible in this environment, and this report does not claim it.** What was attempted: a browser task was opened against the locally served site (`http://localhost:3130/`) — the available browsers **refused the navigation** ("invalid_request", tab stayed blank); the site runs on this machine's private network, which neither the cloud browser nor the user's device browser can reach, and public deployment is (correctly) not authorized. No screenshots exist and none are claimed.

What was verified instead, from the served production HTML and the stylesheet: semantic layout structure on every page (header/nav/main/footer landmarks, skip link), the responsive class system (fluid grids, `overflow-x-auto` wrappers on every wide table, `min-w` tables scroll inside their containers rather than the page), no fixed pixel widths on layout containers, no images to overflow, and text content complete at every route. **Residual risk, honestly:** pixel-level issues (an awkward wrap, a cramped card at one specific width) cannot be excluded without a device pass. The cheapest closure is a 5-minute look on the user's own phone/laptop against the local build or immediately after deployment — listed as a required post-deployment step in §14.

## 3. Accessibility findings and fixes

**Found and FIXED:**
1. **Heading-order skips on the four standard category pages** (burgers, breakfast, chicken, sides): H1 was followed directly by card H3s with no H2. → An "Menu items" H2 section heading now wraps the filter + grid on those pages.
2. **Heading-order skip on the Drinks page:** configuration labels were H5 directly under H2 family headings (skip of two levels, 100+ instances). → Variant disclosure summaries now carry an H3 (valid heading content inside `<summary>`), and configuration labels are H4 — a valid chain in both the family context (H2→H3→H4) and the standalone context (H2 section → H3 product → H4). **Re-audit of all 66 pages after the fix: zero heading skips anywhere.**
3. **Contrast failure — nutrition "unit as displayed" text** at #A8A29E on white = **2.52:1** (AA needs 4.5:1). → Changed to #78716C (**4.80:1**, pass) in the `.nf` stylesheet; verified present in the built CSS.
4. **Contrast failure — white text on orange-600 buttons** (#EA580C) = **3.56:1**. Five text-bearing buttons affected (homepage CTA, 404 page, filter clear, price-table reset, contact submit). → All now use orange-700 (**5.18:1**, pass) with an orange-800 hover. No other white-on-orange-600 usages exist.

**Checked and passing (computed WCAG ratios):** body text 7.30:1 · secondary text 4.80:1 (white) / 4.59:1 (cream) · links (orange-700) 5.18:1 · chips 6.38:1 and 8.15:1 · verified badge 7.29:1 · disclosure text 4.63:1.

**Checked in markup:** every form control has a label (search, category filter + sort, price search/category/sort — visible or screen-reader labels); tables carry captions and `scope="col"/"row"` headers; a global `:focus-visible` outline style covers links, buttons, inputs, selects and summaries; the skip link targets `<main id="main">`; disclosure content uses native `<details>/<summary>` (keyboard-operable by default); link text is descriptive throughout; there are no images (no alt-text surface) and no autoplaying or looping animation (transitions are hover-state only, so no reduced-motion hazard was found). Navigation chips (~28 px tall) meet the WCAG 2.2 AA target-size minimum (24 px) but are below the 44 px platform guideline — recorded, not redesigned, as a system-wide design token decision for the owner.

**Not performed:** a live screen-reader or manual keyboard walkthrough — impossible without a reachable browser (§2). The markup-level evidence above is what can honestly be claimed; a keyboard pass joins the post-deployment checklist in §14.

## 4. Performance measurements (local production build — laboratory figures only)

| Route | Raw HTML | Gzip wire |
|---|---|---|
| `/` | 91,241 | 14,725 |
| `/menu` | 48,013 | 8,795 |
| `/menu/burgers` | 61,378 | 8,553 |
| `/menu/drinks-shakes` | 485,827 | 31,185 |
| `/menu-prices` | 243,124 | 18,528 |
| Product page (Patty Melt) | ~48,400 | ~8,800 |

Assets: **one CSS file for the entire site, 25,059 bytes**; total JavaScript across **all** build chunks is 817,605 bytes, of which any single page loads only its route's subset (framework runtime + at most one small island — search, filter, or price table). System font stack (zero webfont cost). Every page is prerendered and cache-served (`x-nextjs-cache: HIT`); the only dynamic element is the proxy, which passes valid paths through untouched. The Drinks page's previously optimized size is preserved exactly. **No Core Web Vitals or field data is claimed** — none can exist before deployment; these are payload measurements only.

## 5. Data accuracy checks

Cross-surface spot checks against the canonical records (product page ↔ price table ↔ category ↔ Drinks ↔ search), all passing: Patty Melt $8.79 / 950 Cal (product page; price-table row verified at row level — the price and product link are in the same `<tr>`; note the `$` and digits are separate SSR text nodes, which is normal React output and renders as "$8.79") · Taquito $3.79 / 435 Cal with cholesterol shown as "345 g (unit as displayed)" · Big Ranch Wrap $3.00 / 420 · Garden Salad configurations $8.69 / $5.99 · Drinks page shows White Chocolate Raspberry **Shake and Malt as distinct variants**, Water at its genuine verified $0.00, and **no Family-Size Drink content** · Green Chile Double appears on the Burgers page with **no price attached** (unverified state) · the standing automated suite (17 tests) enforces the invariants sitewide: verified-price-requires-evidence, missing-never-zero, historical products absent from listings/search/prices/sitemap, cholesterol unit preserved, WCR de-duplication, family structure. No canonical data was changed in this phase.

## 6. SEO regression results

Full re-check, all passing: sitemap = 66 canonical URLs (48 product pages included; excluded/historical absent — now test-enforced); robots allows all and references the sitemap; canonicals self-referencing on all 66 pages; metadata unique sitewide (the 6B-3 title fix holds — single suffix on all 48 product pages); exactly one H1 per page; zero orphan pages; zero broken internal links (69 targets); breadcrumbs present visually and as structured data; all JSON-LD valid and matching visible content; genuine 404s (proxy) re-verified; no duplicate content (family consolidation intact). No new pages or keyword content were introduced.

## 7. Security findings

- **No secrets exist in the codebase** — no API keys, tokens, or credentials in source; the only configuration values are the two public ones below. `.env.example` contains no secrets and documents the setup.
- **FIXED — framework fingerprint:** the production server sent `X-Powered-By: Next.js`. `poweredByHeader: false` is now set; verified absent from served responses.
- **FIXED — placeholder contact email was hardcoded:** `CONTACT_EMAIL` now reads the `NEXT_PUBLIC_CONTACT_EMAIL` environment variable with the placeholder as fallback, and `.env.example` documents it — deployment no longer needs a code edit for either public value. **The placeholder itself (`hello@example.com`) remains until the owner supplies a real inbox — a deployment blocker of the cosmetic kind, listed in §14.**
- **Placeholder domain:** references exist in exactly one code location (`lib/site.ts` fallback) plus `.env.example` — by design (§6B-3), switched by `NEXT_PUBLIC_SITE_URL` at deploy time. No `localhost` or development URLs anywhere in application code.
- **Dependency audit limitation:** `npm audit` could not run — this environment's package-registry policy blocks the audit endpoint (the command was attempted; the registry returned a policy denial). The production dependency set is minimal and mainstream (`next`, `react`, `react-dom` only). **Recommendation:** run `npm audit` in the deployment pipeline (or locally on the owner's machine) before launch and on each dependency update; no vulnerabilities are asserted either way.
- No unsafe redirects (the only redirects are the framework's trailing-slash 308s), no user input reaches a server (the contact form composes a `mailto:` on the visitor's own device; search/filter state never leaves the browser), no debug mode in the production build, error pages are the site's own generic 404.

## 8. Browser interaction results

Live click-testing was not possible (same reachability limit as §2 — recorded, not disguised). What was verified instead, control by control, from the served markup + component behaviour + the data-layer tests: every control's label matches its function; search matches names **and aliases** ("coffee" → Hot Coffee, "orange juice" → Simply Orange® Juice — test-asserted); the price table's filter/sort/reset operate on the 142 verified rows (row data fully server-rendered — 143 `<tr>` in the initial HTML — so content exists before any interaction); category filter has labelled search/sort/limited-time controls and a clear-filters action; empty states exist and are honest for search, filters, and the two empty categories; breadcrumbs, product links, price-row links, and external source links (official locator) resolve to valid destinations (all internal targets return 200). **Residual:** the actual click/typing feel is unverified until the §14 device pass.

## 9. Files changed

- `app/menu/[category]/page.tsx` — "Menu items" H2 section on standard category pages.
- `components/DrinksExperience.tsx` — H3 inside variant summaries; configuration labels H5 → H4.
- `app/globals.css` — `.nf` unit-span colour #A8A29E → #78716C.
- `app/page.tsx`, `app/not-found.tsx`, `components/CategoryFilter.tsx`, `components/PriceTable.tsx`, `components/ContactForm.tsx` — primary buttons orange-600 → orange-700 (hover orange-800).
- `next.config.ts` — `poweredByHeader: false`.
- `lib/site.ts` — `CONTACT_EMAIL` environment-overridable.
- `.env.example` — documents `NEXT_PUBLIC_CONTACT_EMAIL`.
- `docs/verification/phase-6b-4-final-qa-and-deployment-readiness.md` — this report.

No canonical menu data, no routes, and no content were changed.

## 10. TypeScript, ESLint, test, and build results

- **TypeScript** (`npx tsc --noEmit`): **pass, zero errors.**
- **ESLint** (`npm run lint`): **pass, zero errors.**
- **Tests** (`npm test`): **17/17 pass** (data validation, migration, price table, drinks view + corrections, product pages, proxy logic, SEO foundation, projection).
- **Production build** (`npm run build`): **pass — 78 static pages + proxy.**
- **Post-fix smoke tests** on the served build: heading order clean on all 66 pages; `X-Powered-By` absent; category H2 present; Drinks heading chain correct (no H5 remains); contrast colour present in built CSS; 404 behaviour unchanged.

## 11. Remaining issues

1. **Visual/device QA outstanding** (§2) — the one genuine gap; needs the owner's device or a deployed URL. Includes the manual keyboard walkthrough.
2. **Real contact email not set** — placeholder fallback until the owner provides an inbox (env var ready).
3. **Final domain not chosen** — by standing decision; the placeholder fallback remains in configuration by design.
4. **`npm audit` not runnable in this environment** (§7) — run it in the deployment pipeline.
5. Standing freshness deadlines unchanged: limited-time prices due review ~December 22, 2026; core prices ~February 20, 2027; nutrition/allergens ~May 21, 2027.

## 12. Deployment readiness verdict

**READY to deploy, pending three owner decisions: (a) hosting choice, (b) the launch URL (a free provider subdomain is enough to start; a custom domain can be attached later), (c) a real contact email.** The codebase needs no further changes to deploy: it builds clean, is fully static/prerendered, and reads its public configuration from environment variables. Framework/runtime: **Next.js 16.4.2 on Node.js ≥ 20.9** (this machine runs Node 24), React 19. Build command `npm run build`; start command `npm start` (or the platform's native Next.js handling). HTTPS is provided by every candidate host below at no cost and is required — the configured site URL must be the `https://` origin.

## 13. Zero-budget deployment recommendation

Free-tier terms below were checked on November 23, 2026 against published summaries of the vendors' own plan pages; **terms change and no free tier is permanent** — re-check the vendor's page at deploy time.

- **Vercel — Hobby (free) — RECOMMENDED for launch.** Vercel maintains Next.js, so everything this build uses works natively with zero configuration: Cache Components prerendering, the proxy (which runs per `/menu/*` request), static caching, HTTPS, preview deployments. Free allowances (100 GB transfer/month, ~1M function invocations/month, ample build minutes) are far above this site's needs. **The one serious caveat: Hobby is restricted to personal, non-commercial use — advertising (including AdSense), affiliate-led purpose, or any monetization counts as commercial under Vercel's fair-use guidelines and requires the paid Pro plan.** While the site carries no ads and sells nothing, Hobby is compliant; the moment monetization is planned, budget for Pro or migrate first.
- **Cloudflare Pages/Workers (free) — the fallback.** Static assets are unmetered and commercial use is allowed, but Next.js runs through the OpenNext adapter on Workers (free: 100k function requests/day, tight per-request CPU limits), and support for this build's exact feature set (Cache Components + proxy) is **not established** — it would need a throwaway test deployment and verification of the 404 behaviour before being trusted. More moving parts, no cost advantage at this scale.
- **Netlify (free)** — now credit-based (a small monthly credit pool that deploys and bandwidth consume); workable but the tightest free allowance of the three, with Next.js via its runtime adapter. Not recommended over the two above.

**Recommendation:** launch on **Vercel Hobby** on its free subdomain (e.g. `whataburger-menu-guide.vercel.app`) with `NEXT_PUBLIC_SITE_URL` set to that origin; attach a custom domain later if/when one is purchased (a domain is **not** required to launch, and purchasing one is the owner's money decision — he has stated he currently has no payment method, which makes the free subdomain the only zero-budget path today). Treat the Hobby commercial-use line as a hard trigger: no AdSense or affiliate links while on Hobby.

## 14. Exact next steps after approval

1. Owner approves the host (recommendation: Vercel Hobby) and confirms the launch origin (free subdomain, or a custom domain if he chooses to buy one).
2. Create the hosting account (owner's own account; free; no payment method required for Hobby) and import/connect the project — or deploy from the project folder with the platform CLI.
3. Set environment variables in the host dashboard: `NEXT_PUBLIC_SITE_URL=https://<launch origin>` and `NEXT_PUBLIC_CONTACT_EMAIL=<real inbox>` (owner supplies the inbox).
4. Deploy; then validate on the live origin: `/robots.txt` and `/sitemap.xml` show the real domain; one product page's canonical is its own URL; an invalid menu URL returns a genuine 404; the contact page shows the real email.
5. **Device pass (closes the §2 gap):** owner opens the live site on his phone — homepage, one category, Drinks, prices, one product page — checking layout, tap targets, and the mobile menu; plus a keyboard pass on desktop (Tab through search, filters, disclosures).
6. Run `npm audit` once in the pipeline (§7) and address anything critical before announcing the site.
7. Google Search Console: add the property, verify ownership (DNS TXT for a domain property, or the provider verification for a subdomain), submit `sitemap.xml`. Optionally mirror to Bing Webmaster Tools. No indexing or ranking outcome is promised.
8. Start the freshness calendar (§11) from the launch date.

## 15. Confirmations

- **v2 was not inspected, edited, or modified.** All work is inside `~/workspace/whataburger-menu-guide/`.
- **No transactional functionality** exists or was introduced.
- **Nothing was purchased and nothing was deployed.** No domain, hosting, service, or dependency was bought; zero budget respected.
- No verified menu data was changed; no rankings, traffic, Core Web Vitals, or vulnerability claims are made anywhere in this report — every figure is a local measurement or a cited vendor term, labelled as such.

**Phase 6B-4 complete. Stopping here for review — no deployment has been started and no further phase begun.**
