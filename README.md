# Whataburger Menu Guide

An independent, unofficial guide to the Whataburger menu — burgers, breakfast, chicken, sides, drinks and shakes — with prices and nutrition that are **verified field by field at one named reference store** and published with their check dates. Not affiliated with, endorsed by, or sponsored by Whataburger. There is no ordering, cart, or checkout functionality: this is an informational website.

**New to the project?** To just run it on Windows, follow `README-LOCALHOST.md`. To operate it after launch, follow `docs/operations/production-owner-runbook.md`.

## The website

- **Framework:** Next.js 16 (App Router) + TypeScript (strict) + Tailwind CSS v4. Production dependencies are only `next`, `react`, and `react-dom`. Requires **Node.js 20.9 or newer** (verified on Node 24).
- **Rendering:** statically prerendered — the production build generates **78 pages**. A `proxy.ts` guard validates menu URLs before rendering, so excluded or nonexistent menu pages return genuine HTTP 404s.
- **Routes (66 URLs in the sitemap):**
  - `/` — homepage with photographic hero, menu search, category cards, featured items, verification explainer, FAQ
  - `/menu` — menu hub; `/locations` — why prices and hours vary by store, with the reference store as the worked example
  - `/menu/<category>` — 7 category pages (Burgers, Breakfast, Chicken, Sides, Drinks & Shakes, Desserts, Kids; Desserts and Kids are honest empty states until items are verified). Drinks & Shakes presents three variant families (Soft Drink 16 flavours, Tea 5, Shakes 8) plus standalone drinks
  - `/menu/<category>/<item>` — **48 individual product pages** (eligibility rule below)
  - `/menu-prices` — searchable/filterable/sortable tables of all **142 verified price rows**, grouped by category
  - `/nutrition` (compare up to 3 items), `/allergens`, `/about`, `/sources-and-methodology`, `/contact`, `/privacy`, `/disclaimer`, and a custom 404
- **SEO:** self-referencing canonical on every page, `sitemap.xml` (66 URLs), `robots.txt`, exactly one H1 per page, and structured data (WebSite, BreadcrumbList, FAQPage, and MenuItem nutrition data — deliberately **no** price/offer or ratings markup).
- **Security:** a full security-header set including a strict Content-Security-Policy (see `docs/security/`). One documented exception: the CSP allows `'unsafe-eval'` **only in development mode** (React/Turbopack dev tooling requires it); the production policy never contains it. HSTS is intentionally not set in code — it is enabled on the production domain at deployment (see the deployment checklist).

## Menu data & verification

- **Data model:** `lib/menu/` holds a typed schema (products → configurations → per-field evidence). Verification is **per field group**, never per item: a verified price never implies verified nutrition.
- **Reference store:** Whataburger **#111, 1521 Airline Rd, Corpus Christi, TX 78412, USA**. All current figures were read from the official online menu (item pages and their nutrition dialogs) and verified on **November 22, 2026**. Prices are always published with the store and date beside them — never as nationwide prices.
- **Corpus:** 60 product records — 53 current, 1 unverified (Green Chile Double, published with no figures), 6 historical (retained as evidence, never listed as current) — with 159 configurations and 126 fully dialog-verified nutrition panels. The full evidence trail is in `docs/verification/`.
- **Product-page eligibility (computed, not hand-picked):** a product gets its own page only when it is a current standalone product whose **every** configuration has a field-verified price **and** a dialog-verified nutrition panel — 48 qualify. Excluded by standing decisions: the three variant families (shown inside the Drinks experience instead), Green Chile Double (unverified), Family-Size Drink (deferred), the standalone White Chocolate Raspberry Shake record (de-duplicated into the Shakes family), and all historical records.
- **Honesty rules enforced in code and tests:** unverified values are withheld, not estimated; cholesterol is published only with its as-displayed unit and a conflict note; empty allergen lists are worded "none listed", never "allergen-free"; suspect values flagged in the evidence are withheld from display.
- **Freshness policy:** limited-time prices are reviewed within 30 days, core prices within 90 days, nutrition/allergens within 180 days. `npm run check:freshness` computes the deadlines from the evidence dates (current deadlines: Dec 22, 2026 · Feb 20, 2027 · May 21, 2027).

## Images

All photography on the site is **AI-generated illustrative imagery created for this guide** (20 images in `public/images/`, mapped in `lib/menu/images.ts`) — never official Whataburger photographs and never competitor images. Every image is disclosed as illustrative in its alt text, and product pages carry the caption *"Illustrative photo (AI-generated for this guide) — not an official Whataburger product photograph."* Products without a suitable non-misleading image deliberately show none. Full inventory: `docs/verification/product-image-inventory.md`.

## Commands

```bash
npm ci                 # install the exact locked dependencies (first run)
npm run dev            # development server — http://localhost:3000
npm run dev:network    # same, explicitly bound to 0.0.0.0 for phone/Wi-Fi testing
npm run lint           # ESLint
npx tsc --noEmit       # TypeScript check
npm test               # automated test suite (19 tests)
npm run build          # production build (78 pages)
npm run start          # serve the production build — http://localhost:3000

npm run check:headers -- http://localhost:3000   # security headers (production server)
npm run check:site -- http://localhost:3000      # sitemap, canonicals, genuine 404
npm run check:env                                # environment-variable validation
npm run check:freshness                          # menu-data review deadlines
```

Local-network use on Windows is walked through in `docs/operations/localhost-and-network-guide.md`. (One known cosmetic warning on the owner's machine: a Bitdefender browser extension can inject attributes that trigger a React hydration warning on localhost — the site's own HTML is verified clean; see the guide's troubleshooting section.)

## Deployment prerequisites

Deployment itself is **not** part of this repository's state — the site has not been deployed. Before it goes live:

1. **Two owner inputs** (nothing else needs deciding): the real production domain and a monitored contact inbox.
2. Set them as environment variables — `NEXT_PUBLIC_SITE_URL` (https, no trailing slash) and `NEXT_PUBLIC_CONTACT_EMAIL` — in the host's settings or a local `.env.local` (see `.env.example`). No code edits are needed; the placeholder fallbacks (`whataburger-menu-guide.example.com`, `hello@example.com`) must not reach production.
3. Build with Node.js 20.9+ (`npm ci && npm run build`) and serve the production build.
4. Work through **`docs/deployment-checklist.md`** on the live domain: HTTPS, redirects, canonicals, security headers, the HSTS step (only after HTTPS is confirmed), robots/sitemap, genuine 404s, Search Console submission, an off-device backup, and a first `npm audit`.

## Documentation map

- `docs/verification/` — the evidence trail: every verification phase (3A–7), the data model, SEO/QA/security audits, and the image inventory
- `docs/operations/production-owner-runbook.md` — the owner's operating guide (checks, incidents, rollback, backups)
- `docs/security/` — security audit and header rationale · `docs/maintenance/` — maintenance, backup/recovery, and incident-response plans
- `docs/seo-strategy.md`, `docs/keyword-map.md`, `docs/content-plan.md`, `docs/data-sources.md`, `docs/competitor-analysis.md` — research and strategy record
