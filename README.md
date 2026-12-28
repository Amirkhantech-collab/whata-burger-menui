# Whataburger Menu Guide

An independent, unofficial guide to the Whataburger menu — burgers, breakfast, chicken, sides, drinks and shakes — with prices and nutrition that are **verified field by field at one named reference store** and published with their check dates. Not affiliated with, endorsed by, or sponsored by Whataburger. There is no ordering, cart, or checkout functionality: this is an informational website.

**New to the project?** To just run it on Windows, follow `README-LOCALHOST.md`. To operate it after launch, follow `docs/operations/production-owner-runbook.md`.

**Shared hosting** — See [Hostinger setup and release checks](docs/hostinger.md). Build locally with `npm run build:hostinger`.

## The website

- **Framework:** Next.js 16 (App Router) + TypeScript (strict) + Tailwind CSS v4. Production dependencies are only `next`, `react`, and `react-dom`. Requires **Node.js 20.9 or newer** (verified on Node 24).
- **Rendering** — All menu routes are generated at build time. The Hostinger export uses directory indexes and a real 404 page.
- **Routes (68 URLs in the sitemap):**
  - `/` — homepage with photographic hero, menu search, category cards, featured items, verification explainer, FAQ
  - `/menu` — menu hub; `/locations` — official store lookup by city, ZIP and state, with store hours guidance
  - `/menu/<category>` — 7 category pages (Burgers, Breakfast, Chicken, Sides, Drinks & Shakes, Desserts, Kids; Desserts links to sweet alternatives and Kids lists the announced meal options). Drinks & Shakes presents three variant families (Soft Drink 16 flavours, Tea 5, Shakes 8) plus standalone drinks
  - `/menu/<category>/<item>` — **48 individual product pages** (eligibility rule below)
  - `/menu-prices` — printable price comparisons with **128 distinct options**, budget and calorie filters
  - `/meal-calculator` — combine the same individual price checks by serving and quantity, with per-nutrient totals where verified
  - `/deals`, `/nutrition` (compare up to 3 items), `/allergens`, `/about`, `/sources-and-methodology`, `/contact`, `/privacy`, `/disclaimer`, and a custom 404
- **SEO:** self-referencing canonical on every page, `sitemap.xml` (68 URLs), `robots.txt`, exactly one H1 per page, and structured data (WebSite, BreadcrumbList, FAQPage, and MenuItem nutrition data — deliberately **no** price/offer or ratings markup).
- **Security:** a full security-header set including a strict Content-Security-Policy (see `docs/security/`). One documented exception: the CSP allows `'unsafe-eval'` **only in development mode** (React/Turbopack dev tooling requires it); the production policy never contains it. HSTS is intentionally not set in code — it is enabled on the production domain at deployment (see the deployment checklist).

## Menu data & verification

- **Data model:** `lib/menu/` holds a typed schema (products → configurations → per-field evidence). Verification is **per field group**, never per item: a verified price never implies verified nutrition.
- **Reference store:** Whataburger **#111, 1521 Airline Rd, Corpus Christi, TX 78412, USA**. The price table and calculator use the store menu saved on **November 22, 2026**. Announcement prices for kids’ meals and seasonal launches appear separately. See the [December comparison and data review](docs/menu-comparison-2026-12.md). Prices are always published with the store and date beside them — never as nationwide prices.
- **Corpus:** 60 product records — 53 current, 1 unverified (Green Chile Double, withheld from public search), 6 historical (retained as evidence, never listed as current) — with 159 configurations and 126 fully dialog-verified nutrition panels. The full evidence trail is in `docs/verification/`.
- **Product-page eligibility (computed, not hand-picked):** a product gets its own page only when it is a current standalone product whose **every** configuration has a field-verified price **and** a dialog-verified nutrition panel — 48 qualify. Excluded by standing decisions: the three variant families (shown inside the Drinks experience instead), Green Chile Double (unverified), Family-Size Drink (deferred), the standalone White Chocolate Raspberry Shake record (de-duplicated into the Shakes family), and all historical records.
- **Honesty rules enforced in code and tests:** unverified values are withheld, not estimated; cholesterol is published only with its as-displayed unit and a conflict note; empty allergen lists are worded "none listed", never "allergen-free"; suspect values flagged in the evidence are withheld from display.
- **Freshness policy:** limited-time prices are reviewed within 30 days, core prices within 90 days, nutrition/allergens within 180 days. `npm run check:freshness` computes the deadlines from the evidence dates (current deadlines: Dec 22, 2026 · Feb 20, 2027 · May 21, 2027).

## Images

All photography on the site is **AI-generated illustrative imagery created for this guide** (57 images in `public/images/`, mapped in `lib/menu/images.ts`) — never official Whataburger photographs and never competitor images. Every image is disclosed as illustrative in its alt text, and product pages carry the caption *"Illustrative photo (AI-generated for this guide) — not an official Whataburger product photograph."* Products without a suitable non-misleading image deliberately show none. Full inventory: `docs/verification/product-image-inventory.md`.

## Commands

```bash
npm ci                 # install the exact locked dependencies (first run)
npm run dev            # development server — http://localhost:3000
npm run dev:network    # same, explicitly bound to 0.0.0.0 for phone/Wi-Fi testing
npm run lint           # ESLint
npx tsc --noEmit       # TypeScript check
npm test               # automated test suite (22 tests)
npm run build          # production build for a Node server
npm run start          # serve the production build — http://localhost:3000

npm run build:hostinger                          # static site and ZIP for shared hosting
npm run preview:hostinger                        # local preview on port 4173
npm run check:browser                            # headless Chrome against the preview
npm run check:headers -- http://localhost:3000   # security headers (production server)
npm run check:site -- http://localhost:3000      # sitemap, canonicals, genuine 404
npm run check:env                                # environment-variable validation
npm run check:freshness                          # menu-data review deadlines
```

See [the Windows browser guide](README-LOCALHOST.md) for a clean browser session and how to diagnose hydration warnings.

## Deployment prerequisites

Set the HTTPS origin and a monitored public inbox in `.env.local`. See [Hostinger release steps](docs/hostinger.md). The Node build and the shared-hosting export are separate targets. The static export is generated on your computer and requires no Node process on the host.

## Documentation map

- `docs/verification/` — the evidence trail: every verification phase (3A–7), the data model, SEO/QA/security audits, and the image inventory
- `docs/operations/production-owner-runbook.md` — the owner's operating guide (checks, incidents, rollback, backups)
- `docs/security/` — security audit and header rationale · `docs/maintenance/` — maintenance, backup/recovery, and incident-response plans
- `docs/seo-strategy.md`, `docs/keyword-map.md`, `docs/content-plan.md`, `docs/data-sources.md`, `docs/competitor-analysis.md` — research and strategy record
