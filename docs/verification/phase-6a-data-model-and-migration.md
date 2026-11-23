# Phase 6A — Data Model Extension & Verified-Data Migration

- **Phase:** 6A — Data model extension & verified-data migration (APPROVED implementation phase)
- **Date:** November 22, 2026
- **Project:** v1 only — `~/workspace/whataburger-menu-guide/`. v2 was not opened, inspected, or modified.
- **Scope honoured:** data layer only. No redesign, no new pages, no route or content changes, no transactional functionality, no paid dependencies. The existing UI keeps working through a strict compatibility projection (§3.3).

## 1. Old schema limitations

The old `lib/menu-data.ts` (47 items) could not represent the verified research:
- Only four numeric fields existed (calories, protein, sodium, one price) — no fat, saturated/trans fat, calories from fat, carbohydrates, fiber, sugars, or serving weight.
- No ingredients field at all; allergens were a single free-text string.
- A single item-level `verificationStatus` flag — one flag implying (or denying) verification for every field at once, contrary to the approved per-field model.
- No sizes, variants, configurations, or product families; no per-field source/date; historical and current values shared one record shape.
- 42 items carried null values and a default source URL pointing at the **competitor's homepage**.

## 2. New schema design and rationale

Canonical model in `lib/menu/` (types in `lib/menu/types.ts`):

