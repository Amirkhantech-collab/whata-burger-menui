# Phase 4G — Fixed Single Drinks: Full Official Verification

- **Phase:** 4G — Fixed single drinks full verification (documentation-only research)
- **Verification date:** November 22, 2026
- **Store:** Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412, USA (location header: "Selected Location Airline & S Padre Island")
- **Target market:** United States — official site `whataburger.com`, prices in USD as displayed ($ symbol only).
- **Source path:** `whataburger.com/locations/111/menu` → Drinks & Shakes category → item page → "Show Nutrition" → "Nutrition & Allergen Information". Read-only: no sign-in, cart, order, or payment; "Add to My Order" never clicked.
- **Panels captured:** 4 — Honest Apple Juice · Simply Orange Juice · Milk (1% Regular) · Milk (1% Chocolate). **In every panel, the dialog's calorie value equals the page header's calorie value.**
- **Standing observations:** cholesterol is labelled **"Cholesterol (g)"** in every panel — recorded exactly as displayed, never converted (Phase 3E label conflict, unresolved at source); total fat/total carbs appear only in summary headers; no description text on any page; cross-contact warning present in all dialogs ("Whataburger does not operate allergen-free kitchens or restaurants. Our foods are prepared in restaurants and supplied from facilities that use shared equipment and processing lines, and as a result, menu items may contain or come into contact with major food allergens through cross-contact, even when not intentionally added."); footer notes identical ("2,000 Calories a day is used for general nutrition advice, but calorie needs vary." / "Additional nutrition information available upon request.").
- **⚠️ Layout note and correction of an earlier observation:** this session ran in a narrow layout (905 × 444) in which "What's On It" and "Your Item includes" sit inside a collapsible **"What Comes With It"** section. Expanding it shows **"Your Item includes: You can choose a side and drink later." on all three products below** — Phase 4E recorded no such line for these items because that section had not been expanded in that audit. The Phase 4E report is **not edited** (phase rules); this note supersedes its observation for these three products, and its "no line" records for other Drinks items should be treated as possibly incomplete until their verification phases expand the section.

## 1. Honest Apple Juice — VERIFIED (panel), with a disclosed source gap (no ingredients published)

