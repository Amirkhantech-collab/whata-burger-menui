# Phase 6B-2C — Individual Product Pages

**Project:** Whataburger Menu Guide (v1 only — `~/workspace/whataburger-menu-guide/`)
**Phase:** 6B-2C
**Date:** November 23, 2026
**Reference store:** Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412, USA
**Reference verification date:** November 22, 2026

> **Outcome in one line:** 48 individual product pages were built — exactly the products whose evidence qualifies them under the brief's rules, computed from the canonical data rather than hand-picked — at `/menu/<category>/<slug>`, fully server-rendered, with field-level verification labelling, and the whole site's internal links (search, price table, cards, Drinks page, sitemap) rewired to resolve to them. 12 records were excluded, each with a documented reason. TypeScript, ESLint, 15/15 tests, and the production build (78 pages) all pass.

---

## 1. Product eligibility audit

Eligibility is **computed** by `lib/menu/product-pages.ts` from the canonical data — never hand-listed. A product earns a page only when ALL of the following hold:

1. It is a **standalone** product (families and their variants stay inside the family/category experience).
2. Its listing status is **current** (historical and unverified products never get pages).
3. **Every** configuration has a field-verified price AND a dialog-verified nutrition panel — a page must never mix verified and unverified figures.
4. It is not explicitly excluded (one case: the standalone White Chocolate Raspberry Shake record, per the 6B-2B single-representation decision).

"Verification completeness" below counts a product's configurations with a verified price / a publishable dialog-verified panel, read live from the data model at audit time.

