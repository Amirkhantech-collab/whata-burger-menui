# Phase 6B-2B — Drinks Category Experience

- **Phase:** 6B-2B — Build the Drinks category experience (APPROVED implementation phase)
- **Date:** November 22, 2026
- **Project:** v1 only — `~/workspace/whataburger-menu-guide/`. v2 was not opened, inspected, or modified.
- **Reference store / date:** Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412, USA · November 22, 2026.
- **Note on the brief:** the Phase 6B-2B brief as received ends mid-sentence in §5; implementation follows §§1–5 as received plus the standing conventions of the previous phases (same QA suite, same report-and-stop pattern). One interpretation, recorded openly: §3 lists nine standalone drinks; the category's two other existing verified products — the standalone White Chocolate Raspberry Shake record and Family-Size Drink — were **retained** in the standalone section rather than silently dropped, because removing verified listings was not requested. The standalone WCR Shake and the WCR variants inside the Shakes family both remain, exactly as the data model holds them, with the relationship visible to visitors.

## 1. Files changed

**Created:**
- `lib/menu/drinks-view.ts` — server-side view model for the drinks category (§2).
- `components/DrinksExperience.tsx` — the category experience: family sections with size tables and per-variant detail disclosures, plus the standalone-drinks sections. Fully server-rendered; **zero client JavaScript added**.
- `components/NutritionFacts.tsx` — renders one dialog-verified nutrition panel exactly as recorded, plus the shared cholesterol-unit note.
- `docs/verification/phase-6b-2b-drinks-category.md` — this report.

**Modified:**
- `app/menu/[category]/page.tsx` — the Drinks & Shakes category now renders the new experience; its intro text was rewritten to describe the family structure. All other categories render exactly as before (verified: the Burgers page still serves the standard filter experience).
- `tests/data.test.ts` — one test added for the drinks view (§5).

**Not touched:** `/menu-prices/` and everything on it, all other routes and components, all data files (the canonical model is read, never duplicated or edited).

## 2. Data rules (enforced in the view model, before anything renders)

- **Full panels only when dialog-verified.** A configuration's complete nutrition panel is exposed only if `isNutritionPublishable` passes. Partial configurations expose headline calories only, flagged `headlineOnly` so the UI marks them with an asterisk and a plain-language explanation.
- **Prices only when field-verified.** A missing price stays null and renders as "Price not verified" — never $0. Water's genuine verified **$0.00 renders as $0.00**, and **no Large configuration exists for Water** anywhere in the experience (test-enforced).
- **Allergens** render only with verified status; an empty source list is worded "none listed in the official information" with the explicit sentence that this is **not** a claim the item is allergen-free.
- **Ingredients** render per recorded status: product-specific lists as-is; shared lists labelled as shared; `none-at-source` stated plainly ("the official source provides no ingredient list for this product") — which is exactly the Soft Drink family's situation, while **Tea variants expose their Iced Tea ingredient entry**, preserving the verified distinction between the two families.
- **Cholesterol** renders with its as-displayed unit ("g") plus a standing note disclosing the unresolved conflict with the official 2021 PDF's mg labelling.
- **Serving weights are withheld** for the Soft Drink and Tea families and for Craft Lemonade (Phase 4I recommendation; flagged source inconsistencies) — enforced in the view model and by test.
- **Source notes:** each product's recorded flags are shown to visitors as "Source notes", with internal bookkeeping flags (file paths, project-history references) filtered out by rule.
- No value is interpolated between sizes, flavours, or products; a size that was not verified for a flavour renders as a dash whose accessible text reads "not verified" — never as "unavailable".

## 3. What the page presents

- **Soft Drink family** — all 16 flavours in one table (Kids/Small/Medium/Large columns, exact configuration labels, price + calories per cell, asterisks on headline-only cells), then a per-flavour disclosure with full panels per size, allergens, and the no-ingredients-at-source statement. Small-size cells for 15 flavours show price + headline calories only, matching the evidence.
- **Tea family** — the same structure for 5 flavours, kept as its own family despite sharing flavours with Soft Drink; only Unsweet Tea shows all four sizes (the only ones captured), the rest show Medium — as recorded, not as assumed.
- **Shakes family** — 8 variants in one table with a **"Verification in progress" banner computed from the data** ("full nutrition panels are verified for 2 of 8 variants…"). White Chocolate Raspberry Shake and White Chocolate Raspberry Malt are distinct variants with their own verified panels. Core flavours show their verified Small prices/calories; their unverified Medium/Large configurations render as "Price not verified" with headline-only treatment — nothing invented.
- **Standalone drinks (11)** — Craft Lemonade, Hot Coffee, Iced Coffee, Flavored Hot Coffee, Honest Apple Juice, Simply Orange® Juice (with its "Also recorded as: Orange Juice" rename evidence), Prickly Pear Raspberry, Sleigh Berry Whatafresher®, Milk, the standalone White Chocolate Raspberry Shake, and Family-Size Drink — each with a per-configuration table (price, calories, protein/sodium where a verified panel exists) and a full-nutrition disclosure. Family-Size Drink shows its verified gallon prices and displayed total calories with the unresolved "SERVES 10" versus totals conflict stated in its source notes. Hot Coffee and Flavored Hot Coffee remain separate products, as verified.
- Anchor navigation (Soft Drink · Tea · Shakes · More drinks), the category page's existing reference-store disclosure strip above the experience, and per-section "Verified at Whataburger #111 … on 2026-11-22" lines keep store and date beside the data throughout.

