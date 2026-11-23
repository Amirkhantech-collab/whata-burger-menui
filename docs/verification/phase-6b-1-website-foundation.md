# Phase 6B-1 — Website Foundation

- **Phase:** 6B-1 — Build the website foundation (APPROVED implementation phase)
- **Date:** November 22, 2026
- **Project:** v1 only — `~/workspace/whataburger-menu-guide/`. v2 was not opened, inspected, or modified.
- **Scope honoured:** foundation only — homepage, navigation, search, category experience, and the two foundation routes the navigation requires (`/menu`, `/locations`). No individual product pages, no city/state pages, no secret menu, no transactional functionality, no new dependencies, no paid anything.

## 1. Routes created or modified

**Created:**
- **`/menu`** (`app/menu/page.tsx`) — menu hub: purpose statement, the same search, all seven category cards plus Prices and Nutrition cards, and a "how to read the prices" disclosure. It exists so the primary navigation's **Menu** item has a real target instead of a category guess.
- **`/locations`** (`app/locations/page.tsx`) — per the approved Locations brief: why prices and hours vary by store and by service, the reference-store card (Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412, last full verification November 22, 2026), and the official location-finder link. No per-city data is published.

**Modified:**
- **`/` (homepage)** — hero rebuilt as a restrained white panel (the oversized orange gradient is gone): eyebrow independence line, clear purpose copy, prominent search, and a new **Reference store & pricing disclosure** strip naming Store #111 with its check date and links to Locations and Methodology. Featured section is now "Featured verified menu items" (the five featured records are all dialog-verified). Two FAQs that had become false were corrected: the site *does* publish prices now (verified, store-labelled), and nutrition values *are* published where verified. The price-overview card copy was corrected the same way.
- **`/menu/[category]`** — a reference-store disclosure strip now appears above the listings on every non-empty category; the Sides and Chicken intro texts were corrected to match verified reality (Applesauce and salads in; the historical Apple Slices and taco references out); Locations added to related links.
- **`/sources-and-methodology`** — copy corrected: the previous text claimed *all* values were awaiting verification, which has been false since the November 22 verification programme. It now states the reference store, the field-by-field method, the source hierarchy, conflict handling, the freshness deadlines (LTO 30d / prices 90d / nutrition 180d), and an honest "still awaiting verification" list (core shake panels, family-size panels, desserts/kids, Green Chile Double).
- **`app/sitemap.ts`** — added `/menu` and `/locations`; `lastModified` moved from the stale hardcoded 2026-10-17 to 2026-11-22, the date the foundation was rebuilt and every page re-rendered from verified data.

## 2. Components created or modified

- **`components/Header.tsx`** — rewritten around the required navigation: Home · Menu · Locations · Prices · Nutrition · Sources & Methodology · About. The independence badge is retained; the category links moved to the `/menu` hub, homepage, and footer where they belong.
- **`components/Footer.tsx`** — Explore column extended: full-menu overview, Sides, Drinks & Shakes, and Locations links added.
- **`components/SearchBox.tsx`** — rebuilt (see §4).
- **`components/MenuCard.tsx`** — rebuilt around the publication rules (see §5): flat cream tile instead of the gradient block, a "Verified at Store #111" badge where earned, and no bare prices ever.
- **`lib/menu/search-index.ts`** (new) — the server-built search index (§4).
- **`lib/menu-data.ts`** — the compatibility projection now also emits each product's `kind` and, for families, a price-range note and a nutrition line computed from the family's real field statuses (§5).
- **`app/globals.css`** — foundation tokens extended with a darker brand shade for text accents and a brand-tinted text-selection colour. Existing palette, focus treatment, and typography stack unchanged — no redesign.

## 3. Design decisions

- **Restrained over decorative:** the two gradient surfaces (hero, card tiles) were replaced with flat cream/white surfaces, hairline orange borders, and the existing brand orange used for accents and links only. No new animation; the only motion remains the existing subtle card hover shadow.
- **Disclosure as a design element:** the reference-store disclosure is a consistent amber strip pattern (homepage, category pages, locations page) so a visitor meets the same honest framing everywhere prices appear.
- **Existing foundations preserved:** layout, breakpoints, Tailwind theme tokens, the Faq/Breadcrumbs components, and all content pages not listed above are untouched.

## 4. Search behaviour