| Product | ID | Status | Completeness (prices · panels) | Proposed URL | Decision |
|---|---|---|---|---|---|
| Whataburger® | whataburger | current | 1/1 · 1/1 | /menu/burgers/whataburger | **Eligible** |
| Double Meat Whataburger® | double-meat | current | 1/1 · 1/1 | /menu/burgers/double-meat-whataburger | **Eligible** |
| Triple Meat Whataburger® | triple-meat | current | 1/1 · 1/1 | /menu/burgers/triple-meat-whataburger | **Eligible** |
| Jalapeño & Cheese Whataburger® | jalapeno-cheese | current | 1/1 · 1/1 | /menu/burgers/jalapeno-cheese-whataburger | **Eligible** |
| Bacon & Cheese Whataburger® | bacon-cheese | current | 1/1 · 1/1 | /menu/burgers/bacon-cheese-whataburger | **Eligible** |
| Whataburger® Patty Melt | patty-melt | current | 1/1 · 1/1 | /menu/burgers/whataburger-patty-melt | **Eligible** |
| Whataburger Jr.® | jr | current | 1/1 · 1/1 | /menu/burgers/whataburger-jr | **Eligible** |
| Double Meat Whataburger Jr.® | double-jr | current | 1/1 · 1/1 | /menu/burgers/double-meat-whataburger-jr | **Eligible** |
| Avocado Bacon Burger | avocado-bacon | current | 1/1 · 1/1 | /menu/burgers/avocado-bacon-burger | **Eligible** |
| Sweet & Spicy Bacon Burger | sweet-spicy | current | 1/1 · 1/1 | /menu/burgers/sweet-spicy-bacon-burger | **Eligible** |
| Green Chile Double | green-chile-double | unverified | 0/1 · 0/1 | — | Excluded (§2) |
| Bacon Blaze Jalapeño Double | bacon-blaze-jalapeno-double | historical | 1/1 · 0/1 | — | Excluded (§2) |
| Bacon Blaze Jalapeño Double Jr. | bacon-blaze-jalapeno-double-jr | historical | 1/1 · 0/1 | — | Excluded (§2) |
| Breakfast On A Bun® | breakfast-on-a-bun | current | 1/1 · 1/1 | /menu/breakfast/breakfast-on-a-bun | **Eligible** |
| Honey Butter Chicken Biscuit | honey-butter | current | 1/1 · 1/1 | /menu/breakfast/honey-butter-chicken-biscuit | **Eligible** |
| Taquito with Cheese | taquito-cheese | current | 1/1 · 1/1 | /menu/breakfast/taquito-with-cheese | **Eligible** |
| Cinnamon Roll | cinnamon-roll | current | 1/1 · 1/1 | /menu/breakfast/cinnamon-roll | **Eligible** |
| Breakfast Platter | breakfast-platter | current | 1/1 · 1/1 | /menu/breakfast/breakfast-platter | **Eligible** |
| Egg and Cheese Biscuit | egg-cheese-biscuit | current | 1/1 · 1/1 | /menu/breakfast/egg-and-cheese-biscuit | **Eligible** |
| Breakfast Burger | breakfast-burger | current | 1/1 · 1/1 | /menu/breakfast/breakfast-burger | **Eligible** |
| Pancakes | pancakes | current | 1/1 · 1/1 | /menu/breakfast/pancakes | **Eligible** |
| Hash Brown Sticks | hash-browns | current | 1/1 · 1/1 | /menu/breakfast/hash-brown-sticks | **Eligible** |
| Biscuit and Gravy | biscuit-gravy | current | 1/1 · 1/1 | /menu/breakfast/biscuit-and-gravy | **Eligible** |
| Bacon Blaze Whatachick'n | bacon-blaze-whatachickn | current | 1/1 · 1/1 | /menu/chicken/bacon-blaze-whatachickn | **Eligible** |
| Grilled Chicken Sandwich | grilled-chicken | current | 1/1 · 1/1 | /menu/chicken/grilled-chicken-sandwich | **Eligible** |
| Spicy Chicken Sandwich | spicy-chicken | current | 1/1 · 1/1 | /menu/chicken/spicy-chicken-sandwich | **Eligible** (weight withheld, §5) |
| Whatachick'n® Strips 3 pcs | strips-3 | current | 1/1 · 1/1 | /menu/chicken/whatachickn-strips-3 | **Eligible** |
| WhataWings® 9 Piece | wings-9 | current | 1/1 · 1/1 | /menu/chicken/whatawings-9 | **Eligible** |
| Whatachick'n® Bites 6 pcs | bites-6 | current | 1/1 · 1/1 | /menu/chicken/whatachickn-bites-6 | **Eligible** |
| Whatachick'n® Bites 9 pcs | bites-9 | current | 1/1 · 1/1 | /menu/chicken/whatachickn-bites-9 | **Eligible** |
| Signature Whatachick'n | signature-whatachickn | current | 1/1 · 1/1 | /menu/chicken/signature-whatachickn | **Eligible** |
| Premium Whatachick'n | premium-whatachickn | current | 1/1 · 1/1 | /menu/chicken/premium-whatachickn | **Eligible** |
| Buffalo Ranch Chicken Strip Sandwich Jr. | buffalo-ranch-jr | current | 1/1 · 1/1 | /menu/chicken/buffalo-ranch-chicken-strip-sandwich-jr | **Eligible** |
| Big Ranch Wrap | big-ranch-wrap | current | 1/1 · 1/1 | /menu/chicken/big-ranch-wrap | **Eligible** |
| Honey BBQ Chicken Strip Sandwich | honey-bbq-strip | current | 1/1 · 1/1 | /menu/chicken/honey-bbq-chicken-strip-sandwich | **Eligible** |
| Honey BBQ Chicken Strip Sandwich Jr. | honey-bbq-jr | current | 1/1 · 1/1 | /menu/chicken/honey-bbq-chicken-strip-sandwich-jr | **Eligible** |
| Whatachick'n Sandwich | whatachickn | historical | 0/1 · 0/1 | — | Excluded (§2) |
| Buffalo Ranch Chicken Strip Sandwich | buffalo-ranch-strip | historical | 0/1 · 0/1 | — | Excluded (§2) |
| Chicken Fajita Taco | fajita-taco | historical | 0/1 · 0/1 | — | Excluded (§2) |
| French Fries | fries | current | 3/3 · 3/3 | /menu/sides/french-fries | **Eligible** |
| Onion Rings | onion-rings | current | 2/2 · 2/2 | /menu/sides/onion-rings | **Eligible** |
| Applesauce | applesauce | current | 1/1 · 1/1 | /menu/sides/applesauce | **Eligible** |
| Family Fry Box | family-fry-box | current | 1/1 · 1/1 | /menu/sides/family-fry-box | **Eligible** |
| Apple Slices | apple-slices | historical | 0/1 · 0/1 | — | Excluded (§2) |
| Garden Salad | side-salad | current | 4/4 · 4/4 | /menu/sides/garden-salad | **Eligible** |
| Cobb Salad | cobb-salad | current | 3/3 · 3/3 | /menu/sides/cobb-salad | **Eligible** |
| Sleigh Berry Whatafresher® | sleigh-berry-whatafresher | current | 2/2 · 2/2 | /menu/drinks-shakes/sleigh-berry-whatafresher | **Eligible** |
| White Chocolate Raspberry Shake (standalone record) | white-chocolate-raspberry-shake | current | 3/3 · 1/3 | — | Excluded (§2) |
| Honest Apple Juice | honest-apple-juice | current | 1/1 · 1/1 | /menu/drinks-shakes/honest-apple-juice | **Eligible** |
| Simply Orange® Juice | orange-juice | current | 1/1 · 1/1 | /menu/drinks-shakes/orange-juice | **Eligible** |
| Milk | milk | current | 2/2 · 2/2 | /menu/drinks-shakes/milk | **Eligible** |
| Craft Lemonade | craft-lemonade | current | 3/3 · 3/3 | /menu/drinks-shakes/craft-lemonade | **Eligible** (weights withheld, §5) |
| Hot Coffee | coffee | current | 3/3 · 3/3 | /menu/drinks-shakes/coffee | **Eligible** |
| Prickly Pear Raspberry | prickly-pear-raspberry | current | 2/2 · 2/2 | /menu/drinks-shakes/prickly-pear-raspberry | **Eligible** |
| Iced Coffee | iced-coffee | current | 2/2 · 2/2 | /menu/drinks-shakes/iced-coffee | **Eligible** |
| Flavored Hot Coffee | flavored-hot-coffee | current | 2/2 · 2/2 | /menu/drinks-shakes/flavored-hot-coffee | **Eligible** |
| Family-Size Drink | family-size-drink | current | 4/4 · 0/4 | — | Excluded (§2) |
| Soft Drink (family, 16 flavours) | soft-drink | current | 48/48 · 48/48 | — | Excluded (§2) |
| Tea (family, 5 flavours) | tea | current | 8/8 · 8/8 | — | Excluded (§2) |
| Shakes (family, 8 variants) | shakes | current | 14/24 · 4/24 | — | Excluded (§2) |