- **Tile / heading:** "Honest Apple Juice" (no ®). **Price/calories:** **$2.59 | 35 Cal**.
- **Structure:** single group "HONEST APPLE JUICE:" — one radio [checked], "$2.59, 35 Cal". **No size slider and no customization options exist — explicitly none displayed.**
- **What's On It:** Honest Apple Juice · **Your Item includes:** You can choose a side and drink later.
- **Nutrition — summary:** Total Calories 35 · Total Fat (g) 0 · Total Carbs (g) 10
- **Nutrition — detail:** Weight (g) 200 · Calories 35 · Calories from Fat 10 · Saturated Fat (g) 0 · Trans Fat (g) 0 · **Cholesterol (g) 0** · Sodium (mg) 0 · Dietary Fiber (g) 0 · Protein (g) 4 · Sugars (g) 9
- **Allergens:** **NONE listed** — the Allergens heading appears with no icons or names (empty list, as displayed).
- **Ingredients:** **no Ingredients section exists in this dialog** — established by a full page-text read (the word "Ingredients" appears nowhere on the page). The source publishes no ingredient list for this product; none was inferred from the packaging artwork.
- **Package size:** **none displayed** anywhere on the page or in the dialog (no oz/fl oz/serving wording; only the dialog's Weight (g) 200). The product image is a branded "Honest Kids Organic Appley Ever After" juice box — artwork only, not evidence of size or contents.
- **⚠️ Internal inconsistencies (preserved as displayed):** **Calories from Fat 10 alongside Total Fat (g) 0**, and **Protein (g) 4** for an apple juice. Both values are recorded exactly as displayed, are flagged here as suspicious, and must not be published without this flag attached.

## 2. Simply Orange Juice — VERIFIED

- **Tile:** "Simply Orange Juice" · **Page heading: "Simply Orange® Juice"** (with ®). What's On It reads "Simply Orange® Orange Juice" in the rendered page (the text extraction renders it without the ® — both renderings recorded).
- **Price/calories:** **$2.99 | 160 Cal**
- **Structure:** single group "SIMPLY ORANGE® JUICE:" — one radio "Simply Orange Juice" [checked], "$2.99, 160 Cal". **No size slider and no customization options exist — explicitly confirmed none.**
- **Your Item includes:** You can choose a side and drink later.
- **Nutrition — summary:** Total Calories 160 · Total Fat (g) 0 · Total Carbs (g) 37
- **Nutrition — detail:** Weight (g) 340 · Calories 160 · Calories from Fat 0 · Saturated Fat (g) 0 · Trans Fat (g) 0 · **Cholesterol (g) 0** · Sodium (mg) 0 · Dietary Fiber (g) 0 · Protein (g) 2 · Sugars (g) 33
- **Allergens:** **NONE listed** — the Allergens heading is followed directly by the cross-contact warning (empty list, as displayed).
- **Ingredients (complete, verbatim):** "100% orange juice" — a single short entry, lowercase as displayed.
- **Package size:** **none displayed** anywhere (only Weight (g) 340). The product image is a branded Simply Orange bottle — artwork only.
- **Project comparison:** corresponds to the project entry **"Orange Juice"** (category `drinks-shakes`, all fields null) — **name differs** (official branded name "Simply Orange® Juice"); no value conflicts exist because the project record carries no values. The project's availability note ("Breakfast hours") is a project-side note; the official product is listed in the all-day Drinks & Shakes category — recorded as an observation, not edited.

## 3. Milk — VERIFIED (both selectable types)

- **Tile / heading:** "Milk". **Structure:** single group "MILK:" — radiogroup with 2 options: **1% Regular Milk** [checked] "$1.99, 110 Cal" · **1% Chocolate Milk** "$1.99, 160 Cal". **No size slider, no other groups.** Both types were captured as separate configurations of this one product; **no separate product record is created for Chocolate Milk in this phase.**
- **Package size:** **none displayed** on the page or in either dialog (only Weight (g) 236 in both). The image shows two small milk bottles — artwork only.
- **Ingredients:** **no Ingredients section exists in either dialog** (full page-text read, both configurations). The source publishes no ingredient list for either type; allergens are the only composition evidence available.
- **Allergens (both types):** Milk.

### 3.1 1% Regular Milk (default) — $1.99 | 110 Cal
- **What's On It:** 1% Regular Milk · Your Item includes: You can choose a side and drink later.
- **Nutrition — summary:** Total Calories 110 · Total Fat (g) 2.5 · Total Carbs (g) 13
- **Nutrition — detail:** Weight (g) 236 · Calories 110 · Calories from Fat 20 · Saturated Fat (g) 2 · Trans Fat (g) 0 · **Cholesterol (g) 10** · Sodium (mg) 130 · Dietary Fiber (g) 0 · Protein (g) 8 · Sugars (g) 12

### 3.2 1% Chocolate Milk — $1.99 | 160 Cal (price identical; calories differ)
- **What's On It:** 1% Chocolate Milk · Your Item includes: You can choose a side and drink later.
- **Nutrition — summary:** Total Calories 160 · Total Fat (g) 2.5 · Total Carbs (g) 27
- **Nutrition — detail:** Weight (g) 236 · Calories 160 · Calories from Fat 25 · Saturated Fat (g) 2 · Trans Fat (g) 0 · **Cholesterol (g) 10** · Sodium (mg) 220 · Dietary Fiber (g) 0 · Protein (g) 8 · Sugars (g) 25
- **Regular vs Chocolate — differ (5):** calories 110 → 160 · carbs 13 → 27 g · calories from fat 20 → 25 · sodium 130 → 220 mg · sugars 12 → 25 g. **Identical (7):** price $1.99 · weight 236 g · total fat 2.5 g · saturated fat 2 g · trans fat 0 · cholesterol (g) 10 · fiber 0 g · protein 8 g · allergens (Milk). (Total Fat (g) 2.5 is the first fractional fat value observed in this project.)

## 4. Historical cross-reference — 2021 official PDF (supplementary, historical only)

The PDF's "ORANGE JUICE & MILK" section lists: Orange Juice (11.5 fl oz) — 160 · 0 · 0 · 0 · 0 · 0 · 0 · 37 · 0 · 33 · 2 · 1% Low Fat Milk (8 fl oz) — 110 · 20 · 2.5 · 1.5 · 0 · 15 · 130 · 13 · 0 · 12 · 9 · 1% Low Fat Chocolate Milk (8 fl oz) — 160 · 25 · 2.5 · 1.5 · 0 · 10 · 220 · 27 · 0 · 25 · 8 (order: Cal · FatCal · Fat · Sat · Trans · Chol mg · Sodium · Carbs · Fiber · Sugar · Protein). **The PDF's size labels (11.5 fl oz / 8 fl oz) are historical labelling only — the current pages display no package size, and none is imported into the current records.** There is **no Honest Apple Juice row** in the PDF (the product post-dates or sits outside that document) — no comparison was forced for it.

| Configuration | Comparison |
|---|---|
| Simply Orange Juice (160) | **Identical in all 11 fields** to the 2021 "Orange Juice" row (160 · 0 · 0 · 0 · 0 · 0 · 0 · 37 · 0 · 33 · 2) — a complete historical match. |
| Milk — 1% Regular (110) | **3 differ:** sat 1.5 → 2; cholesterol 15 → 10; protein 9 → 8. **Identical (8):** calories 110; fat cal 20; fat 2.5; trans 0; sodium 130; carbs 13; fiber 0; sugar 12. |
| Milk — 1% Chocolate (160) | **1 differs:** sat 1.5 → 2. **Identical (10):** calories 160; fat cal 25; fat 2.5; trans 0; cholesterol 10; sodium 220; carbs 27; fiber 0; sugar 25; protein 8. |

## 5. Project-data comparison summary

| Product | Project state | Finding |
|---|---|---|
| Honest Apple Juice | **No project entry exists** | Officially listed and verified here; a new-entry candidate for a future data phase (nothing added in this phase) |
| Simply Orange Juice | Project entry "Orange Juice" (null fields) | **Name differs** (branded official name); no value conflicts; first verified record for that entry's product |
| Milk (both types) | **No project entry exists** | Officially listed and verified here (2 configurations, 1 product); a new-entry candidate for a future data phase |

## 6. Publication flags and unresolved issues

1. **Cholesterol "(g)" label** on all four panels — publish only with the as-displayed caveat (Phase 3E rule). (PDF comparisons above sit beside "(mg)" figures — label conflict unresolved, nothing converted.)
2. **Honest Apple Juice's internal inconsistencies** — Calories from Fat 10 with Total Fat 0, and Protein 4 g — are preserved as displayed and flagged; do not publish those fields without the flag.
3. **Missing ingredient lists at source:** Honest Apple Juice and Milk (both types) have **no Ingredients section at all** in their dialogs — no ingredient list may be published for them; Simply Orange Juice's entire published ingredient evidence is the single line "100% orange juice".
4. **Empty allergen lists** (Honest Apple Juice, Simply Orange Juice) are recorded as displayed; they are not proof that no allergens apply, and the cross-contact warning accompanies both dialogs.
5. **No package sizes are displayed** for any of the three products — the PDF's historical fl oz labels must not be presented as current package sizes.
6. **Phase 4E supersession (one point only):** the "Your Item includes" line exists on these three products (§header note); 4E's contrary observation for other Drinks items remains unverified either way until their phases expand the "What Comes With It" section.

## 7. Verification status

| Product / configuration | Status |
|---|---|
| Honest Apple Juice | **VERIFIED** (price, panel, allergens as displayed) — with disclosed source gap: no ingredients published by the source; two panel values flagged as internally inconsistent |
| Simply Orange Juice | **VERIFIED** — complete as displayed (single-line ingredient list; empty allergen list) |
| Milk — 1% Regular Milk | **VERIFIED** — with disclosed source gap: no ingredients published by the source |
| Milk — 1% Chocolate Milk | **VERIFIED** — same source gap; recorded as a configuration of Milk, not a separate product |

## 8. Files changed in this phase

- **Created:** `docs/verification/phase-4g-fixed-single-drinks.md` (this file).
- **Nothing else.** No changes to `lib/menu-data.ts`, application code, routes, metadata, public content, or earlier verification reports (including Phase 4E — its superseded observation is handled by note in this file, not by editing it). Nothing was published or deployed. **v2 was not opened or modified.**

**Phase 4G complete: all three fixed single drinks verified at Store #111 — 4 configuration panels, one complete 11-field historical match (Simply Orange Juice), and two products recorded for the project for the first time. Awaiting review before any further phase.**