## 4. Design and accessibility

- Same design system as the foundation (cream/charcoal/orange, rounded cards, amber disclosure pattern); family tables use scoped row/column headers and screen-reader captions; detail disclosures are native `<details>` elements — keyboard-operable with no JavaScript.
- The page is large (≈790 KB of HTML) because the complete verified drinks dataset is server-rendered for crawlability; the collapsed disclosures keep it usable. Page weight is recorded here as a known characteristic for launch QA, not hidden.

## 5. Quality assurance results

- **TypeScript** (`npx tsc --noEmit`): **pass, zero errors** (two defects were caught and fixed during the phase: nutrition-panel field names aligned to the schema, and the nullable evidence date handled explicitly).
- **ESLint** (`npm run lint`): **pass, zero errors.**
- **Tests** (`npm test`): **13/13 pass** — including the new drinks-view test asserting: family variant counts 16/5/8 and 11 standalones; Water has no Large configuration and keeps its verified $0.00 with a zero-calorie panel; family serving weights are withheld; Soft Drink exposes no ingredients while Tea exposes its Iced Tea entry; WCR Shake and Malt are distinct; a core shake flavour exposes exactly one priced configuration (Small) and no panels; every exposed panel is complete.
- **Production build** (`npm run build`): **pass — 24 routes**; `/menu-prices/` untouched and still building.
- **Rendered-page verification:** the production build was served locally and `/menu/drinks-shakes` inspected — all three family headings, the computed partial-verification banner, Tea's ingredient entry, Soft Drink's no-ingredients statement, the as-displayed cholesterol unit, the SERVES 10 conflict note, both rename evidences, and 32 headline-only disclosures are present in the served HTML; `/menu/burgers` confirmed unchanged.
- **Screenshots:** not possible in this environment for the local site (same limitation as 6B-1/6B-2A) — verification was by served-HTML inspection; a visual device pass remains advisable before launch.

## 6. Confirmations

- **v2 was not touched.** No transactional functionality exists or was introduced. No price, nutrition value, ingredient, allergen, size, or availability was invented; no thin per-flavour or per-size pages were created; no second copy of the menu data exists — the page renders from the canonical model through one view-model layer.

**Phase 6B-2B complete. Awaiting review before the next phase.**

---

# Review Corrections & Final QA (November 23, 2026)

The phase was returned for three corrections. All three are addressed below; the sections above describe the original build, and this addendum supersedes them where they differ (notably §1's file list and §3's standalone count).

## Correction 1 — HTML payload investigation and optimization