**Totals: 60 canonical products → 48 eligible pages, 12 excluded.**

## 2. Excluded products and reasons

- **Green Chile Double** — unverified: no verified price or panel at any configuration, and a seasonal availability flag. Fails rule 3 outright.
- **Bacon Blaze Jalapeño Double / Jr.** — historical: stale October 2026 app records (price only, never dialog-verified), stale under the 30-day LTO rule. Historical-only products never get pages.
- **Whatachick'n Sandwich, Buffalo Ranch Chicken Strip Sandwich, Chicken Fajita Taco, Apple Slices** — historical records with no current verified fields (Phase 3H/4A findings: not listed at Store #111).
- **White Chocolate Raspberry Shake (standalone record)** — two independent reasons: (a) the 6B-2B single-representation decision — its one visitor-facing representation is the Shakes-family variant; (b) it would also fail rule 3, since only 1 of its 3 configurations (Medium) has a full dialog panel. Its evidence remains in the canonical data and inside the family representation.
- **Family-Size Drink** — deferred verification (Phase 5 / 6A decision 6): 4 verified gallon prices but **0 of 4 nutrition panels** (headline totals only), plus the unresolved "SERVES 10" serving conflict. Fails rule 3; consistent with its removal from the Drinks experience in the 6B-2B corrections.
- **Soft Drink, Tea, Shakes (families)** — excluded as a class by rule 1 and §6 of the brief: flavours, variants, and sizes never receive URLs; the Drinks category experience is their destination. (Soft Drink and Tea are fully verified but family-represented; Shakes additionally has only 4/24 publishable panels.)