- The index is **built on the server** from the canonical data (`buildSearchIndex()`): only product names, approved aliases, family variant (flavour) names, and category labels — 82 entries. The full data files (ingredients, panels) are never shipped to the browser; the homepage and `/menu` hub pass the small index to the search component as a prop.
- Matching: names, **aliases** ("coffee" finds Hot Coffee; "orange juice" finds Simply Orange® Juice), **variant names** ("Sprite" finds the Soft Drink family, labelled as such; "malt" finds the Shakes family via its alias), and category names/blurbs.
- **Historical-only products are not in the index** (it is built from active products only) and can never appear as current results.
- Empty results get a graceful message with concrete suggestions; the control is a labelled `type="search"` input that works full-width on mobile.

## 5. Data publication rules (as implemented)

- A verified price is **never displayed bare**: standalone cards show the price with "Price verified at Whataburger #111, Corpus Christi, TX on 2026-11-22 — prices vary by location, not nationwide" attached.
- Family cards show no single price; where verified size prices exist, the card shows the **verified range with the same store/date context** (e.g. Soft Drink $0.00–$2.99 — the $0.00 is Water's genuinely displayed price; Shakes $3.99–$5.49).
- Verified nutrition on a card shows calories/protein/sodium **with the check date**. Unverified nutrition says so plainly.
- Family nutrition lines are computed from real statuses: Soft Drink and Tea read "verified per flavour and size… no single panel"; Shakes reads "verified for 2 of 8 variants so far; the remaining variants' panels are still being verified" — because that is exactly the state of the data.
- Partial (header-level) values are still never projected as verified (Phase 6A rule, unchanged); historical products remain absent from every listing and from search.

## 6. Responsive testing results

- The production build was served locally and the homepage, `/menu/burgers`, `/menu/drinks-shakes`, and `/locations` were fetched and inspected: all render the new foundation correctly (disclosure strips, badges, contextual price notes, family ranges, locations content, and the search index payload are present in the served HTML).
- Layout is built on the existing responsive system (single-column → `sm:` 2-col → `lg:` 3-col grids; wrapping flex navigation; full-width search), and no fixed-width elements were introduced.
- **Limitation, stated plainly:** no screenshot tooling is available in this environment for the local site, so visual screenshots could not be captured; verification was by served-HTML inspection plus the unchanged, previously-working responsive class system. A visual pass on a real phone/desktop remains advisable before launch.

## 7. Accessibility checks

- Landmarks and labels retained/extended: primary nav `aria-label`, labelled search and filter inputs, `role="status"` result counts (existing), disclosure strips use `aside` with `aria-label`.
- Focus visibility unchanged (the deliberately darker orange-600 focus outline from the foundation tokens).
- Colour contrast: body text remains charcoal on cream/white; the new amber disclosure strips use dark stone text on amber-50; the verified badge uses emerald-800 on emerald-50.
- Heading order on new/modified pages is sequential (h1 → h2 → h3); the menu hub's category grid heading is screen-reader-only to avoid a redundant visual heading.

## 8. TypeScript, ESLint, tests, and build results

- **TypeScript** (`npx tsc --noEmit`): **pass, zero errors.**
- **ESLint** (`npm run lint`): **pass, zero errors.**
- **Tests** (`npm test`): **11/11 pass** (Phase 6A data-rule suite, unchanged).
- **Production build** (`npm run build`): **pass — 24 routes** (the previous 22 plus `/menu` and `/locations`).
- No pre-existing failures were found.

## 9. Remaining issues

1. `/menu-prices/` still presents prices narratively; wiring the dated Store #111 price table into it is the next content step (Phase 5 sequence), not part of this foundation.
2. The nutrition comparison tool still reads the compatibility projection (verified standalone items only) — full-panel rendering belongs with the item-page tranche.
3. Family detail presentation (Soft Drink/Tea/Shakes variant tables) is not built yet — cards link to the category page, and the verified per-variant data waits in the model. That is the natural Phase 6B-2 candidate, together with the first item pages.
4. Placeholder domain/email in `lib/site.ts` remain (deployment still deferred, unchanged).
5. Screenshots/visual device check outstanding per §6's stated limitation.

## 10. Confirmations

- **v2 was not touched.** No ordering, cart, checkout, payment, delivery, or purchase functionality exists or was introduced. No dependencies were added; nothing paid was used. No testimonials, ratings, reviews, or statistics were invented — the homepage makes no claim the data cannot support.

**Phase 6B-1 complete. Awaiting review before Phase 6B-2.**