- **`Product`** — id, slug, exact name, `aliases` (former/project names; aliases resolve records, never duplicate listings), category, `kind: "standalone" | "family"`, `listingStatus: "current" | "unverified" | "historical" | "excluded"`, limitedTime/featured flags, this site's own description, availability note, primary `Evidence`, plus `historicalNotes` and anomaly `flags`.
- **`ProductVariant`** — flavours/variants inside a family, each with its own configurations.
- **`Configuration`** — one purchasable configuration (a size, a default build, a type). **Every field group carries its own status**: `priceUsd` + `priceStatus`; `nutrition` (a full `NutritionPanel` or null) + `nutritionStatus`; `allergensListed` + `allergensStatus`; `ingredients` + `ingredientsStatus`. Statuses: `verified / partial / unverified / conflicting` (ingredients additionally: `none-at-source`, `shared-list`).
- **`NutritionPanel`** — all 13 dialog fields, every one nullable. Cholesterol is stored as `cholesterolValue` + `cholesterolUnitAsDisplayed` — the unit is data, preserved exactly ("g" in current dialogs), never converted.
- **`Evidence`** — source type (`official-site-dialog / official-site-page / official-app / official-pdf-2021`), navigation-path detail, source URL (**null marks it missing rather than fabricating one**), reference store, verification date.
- **Null discipline:** missing is `null`, never 0; an empty as-displayed allergen list is `[]` with a mandatory-style note that it is not proof of absence; a genuinely displayed zero (Water's $0.00) is a verified 0 — the distinction is test-enforced (§7).
- **Publication helpers** (`isPricePublishable`, `isNutritionPublishable`): a panel is publishable only when dialog-verified; a price only when verified. Header-level data is `partial` and can never pass these gates.

### 3. Files changed

**Created:**
- `lib/menu/types.ts` — the schema (§2).
- `lib/menu/evidence.ts` — reference-store constant, established official URLs, evidence-record helpers.
- `lib/menu/data-burgers.ts` · `data-breakfast.ts` · `data-chicken.ts` · `data-sides-salads.ts` · `data-drinks.ts` · `data-families.ts` — the migrated records, transcribed from the Phase 3/4 verification reports.
- `lib/menu/index.ts` — assembly: `ALL_PRODUCTS` (all records incl. historical), `ACTIVE_PRODUCTS`, `HISTORICAL_PRODUCTS`, slug/alias lookup.
- `lib/menu/validate.ts` — structural + evidence validation (§7).
- `tests/data.test.ts` — 11 data-rule tests (§7); `tsconfig.test.json` — test compilation (CommonJS into `.test-build/`).
- `docs/verification/phase-6a-data-model-and-migration.md` — this report.

**Modified:**
- `lib/menu-data.ts` — **rewritten as a compatibility projection** over the new model (same exports the UI uses: `MenuItem`, `MENU_ITEMS`, `itemsByCategory`, `searchItems`). Projection rules: only active products appear; numeric fields project **only** from a dialog-verified default configuration; families project no single flavour's figures; verified prices carry a store + date price note.
- `package.json` — added the `test` script (no dependencies added).
- `tsconfig.json` — excluded `tests` and `.test-build` from the app type-check.
- `eslint.config.mjs` — added `.test-build/**` to the existing global ignores (compiled test output).
- `.gitignore` — added `.test-build/`.

**Not touched:** every file under `app/`, every component, `lib/site.ts`, all docs except this new report, and all earlier verification reports.

### Schema example (real records, abridged)

```ts
// Soft Drink family — Water variant: a verified zero, and no Large configuration exists.
{ id: "water", name: "Water", configurations: [
  { id: "water-medium", label: "Medium - 32 oz", priceUsd: 0, priceStatus: "verified",
    nutrition: { calories: 0, sodiumMg: 0, cholesterolValue: 0, cholesterolUnitAsDisplayed: "g", /* … */ },
    nutritionStatus: "verified",
    allergensListed: [], allergensStatus: "verified",
    allergensNote: "The official dialog's allergen list was empty as displayed — not proof the drink is allergen-free.",
    ingredients: null, ingredientsStatus: "none-at-source" },
  { id: "water-kids", label: "Kids - 16 oz", /* … */ } ] } // no Large — the size slider stops at Medium

// Core Vanilla Shake: price verified at header level; nutrition deliberately NOT publishable.
{ label: "Medium - 20 oz", priceUsd: 4.79, priceStatus: "verified",
  nutrition: { calories: 500, /* every other field null */ }, nutritionStatus: "partial",
  allergensListed: null, allergensStatus: "unverified", ingredients: null, ingredientsStatus: "unverified" }
```

## 4. Migration counts

- **60 product records** — 53 current · 1 unverified (Green Chile Double) · 6 historical · 0 excluded-status (the WhataWings bundles were never product records; they remain excluded by the Phase 3K decision and are simply not modelled).
- **29 family variants** (Soft Drink 16 · Tea 5 · Shakes 8) and **159 configurations** in total.
- **126 configurations carry fully dialog-verified nutrition panels**; **18 carry partial (header-level, calories-only) panels**; the rest are explicitly unverified/null.
- By group: Burgers 13 records (10 current, 1 unverified, 2 historical) · Breakfast 10 (all current) · Chicken 16 (13 current, 3 historical) · Sides & Salads 7 (6 current, 1 historical) · Standalone drinks 11 (all current) · Families 3.
- **All 16 approved verified-but-unlisted products were added** (decision 3): Signature Whatachick'n, Premium Whatachick'n, Whatachick'n Bites (9 pc), Buffalo Ranch Chicken Strip Sandwich Jr., Big Ranch Wrap, Honey BBQ Chicken Strip Sandwich Jr., Cobb Salad, Applesauce, Family Fry Box, Honest Apple Juice, Milk, Craft Lemonade, Prickly Pear Raspberry, Iced Coffee, Flavored Hot Coffee, and the Tea family.

## 5. Counts by evidence status (configuration level)

| Field group | Verified | Partial | Unverified |
|---|---|---|---|
| Price | all current-listed configurations with a displayed price | — (prices are displayed or absent) | Green Chile Double; 10 core-shake size configurations whose headers were never captured (Phase 4E recorded only Small for five core variants — recorded honestly as unverified, not interpolated) |
| Nutrition | 126 panels | 18 (calories-only, header-level) | core Shakes beyond Vanilla sizes noted above; Family-Size Drink beyond displayed totals; WCR Shake Small/Large full panels |
| Allergens | every dialog-verified configuration | — | core Shakes, Family-Size Drink, unverified/historical records |
| Ingredients | product-specific lists where the dialog provides them | — | `none-at-source`: Soft Drink family (all), Honest Apple Juice, Milk · `shared-list`: Shakes family, Hot Coffee, Iced Coffee, Flavored Hot Coffee |

## 6. Products excluded and reasons

- **From active listings (retained as historical records):** Bacon Blaze Jalapeño Double and Jr. (stale Oct 21 app price/calories only, dialog never opened), Whatachick'n Sandwich (equivalence with Signature/Premium not established), Buffalo Ranch Chicken Strip Sandwich full-size (not listed at #111), Chicken Fajita Taco (not listed at #111), Apple Slices (not listed at #111; a different product from Applesauce).
- **Not modelled at all:** WhataWings 18/36 bundles and the 72 Party Pack (no fixed default configuration — Phase 3K), Whatameal configurations (never verified), the 9 unlisted official Breakfast items and other name-only listings (no verification, no add decision).

## 7. Validation rules and test results

`lib/menu/validate.ts` enforces: identity/duplicates (ids, slugs); family/standalone structure; verified price ⇒ value present; value present ⇒ not marked unverified; verified nutrition ⇒ panel with calories; cholesterol value ⇒ as-displayed unit present and one of the two source units ("g"/"mg"); verified allergens ⇒ list present ([] allowed, null not); verified ingredients ⇒ entries present; `none-at-source` ⇒ no entries; historical/excluded records ⇒ no current-verified nutrition; verified fields ⇒ dated, typed product evidence; alias collisions with other products' slugs/names.

`tests/data.test.ts` (node:test, no new dependencies) — **11/11 pass**, covering: whole-dataset validation returns zero issues; alias non-duplication (retired "Malt"/"Sweet Tea" records do not exist as products); historical products retained but absent from `MENU_ITEMS`; missing-vs-zero (Green Chile null price vs Water's verified $0.00); Water has no Large configuration; family variant counts 16/5/8; cholesterol units preserved as "g" on every panel; field-specificity (Vanilla Shake Medium: price publishable, nutrition not; Honest Apple Juice: nutrition verified, ingredients none-at-source); empty allergen list semantics (Applesauce); Family Fry Box total-basis flag; compatibility projection publishes only field-verified values and cites no competitor source anywhere.

One test was corrected during this phase: its first version asserted that any projected price implies item-level "verified" — contradicting the field-specific model. The test now asserts per-field backing (a verified price may sit beside unverified nutrition, which is exactly the model the phase required). No data was changed to satisfy a test.

## 8. TypeScript, ESLint, and production build results

- **TypeScript** (`npx tsc --noEmit`): **pass, zero errors.**
- **ESLint** (`npm run lint`): **pass, zero errors** (after adding the compiled-test-output ignore, §3).
- **Tests** (`npm test`): **11/11 pass.**
- **Production build** (`npm run build`): **pass — 22 routes**, identical route set to the pre-phase build. No pre-existing failures were found in any check.

**Value spot-checks (migration QC, against the reports):** Double Meat $7.19 / sodium 1470 / protein 47 ✓ · Breakfast Platter cholesterol 655 with unit "g" ✓ · Honey BBQ Jr. 655 Cal / sugars 12 ✓ · WCR Malt Medium $4.79 / 570 Cal / protein 9 / sodium 450 ✓ · Coca-Cola Medium $2.69 / 390 / sodium 105 / sugars 107 ✓ · Sleigh Berry 16 oz $3.69 / 295 ✓ · renames carry aliases (Simply Orange® Juice ← "Orange Juice"; Hot Coffee ← "Coffee") ✓.

## 9. Source URL migration results

The old default source URL (competitor homepage) **survives nowhere** — enforced by test. Verified records now cite the official menu entry (`https://whataburger.com/locations/111/menu`), the established Drinks & Shakes category URL, or the Breakfast category URL recorded in the Phase 3D/3F reports, each with the navigation path in the evidence detail. The 2026-10-21 app records carry `sourceUrl: null` — marked missing, not fabricated.

## 10. Historical records retained

Six records (§6) plus per-product `historicalNotes` where the reports support them (e.g. Bacon Blaze Whatachick'n's identical October app observation; Simply Orange Juice's 11-field-identical 2021 PDF row; Hot Coffee's PDF differ counts; Milk's historical 8 fl oz labelling). Historical values never populate current fields; the two stale LTO records hold their October price/calories as `partial` evidence under historical listing status, outside every listing.

## 11. Remaining data gaps and blockers

1. Core Shakes flavours: full nutrition dialogs deferred (approved decision 6) — 10 size configurations lack even header values (recorded unverified).
2. Family-Size Drink: no dialogs opened (deferred); "SERVES 10" vs ≈4× totals conflict preserved unresolved.
3. Soft Drink Small-size panels for 15 flavours and Tea non-Unsweet sizes: not captured (Phase 4I gap) — configurations simply do not exist in the data for them.
4. Cobb Salad dressing-inclusive panel: not obtainable read-only (Phase 4D) — flagged on the record.
5. Flagged suspect values travel with their records (Spicy Chicken weight 143 g; Craft Lemonade weights; Honest Apple Juice fat-calories/protein; drink-family weights) — publication treatment is a next-phase rendering decision.
6. Desserts and Kids categories remain unresearched (empty in data, honest empty states in UI, unchanged).
7. No deployment/domain work (unchanged, deferred).

## 12. Confirmations

- Historical values never overwrite current values; unverified fields remain unverified; the competitor fallback URL is gone from the data and from every projected listing.
- Aliases create no duplicate active listings (test-enforced).
- No transactional functionality was introduced; no pages, routes, components, or content were redesigned or removed; the app builds and runs as before (22 routes).
- **v2 was not touched.**

**Phase 6A complete. The data layer now holds everything the research verified — field by field, with its evidence and its anomalies attached. Awaiting review before the next implementation phase.**