## 3. Routes created or changed

**Created:**
- `/menu/[category]/[item]` — the product page route; 48 pages prerendered from `generateStaticParams` (build output: 78 static pages total, up from 24). Any category/slug combination that is not an eligible product resolves through the page's `notFound()` — the pattern the framework's own Cache Components migration guide prescribes in place of the unsupported `dynamicParams` export (see §11 for the measured status behaviour).

**Changed (destinations, not shapes):**
- Search results for eligible products now point to product pages (aliases included); family-variant results still point to the Drinks experience; ineligible products still point to their category page.
- `/menu-prices/` rows for eligible standalone products now link to their product pages; family rows keep the category destination. (The table's data, rows, and counts are unchanged — 142 rows.)
- Category cards (via `MenuCard`) link the product name and a "Full details, nutrition & ingredients →" line to the product page for eligible products.
- Drinks standalone sections link to the product's full page where one exists.
- `app/sitemap.ts` now includes all 48 product URLs.

No existing route was removed or renamed; the homepage, menu hub, categories, Drinks experience, and `/menu-prices/` all serve as before (verified in §9).

## 4. Page architecture and reusable components

- **`lib/menu/product-pages.ts`** (new) — eligibility computation, canonical paths, related-product selection, and `displayPanel()` (the public-display panel, §5). One source of truth shared by the route, search, price table, cards, Drinks view, and sitemap, so a product can never be linked somewhere its page doesn't exist.
- **`app/menu/[category]/[item]/page.tsx`** (new) — one reusable server-rendered template for all 48 pages. Sections, in the brief's order: breadcrumb navigation (visual + JSON-LD) · H1 and the product's own evidence-based introduction (its recorded description and availability note — no template-generated filler) · category and status chips · Store #111 reference disclosure · price & configurations table (every configuration with its verified price, calories, protein/sodium) · per-configuration nutrition panels · ingredients (status-aware, §5) · allergens with the cross-contact limitation · source & verification section (source type, store, date, evidence detail, source notes, clearly-labelled historical notes) · related items (same category, eligible only) · links to the category page, `/menu-prices/`, and `/locations/`.
- **Reused unchanged:** `Breadcrumbs`, `NutritionFacts` + `CholesterolNote` (with the lean `.nf` styling from the 6B-2B corrections), the design system, and the canonical data utilities. No new client JavaScript was added — the pages are fully server-rendered.
- **No images:** no genuine permitted product photography exists, so the pages are a deliberate text/data-first design (per §8 of the brief) — no copied or invented imagery, no image placeholders.

## 5. Data and evidence handling

- Pages read **only** the canonical `lib/menu/` model; no second database was created.
- Field-level gates are inherited from the model: a price renders only when field-verified; a panel only when dialog-verified; missing stays missing (never zero-filled); genuine zeros (Hot Coffee's 0 Cal panels, Water is family-side) render as zeros.
- **Withheld serving weights:** `displayPanel()` strips the serving weight for any configuration whose own source flags mark it "held out of public claims" — applied to Spicy Chicken Sandwich (143 g) and Craft Lemonade (57 g / 71 g). The recorded values remain untouched in the canonical data; the test suite asserts both halves of that behaviour. Verified in the served HTML: the Spicy Chicken page contains no "143 g" and no serving-weight row.
- **Cholesterol** renders with its as-displayed unit plus the standing conflict note (2021 PDF milligrams), exactly as elsewhere on the site.
- **Ingredients are status-aware:** verified lists render per distinct list (multi-configuration products whose lists differ show each); a **shared-list** product (Hot Coffee, Iced Coffee, Flavored Hot Coffee) is labelled as a shared group list, and where Phase 6A recorded no product-specific entries from it, the page says precisely that — QA caught and fixed an earlier wording that incorrectly called this "not yet verified"; a **none-at-source** product (Honest Apple Juice) states the source provides no list.
- **Allergens:** identical records across a product's configurations render once with a note saying so; differing records render per configuration. Empty lists are worded "none listed in the official information" with the explicit caveat that an empty list is not proof of allergen safety, followed by the cross-contact/formulation-change limitation paragraph sourced from the official dialogs' standing warning.
- Internal research flags (file paths, "project entry" wording) are filtered from visitor-facing source notes, as on the Drinks page.

## 6. SEO implementation

- Unique `<title>` per page ("<Product> — Price, Calories & Nutrition | Whataburger Menu Guide") and a unique meta description composed from the product's own description plus its verified price, calories, store, and date — no two pages share a description, because no two products share those facts. (Uniqueness is structural: product names and URLs are unique and test-asserted; descriptions embed per-product verified values. Page modules are outside the test compile, so no automated metadata test exists — stated honestly rather than implied.)
- One H1 per page; H2 sections (Price & configurations, Nutrition, Ingredients, Allergens, Source & verification, Related items); descriptive slugs from the canonical data; canonical URLs via the existing metadata helper; breadcrumb navigation; sitemap inclusion (§3).
- Introductions are the products' own recorded descriptions — written per product during data migration — not name-swapped template text.

## 7. Search and internal-link changes

Covered in §3. Invariants, all test-asserted: eligible products and their aliases resolve to the canonical product page; family flavours resolve to the Drinks experience; historical products appear nowhere in search; the WCR Shake is findable exactly once (family variant); Family-Size Drink has no search entry; no duplicate destinations were introduced.

## 8. Structured data decisions

- **BreadcrumbList** JSON-LD on every product page (Home → Menu → Category → Product), matching the visible breadcrumbs.
- **MenuItem** JSON-LD with a **NutritionInformation** block built from the default configuration's verified panel (calories, fat, saturated fat, carbohydrates, fiber, sugars, protein, sodium — only fields actually recorded).
- **Deliberately omitted:** no `offers`/price markup, no availability, no ratings or reviews (the site sells nothing), **no cholesterol** (its source unit is in unresolved conflict, so any schema value would assert a unit the evidence doesn't support), and no serving size (withheld for some products; omitted for all for consistency).

## 9. Visual QA (served production build, rendered-HTML inspection)

Representative pages fetched from the production server and checked field by field:

- **Burger — Patty Melt:** title, $8.79, 950 Cal, cholesterol "125 g (unit as displayed)", allergens, cross-contact paragraph, related items, MenuItem JSON-LD ("950 calories") all present and correct.
- **Breakfast — Taquito with Cheese:** $3.79, 435 Cal, cholesterol 345 as-displayed.
- **Chicken — Spicy Chicken Sandwich:** $6.19, 545 Cal present; **the flagged 143 g serving weight is absent** (no weight row at all).
- **Partial verification — Hot Coffee:** three size configurations with genuine zero panels; shared-list ingredient wording correct (after the §5 fix) including the Mocha-entry note; empty allergen list with the not-proof-of-safety caveat. **Honest Apple Juice:** none-at-source ingredient wording; its internally inconsistent recorded values (fat cal 10, protein 4) published as recorded, as the evidence rules require.
- **Multiple configurations — French Fries:** Small/Medium/Large with $2.99/$3.39/$3.79 and per-size panels; allergens rendered once (Soy).
- **Regression surfaces:** homepage, menu hub, Drinks page, `/menu-prices/` (142 rows), Sources & Methodology, and the Nutrition tool all serve correctly.
- **Excluded URLs** (`/menu/burgers/green-chile-double`, `/menu/drinks-shakes/family-size-drink`, the standalone WCR slug, a historical slug, a wrong slug): no product content is served; each resolves to the site's not-found page through the documented pattern (§11).
- **Layouts:** pages use the site's established responsive system (stacking sections, horizontally scrollable price table on narrow screens, `sm:`/`lg:` grids). As in previous phases, this environment has no screenshot tooling for the local site, so layout verification is by served-HTML inspection of the responsive markup; a visual device pass remains advisable before launch. No claim of screenshot inspection is made.

## 10. Checks

- **TypeScript** (`npx tsc --noEmit`): **pass, zero errors.**
- **ESLint** (`npm run lint`): **pass, zero errors.**
- **Tests** (`npm test`): **15/15 pass.** The new 6B-2C test asserts: exactly 48 eligible products; unique canonical paths under the correct categories; every ineligible class excluded (unverified, deferred, duplicate-representation, all three families, all six historical records); search resolution for products, aliases, and family variants; historical absence from search; price-row destinations; and the withheld-weight behaviour (canonical value preserved, display value stripped; unflagged weights display normally). Earlier suites (data validation, migration, projection, price table, drinks view, drinks corrections) all still pass.
- **Production build** (`npm run build`): **pass — 78 static pages** (24 existing + 48 product pages + framework routes).
- Two build/test iterations were needed and are recorded here for honesty: the framework rejects `dynamicParams` under Cache Components (resolved per its own migration guide, §11), and three initial test expectations used product *ids* where *slugs* differ (patty-melt → whataburger-patty-melt; double-meat → double-meat-whataburger; "Sprite" → "Sprite®") — the implementation was correct in each case; the test expectations were fixed to the canonical slugs.

## 11. Known limitations and deferred work

- **Not-found status behaviour:** ~~under this project's Cache Components architecture, an unlisted product URL streams the static shell (HTTP 200) with the not-found UI delivered in the streamed payload~~ — **RESOLVED in the Final SEO Review corrections (see addendum below): invalid and excluded menu URLs now return genuine HTTP 404 responses via a routing-level proxy, with valid pages byte-identical to before.**
- No product photography (none genuinely permitted); pages are text/data-first by design.
- No screenshot-based visual QA (environment limitation, §9).
- Deferred and untouched, as before: core Shakes nutrition dialogs, Family-Size Drink verification, Small-size drink panels, stale-LTO re-verification, deployment/domain (placeholder `SITE_URL` remains), and any Phase 6B-3/6B-4 work.

## 12. Confirmations

- **v2 was not inspected, edited, or modified.** All work is inside `~/workspace/whataburger-menu-guide/`.
- **No transactional functionality** was introduced — no ordering, cart, checkout, payment, or delivery features; no Offer/purchase structured data.
- **No paid services, APIs, or dependencies** were added; zero budget respected.
- No price, nutrition, ingredient, allergen, size, or availability value was fabricated; every figure on the new pages comes from the canonical verified data under its field-level gates.

**Files created:** `lib/menu/product-pages.ts` · `app/menu/[category]/[item]/page.tsx` · `docs/verification/phase-6b-2c-individual-product-pages.md` (this report).
**Files modified:** `lib/menu/search-index.ts` · `lib/menu/price-table.ts` · `lib/menu/drinks-view.ts` · `lib/menu-data.ts` · `components/MenuCard.tsx` · `components/DrinksExperience.tsx` · `app/sitemap.ts` · `tests/data.test.ts`.

**Phase 6B-2C complete. Stopping here for review — no Phase 6B-3 or 6B-4 work has been started.**

---

# Final SEO Review — Corrections (November 23, 2026)

Two issues were investigated before final approval. Both are resolved below; this addendum supersedes §11's not-found limitation.

## Issue 1 — HTTP 200 on excluded product URLs: investigated and FIXED

### Why the response was 200 (measured, not assumed)

Baseline production measurements (status · time-to-first-byte · total time · bytes):

| URL class | Example | Before |
|---|---|---|
| Valid product | /menu/burgers/whataburger-patty-melt | 200 · TTFB 0.068s · total 0.068s · 48,444 |
| Excluded product | /menu/burgers/green-chile-double | **200** · TTFB 0.038s · **total 0.197s** · 24,970 |
| Nonexistent slug | /menu/burgers/no-such-product | **200** · streamed · 24,961 |
| Nonexistent category | /menu/nonsense | **200** · streamed · 24,160 |
| Existing category | /menu/burgers | 200 · immediate · 61,378 |

The timing signature is the mechanism: for invalid URLs the first bytes arrive fast (the prerendered root shell — header, footer, static frame) while the total time stretches — **the response is streamed, the HTTP 200 status line is committed with the shell, and only afterwards does the dynamic page segment execute and `notFound()` throw inside its Suspense hole.** At that point the status can no longer change. So yes: the response is streamed before `notFound()` executes, and no in-page code can fix that under Cache Components. (The framework's migration guide sanctions `notFound()` as the replacement for `dynamicParams`, but it cannot retroactively change a committed status — that is the exact technical gap.)

### Alternatives investigated

1. **`dynamicParams = false`** — rejected by the framework itself under Cache Components (build error, verified in the original implementation).
2. **In-page `notFound()` alone** — the status quo; produces the soft-404 above.
3. **Making the route fully static / restructuring into static folders** — 48 hand-maintained route folders would be fragile and would still leave the category route (and any future dynamic route) with the same behaviour.
4. **Routing-level validation via `proxy.ts`** (the framework's current file convention, formerly middleware) — the proxy runs **before** rendering, so it can decide the response before any shell is streamed. **Adopted.**

### The fix

`proxy.ts` (project root, new) matches exactly two path shapes — `/menu/:category` and `/menu/:category/:item` — and validates them against the **same source of truth the pages use**: the category list (`categoryBySlug`) and the computed product-page eligibility (`eligibleProductBySlug`). Valid paths pass through untouched. Invalid paths are rewritten to `/__not-found`, a path no route matches, for which the framework serves its genuine 404 handling with the site's own `app/not-found.tsx` page ("Page not found"). No redirect is used, no content is fabricated, and no client-side substitute is involved. The pages keep their `notFound()` calls as defence in depth.

### After measurements (same method)

| URL class | Example | After |
|---|---|---|
| Valid product | /menu/burgers/whataburger-patty-melt | 200 · 48,444 bytes (**byte-identical to before**) |
| Excluded product | /menu/burgers/green-chile-double | **404** · 17,881 |
| Nonexistent slug | /menu/burgers/no-such-product | **404** · 17,881 |
| Deferred product | /menu/drinks-shakes/family-size-drink | **404** · 17,881 |
| Duplicate record | /menu/drinks-shakes/white-chocolate-raspberry-shake | **404** · 17,881 |
| Nonexistent category | /menu/nonsense (and /menu/nonsense/whatever) | **404** · 17,881 |
| Existing categories | /menu/burgers · /menu/drinks-shakes | 200 · 61,378 / 485,827 (**byte-identical**) |
| Other surfaces | / · /menu-prices | 200 · 91,243 / 243,124 (**byte-identical**) |
| Framework comparison | /totally-unmatched-path | 404 · 17,881 |

The invalid-menu-URL responses are **byte-identical in size to the framework's own response for a natively unmatched path** — they are the framework's real 404 handling, not a substitute. Valid pages are byte-identical to before the fix, so prerendering, caching, and build behaviour are fully preserved (build still generates 78 static pages; the proxy adds no per-request rendering to valid paths beyond the matcher check).

## Issue 2 — Eligibility rule review: compared; NO expansion (evidence does not support it)

The proposed alternative (identity verified + current + **at least one** meaningfully verified configuration + clear partial labelling) was applied to every excluded record:

| Candidate | Identity / current | Best verified configuration evidence | Verdict under the proposed rule |
|---|---|---|---|
| Green Chile Double | Identity recorded; current status itself unverified (seasonal flag) | **None** — 0 verified prices, 0 panels | **Still excluded.** Fails the proposed rule's own evidence test: there is no meaningful verified configuration to build a page on. |
| Family-Size Drink | Verified identity; current | 4 verified gallon **prices**; nutrition = headline *total* calories only (partial), **0 dialog panels**; unresolved SERVES-10 conflict | **Excluded — not by the configuration rule.** Two standing decisions bar it independently: Phase 5/6A decision 6 deferred its verification, and the 6B-2B review corrections removed it from the public Drinks experience for exactly this incompleteness. Its page would also substantially duplicate its own `/menu-prices/` rows (prices + headline totals are all it has), failing the brief's unique-value / non-duplicate test. |
| White Chocolate Raspberry Shake (standalone record) | Verified identity; current | Medium configuration fully verified (price, panel, product-specific ingredients); Small/Large partial | **Excluded — not by the configuration rule.** It passes the evidence test but fails the duplicate test outright: its single visitor-facing representation inside the Shakes family was the reviewer's own 6B-2B correction decision, and its evidence (including the product-specific ingredients) is already public there. A second page would recreate the exact duplication that correction removed. |
| Historical records (6) | Not current | Stale or absent | Excluded under both rules (not current). |
| Family variants (29 flavours/variants/sizes) | — | — | Excluded under both rules; flavour/size pages are prohibited. |

**The precise finding:** the every-configuration rule is *not* what excludes any near-miss candidate. The only two products that would pass a relaxed one-configuration rule are each barred by an independent, previously approved decision (deferral; de-duplication) and by the thin/duplicate tests in this review's own terms. **The strict rule therefore costs zero pages today**, while guaranteeing that no page ever mixes verified and unverified configurations. **Decision: keep the existing rule unchanged; the 48 pages stand; no expansion implemented.** If Family-Size Drink's dialogs or the WCR family's remaining panels are ever verified in a future research phase, eligibility recomputes automatically from the data — no rule change would be needed for products that clear the other standing decisions.

## Final QA (after corrections)

- **TypeScript:** pass, zero errors. **ESLint:** pass, zero errors. **Tests: 16/16 pass** — a dedicated test covers the exact decision functions the proxy executes (`proxy.ts` itself imports `next/server` and stays outside the test compile; its logic is two calls into already-tested modules, and its behaviour is verified end-to-end by the HTTP measurements above). **Production build:** pass — 78 static pages, proxy compiled (`ƒ Proxy (Middleware)`).
- **HTTP status verification:** the full before/after table above, measured against the production server.
- **Preserved implementation:** all 48 product pages serve byte-identical content; search and aliases, category navigation, the Drinks family structure, `/menu-prices/` (142 rows), the sitemap, structured data, and all canonical data and evidence are unchanged. No flavour or size pages were created; no canonical data was altered to manufacture eligibility.
- **Representative pages re-inspected** on the production build after the fix (Patty Melt, Spicy Chicken, Hot Coffee, French Fries — same checks as §9, all passing; the proxy passes valid paths through before rendering, so desktop/mobile markup is unchanged).

**Files changed in this review round:** `proxy.ts` (created) · `tests/data.test.ts` (proxy-logic test added) · `docs/verification/phase-6b-2c-individual-product-pages.md` (§11 limitation struck through as resolved; this addendum).

**Confirmations:** v2 untouched; no transactional functionality; no paid anything; no redirects or fabricated content used for the 404 fix. **Phase 6B-2C returned for final approval. Phase 6B-3 not begun.**