**Before measurements** (production build served locally, `/menu/drinks-shakes`):
- Total HTML response: **808,920 bytes**.
- Compressed: **37,435 bytes** over the wire (the production server's gzip; 36,248 with gzip -9) — the content is highly repetitive, so compression already removed ~95%.
- Composition: **512,541 bytes (63%) was `<script>` content — the React Server Components flight payload**, which re-serializes the rendered content alongside the markup for client navigation. Visible markup was only ~296 KB. Content inside `<details>` disclosures (hidden until opened, but crawlable and no-JS accessible): ~234 KB across 40 blocks.
- Duplication found: the dataset itself was not duplicated in the data layer, but its *rendering* was: **210 allergen blocks** (the identical allergen record re-rendered for every size of every flavour), ~1,778 nutrition rows each carrying long repeated utility-class strings, plus the two product sections removed under Corrections 2–3.

**Optimizations implemented (all content-preserving):**
1. **Allergen de-duplication** — when every configuration of a variant/product carries the identical allergen record, it now renders **once** with a sentence saying so; configurations that genuinely differ (e.g. Craft Lemonade with its topping) keep per-configuration lines. Implemented as `ConfigDetailsGroup` in `components/DrinksExperience.tsx`.
2. **Lean nutrition markup** — `components/NutritionFacts.tsx` now renders rows without per-row utility classes; styling moved to one `.nf` rule set in `app/globals.css`. Identical content, identical `<dl>` semantics and accessibility.
3. **Removal of the two sections** under Corrections 2–3 (Family-Size Drink; the duplicate standalone WCR Shake section).

**After measurements** (rebuilt, same method):
- Total HTML response: **481,713 bytes (−40.4%)**.
- Compressed: **30,947 bytes** over the wire (−17.3%); 29,979 with gzip -9.
- Script/flight bytes fell from 512,541 to 326,551 in absolute terms (its share is structural to the framework and scales with content).
- No verified information was removed to achieve this: every panel, ingredient list, allergen record, note, and disclosure from the original build is still present, verified by the test suite and by rendered-page inspection (Tea's ingredient entry, the shakes banner, Water's $0.00, and the merged WCR ingredients all confirmed in the served HTML).

## Correction 2 — Family-Size Drink removed from the public Drinks experience

**Decision: removed.** Justification, checked against the record:
- Phase 5 and the approved Phase 6A decision 6 explicitly **deferred** Family-Size Drink nutrition verification ("Core Shakes nutrition dialogs and Family-Size Drink nutrition verification are deferred. Do not publish unverified nutrition panels."). Its only captured data is header-level: four gallon prices and displayed **total** calories, with the unresolved "SERVES 10" versus ≈4× totals conflict.
- It was **not** in the Phase 6B-2B authorized standalone scope (nine products listed; Family-Size Drink is not among them). Its inclusion in the original build was my error — I reasoned "retain rather than drop" against an explicit scope list; the scope list governs.
- **What was done:** `lib/menu/drinks-view.ts` excludes it from the experience (with the decision documented in code), and `lib/menu/search-index.ts` no longer indexes it (a search result must not land on a page where the product does not appear). **Its canonical record, evidence, and the serving-basis conflict are fully preserved in `lib/menu/data-drinks.ts`** — nothing was deleted or silently discarded; if its verification is completed in a future research phase, re-adding it is a one-line change.
- `/menu-prices/` is **unchanged**, as instructed in this correction round: its four Family-Size rows rest on that page's own Phase 6B-2A authorization (verified *prices* only, which these are). Whether they should also be withdrawn for consistency is flagged here as an open question for the reviewer rather than decided unilaterally against the "remains unchanged" instruction.

## Correction 3 — Standalone White Chocolate Raspberry Shake de-duplicated

**Findings from the check:**
- **Duplicate visitor-facing content: yes.** The standalone section and the Shakes-family variant presented the same product on the same page, with the same Medium panel.
- **Conflicting prices or nutrition: no.** Phase 4F proved the standalone and family Medium panels numerically identical in all 13 fields — the problem was duplication, not conflict.
- **Duplicate search results: yes.** The search index held both a product entry and a family-variant entry with the same name.
- **Duplicate navigation / incorrect counts: yes** — the standalone section inflated the page's standalone count to 11 against the authorized 9.

**Decision: one visitor-facing representation — the Shakes-family variant.**
- The standalone section is removed from the Drinks experience and its product-level search entry is removed; the flavour is findable exactly once, as "White Chocolate Raspberry Shake — In the Shakes family" (test-enforced).
- **No evidence was lost:** the standalone record remains intact in the canonical data, and its **product-specific ingredient list** (the family listing shows only a shared list, per Phase 4F) is merged into the family variant's representation in the view model, labelled as coming from the flavour's own listing. The distinct **White Chocolate Raspberry Malt** record is untouched and remains a separate variant with its own verified panels.
- The standalone record also still backs the Nutrition comparison tool (a separate surface with a single entry and identical values) — noted here for completeness; no change made.

## Final QA (after corrections)

- **TypeScript** (`npx tsc --noEmit`): **pass, zero errors.**
- **ESLint** (`npm run lint`): **pass, zero errors.**
- **Tests** (`npm test`): **14/14 pass** — the drinks-view test was updated (9 standalones) and a dedicated corrections test added, asserting: both excluded records are absent from the view yet present in the canonical data; the family WCR variant carries the product-specific ingredients (including the raspberry purée entry) on every configuration; search contains no product entry for either record and exactly one WCR Shake hit (the family variant).
- **Production build** (`npm run build`): **pass — 24 routes.**
- **Rendered-page inspection:** `/menu/drinks-shakes` re-fetched and checked — Family-Size section and its SERVES 10 note gone; standalone WCR section gone (the name now appears only in the family context); raspberry ingredient present in the family variant; Soft Drink/Tea/Shakes sections, banner, Tea ingredients, and shared-allergen lines intact. `/menu-prices/` output is **byte-identical** to the previous build (239,629 bytes; 142-row table confirmed). Other category pages were verified unchanged in the original build check and their code paths were not touched in this round.
- **No unverified values became public claims:** the corrections only removed or de-duplicated content; the field-level publication gates are unchanged and test-covered.

## Files changed in this correction round

- `lib/menu/drinks-view.ts` — exclusions + WCR ingredient merge (documented in code).
- `lib/menu/search-index.ts` — the two product entries removed (documented in code).
- `components/DrinksExperience.tsx` — allergen de-duplication (`ConfigDetailsGroup`).
- `components/NutritionFacts.tsx` — lean markup.
- `app/globals.css` — the `.nf` rule set.
- `tests/data.test.ts` — updated drinks test + new corrections test.
- `docs/verification/phase-6b-2b-drinks-category.md` — this addendum.

**Confirmations:** v2 untouched; no transactional functionality; canonical data records for both corrected products fully preserved. **Corrections complete — Phase 6B-2B returned for review. Phase 6B-2C not begun.**
