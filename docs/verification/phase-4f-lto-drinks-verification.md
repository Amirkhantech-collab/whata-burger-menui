# Phase 4F — LTO Drinks & WCR Malt: Full Official Verification

- **Phase:** 4F — LTO drinks full verification (documentation-only research)
- **Verification date:** November 22, 2026
- **Store:** Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412, USA (location header: "Selected Location Airline & S Padre Island")
- **Target market:** United States — official site `whataburger.com`, prices in USD as displayed ($ symbol only).
- **Source path:** `whataburger.com/locations/111/menu` → Drinks & Shakes category (`/locations/111/menu/categories/drinks-and-shakes-8`) → item page → "Show Nutrition" → "Nutrition & Allergen Information" → Ingredients. Read-only: no sign-in, cart, order, or payment; "Add to My Order" never clicked. Sliders/variants were moved only to observe values; every selection was restored to its default and the default header re-verified.
- **Panels captured:** 7 — WCR Shake standalone (Medium) · Sleigh Berry (16 oz and 20 oz) · WCR Shake family variant (Medium) · WCR Malt (Small, Medium, Large). **In every panel, the dialog's calorie value equals the page header's calorie value for that configuration.**
- **Standing observations:** cholesterol is labelled **"Cholesterol (g)"** in every panel — recorded exactly as displayed, never converted (Phase 3E label conflict, unresolved at source); total fat/total carbs appear only in summary headers; no description text on any page; cross-contact warning identical in all dialogs ("Whataburger does not operate allergen-free kitchens or restaurants. Our foods are prepared in restaurants and supplied from facilities that use shared equipment and processing lines, and as a result, menu items may contain or come into contact with major food allergens through cross-contact, even when not intentionally added."); footer notes identical ("2,000 Calories a day is used for general nutrition advice, but calorie needs vary." / "Additional nutrition information available upon request.").

## 1. White Chocolate Raspberry Shake (standalone LTO tile) — VERIFIED

- **Tile:** "White Chocolate Raspberry Shake" with the **"Limited Time Offer"** ribbon (the item page itself carries **no** LTO wording).
- **Heading:** "White Chocolate Raspberry Shake". **Only group:** "CHOOSE ONE:" — Shake variant [checked] / Malt variant; each variant has its own size slider (3 positions: Small - 16 oz / Medium - 20 oz / Large - 32 oz). **No toppings, whipped-cream, add-in, or ice groups exist on this page** — nothing about whipped cream appears anywhere on it.
- **Size headers (both variants, as displayed):**

| Variant | Small - 16 oz | Medium - 20 oz | Large - 32 oz |
|---|---|---|---|
| Shake | $3.99 · 450 Cal | **$4.79 · 560 Cal (default)** | $5.49 · 900 Cal |
| Malt | $3.99 · 460 Cal | $4.79 · 570 Cal | $5.49 · 910 Cal |

### 1.1 Default panel — Shake, Medium - 20 oz ($4.79 | 560 Cal)
- **What's On It:** White Chocolate Raspberry Shake (Medium - 20 oz)
- **Nutrition — summary:** Total Calories 560 · Total Fat (g) 14 · Total Carbs (g) 101
- **Nutrition — detail:** Weight (g) 429 · Calories 560 · Calories from Fat 120 · Saturated Fat (g) 8 · Trans Fat (g) 0 · **Cholesterol (g) 40** · Sodium (mg) 450 · Dietary Fiber (g) 0 · Protein (g) 12 · Sugars (g) 100
- **Allergens:** Milk
- **Ingredients (complete, verbatim):** "Whole Milk, Sugar, Whey Powder, Artificial Flavor, Disodium Phosphate, Propylene Glycol Monoesters, Mono- & Diglycerides, Cellulose Gum, Guar Gum, Sodium Citrate, Carrageenan, FD&C Yellow #5 & #6. Sugar, Water, Seedless Raspberry Puree, Contains 2% or Less of Natural Flavors, Citric Acid, Fruit and Vegetable Juice for Color, Pectin, Potassium Sorbate and Sodium Benzoate (Preservatives)." — two entries: the shake mix and a **raspberry-specific** second entry.

### 1.2 Standalone vs family variant — comparison result
The family-page WCR Shake panel at Medium (§3.1) is **numerically identical in every field** to §1.1 (560 Cal; fat 14; carbs 101; weight 429 g; fat cal 120; sat 8; trans 0; cholesterol (g) 40; sodium 450; fiber 0; protein 12; sugars 100) and its allergens are identical (Milk). **The values and configuration genuinely match.** The **ingredient presentations differ completely** (§3.1): the standalone page carries the product-specific two-entry list above (including the raspberry puree entry); the family page carries a shared four-entry list with **no raspberry entry**. The two listings are the same product with the same nutrition; they are **not** interchangeable as ingredient evidence — the standalone list is the product-specific one.

## 2. Sleigh Berry Whatafresher (standalone LTO tile) — VERIFIED

- **Tile:** "Sleigh Berry Whatafresher" with the **"Limited Time Offer"** ribbon (page carries no LTO wording). **Heading:** "Sleigh Berry Whatafresher®".
- **Default build (What's On It):** Sleigh Berry (16 oz), Freeze Dried Cranberries (1), Soft Whip (1), Ice (Regular).
- **Groups (complete):** DRINKS (CHOOSE ONE) — single option "Sleigh Berry" [checked], "$3.69, 175 Cal" at 16 oz / "$3.99, 210 Cal" at 20 oz; size slider 2 positions, ounces only (16 oz / 20 oz) · ADD-IN — Freeze Dried Cranberries [checked], no extra charge, 0 Cal, quantity 1 · Raspberry (unchecked), $1.00 extra, 15 Cal · TOPPINGS (CHOOSE ONE) — Soft Whip [checked], no extra charge, 120 Cal, quantity 1 · DRINK OPTIONS — Ice [checked], 0 Cal; ice slider Easy / Regular (default) / Extra — **ice level changes neither price nor calories** (verified at 20 oz: header $3.99 | 330 Cal at all three levels).
- **Header basis:** 175 (drink) + 0 (cranberries) + 120 (Soft Whip) + 0 (ice) = 295 Cal at 16 oz; 210 + 0 + 120 = 330 Cal at 20 oz (arithmetic on displayed component values, recorded to explain the header's basis).

### 2.1 Panel — 16 oz, default build ($3.69 | 295 Cal)
- **Nutrition — summary:** Total Calories 295 · Total Fat (g) 9 · Total Carbs (g) 47
- **Nutrition — detail:** Weight (g) 300 · Calories 295 · Calories from Fat 80 · Saturated Fat (g) 9 · Trans Fat (g) 0 · **Cholesterol (g) 10** · Sodium (mg) 40 · Dietary Fiber (g) 0 · Protein (g) 0 · Sugars (g) 44
- **Allergens:** Milk, Soy
- **Ingredients (complete, verbatim):** "Water: Tap" · "Hubert's Lemonade: Water, Cane Sugar, Lemon Juice Concentrate, Lemon Pulp, Natural Flavors" · "Syrup WhataFresher Cranberry Orange: SUGAR, WATER, GLYCERIN, CRANBERRY JUICE CONCENTRATE, ORANGE JUICE CONCENTRATE, VEGETABLE JUICE (COLOR), CITRIC ACID, POTASSIUM SORBATE (PRESERVATIVE), SODIUM BENZOATE (PRESERVATIVE), SPICES)" — **the entry ends with an unmatched closing parenthesis, preserved exactly** · "Cranberries, Freeze Dried: Cranberries"
- **Flag:** **no Soft Whip ingredient entry exists** although Soft Whip is a checked component contributing 120 Cal; the Milk and Soy allergens are listed without any ingredient entry naming soy. The allergen list is recorded as displayed and is **not** treated as proven complete against the build.

### 2.2 Panel — 20 oz, default build ($3.99 | 330 Cal)
- **Nutrition — summary:** Total Calories 330 · Total Fat (g) 9 · Total Carbs (g) 56
- **Nutrition — detail:** Weight (g) 365 · Calories 330 · Calories from Fat 80 · Saturated Fat (g) 9 · Trans Fat (g) 0 · **Cholesterol (g) 10** · Sodium (mg) 45 · Dietary Fiber (g) 0 · Protein (g) 0 · Sugars (g) 53
- **Allergens:** Milk, Soy · **Ingredients:** identical to §2.1 (including the unmatched parenthesis).
- Size change 16 → 20 oz moves only weight (300 → 365 g), calories (295 → 330), carbs (47 → 56 g), sodium (40 → 45 mg), and sugars (44 → 53 g); fat, fat cal, sat fat, trans fat, cholesterol, fiber, protein, allergens, and ingredients are unchanged — as displayed.

## 3. Shakes family page — WCR Shake comparison panel & WCR Malt

- **Page:** heading "Shakes"; single group "CHOOSE ONE:" — 8 variants, each with its own size slider; **no other customization groups**; **no LTO wording anywhere on this page** (the WCR options carry no LTO label here). Default: Vanilla Shake, Medium ($4.79 | 500 Cal) — restored and re-verified after the investigation.

### 3.1 WCR Shake variant at Medium - 20 oz ($4.79 | 560 Cal) — comparison panel
- **Nutrition — summary:** 560 · Total Fat (g) 14 · Total Carbs (g) 101
- **Nutrition — detail:** Weight (g) 429 · Calories 560 · Calories from Fat 120 · Saturated Fat (g) 8 · Trans Fat (g) 0 · **Cholesterol (g) 40** · Sodium (mg) 450 · Dietary Fiber (g) 0 · Protein (g) 12 · Sugars (g) 100
- **Allergens:** Milk — **numerically and allergen-identical to the standalone panel (§1.1).**
- **Ingredients (family-page list, verbatim):** "Artificially Flavored Vanilla Shake Mix: Whole milk, sugar, whey powder, artificial flavor, disodium phosphate, propylene glycol monoesters, mono glycerides, di glycerides, cellulose gum, guar gum, carrageenan, yellow #5 and yellow #6." · "Shared processing line: Milk and Soy" · "Chocolate Flavored Syrup: High fructose corn syrup, water, cocoa, salt, potassium sorbate (a preservative), natural and artificial flavors, and cellulose gum." · "Fruited Strawberry Syrup: High fructose corn syrup, seedless strawberry puree, artificial flavors, citric acid, sodium citrate, sodium benzoate (a preservative), artificial colors (Red 40 and Blue 1) and cellulose gum." — a **shared list for the whole Shakes page**: it includes the Chocolate and Strawberry flavours' syrups, words the vanilla mix differently from the standalone page ("Whole milk" lowercase, "mono glycerides, di glycerides" spaced, "yellow #5 and yellow #6", no Sodium Citrate, no "FD&C"), and contains **no raspberry entry at all**.

### 3.2 White Chocolate Raspberry Malt — VERIFIED at all three sizes
- **Exact displayed name:** "White Chocolate Raspberry Malt". **No customization groups** beyond the variant/size selection. **Allergens at every size: Milk.** **Ingredients at every size: the same shared family-page list as §3.1** — identical for Malt and Shake, with **no malt-specific ingredient entry anywhere**.

| Size | Header | Weight | Cal | Fat Cal | Fat | Sat | Trans | Chol (g) | Sodium | Carbs | Fiber | Protein | Sugars |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Small - 16 oz | $3.99 · 460 Cal | 343 g | 460 | 80 | 9 | 5 | 0 | 30 | 360 | 86 | 0 | 7 | 86 |
| Medium - 20 oz | $4.79 · 570 Cal | 429 g | 570 | 100 | 11 | 6 | 0 | 40 | 450 | 108 | 0 | 9 | 107 |
| Large - 32 oz | $5.49 · 910 Cal | 686 g | 910 | 160 | 18 | 10 | 0 | 65 | 720 | 173 | 0 | 14 | 171 |

(Fat/carbs from each panel's summary header; all other fields from its detail list. Note Small: sugars 86 g equals total carbs 86 g, as displayed.)

### 3.3 Malt vs Shake at Medium (family page)
**Differ (7):** calories 570 vs 560 · total fat 11 vs 14 g · total carbs 108 vs 101 g · calories from fat 100 vs 120 · saturated fat 6 vs 8 g · protein 9 vs 12 g · sugars 107 vs 100 g. **Identical (5):** weight 429 g · trans fat 0 · cholesterol (g) 40 · sodium 450 mg · fiber 0 g. Allergens identical (Milk); ingredients identical (the shared list). The Malt is therefore a **genuinely distinct configuration numerically**, despite sharing the Shake's ingredient presentation.

### 3.4 Variant or standalone? — evidence
The WCR Malt has **no tile and no product page of its own**. It exists only as a selectable radio variant in two places: the standalone WCR Shake page's "CHOOSE ONE:" group (§1) and the Shakes family page (§3). **Evidence conclusion: it is a distinct selectable variant within the shake product structure, not a separate standalone product.** (The project's final data model is not decided in this phase.)

### 3.5 Interface behaviour note
Selection behaviour differs by page: on the standalone page, selecting the Malt lands it at **Medium**, and an unselected variant's option line shows its Medium values; on the family page, selecting a variant starts it at **Small**, and unselected variants show Small values (except the page-default Vanilla Shake, which shows Medium). Option-line values are therefore context-dependent displays, recorded here only alongside the configuration actually selected.

## 4. Historical comparison — project records of October 21, 2026 (official app, Store #111)

The October records captured **price and calories only** (plus, for Sleigh Berry, a composition note; plus, for the Malt, a prose figure inside the WCR Shake entry's description). Panel fields have **no October counterpart** and are reported as newly captured, not as changed or unchanged.

| Item | Field | Oct 21, 2026 | Nov 22, 2026 | Status |
|---|---|---|---|---|
| WCR Shake (Medium) | Price | $4.79 | $4.79 | **Unchanged** |
| WCR Shake (Medium) | Calories | 560 | 560 (header and dialog) | **Unchanged** |
| WCR Shake | All nutrition-panel fields, allergens, ingredients | not recorded | captured in full (§1.1) | **Newly captured — non-comparable** |
| Sleigh Berry (16 oz) | Price | $3.69 | $3.69 | **Unchanged** |
| Sleigh Berry (16 oz) | Calories | 295 | 295 (header and dialog) | **Unchanged** |
| Sleigh Berry | Composition | "175 base + 0 cranberries + 120 soft whip" | 175 base + 0 cranberries + 120 Soft Whip, same components checked | **Unchanged** |
| Sleigh Berry | All nutrition-panel fields, allergens, ingredients | not recorded | captured in full (§2.1, §2.2) | **Newly captured — non-comparable** |
| WCR Malt (Medium) | Price / calories | $4.79 / 570 (description prose only) | $4.79 / 570 (header and dialog, §3.2) | **Unchanged — and now dialog-verified** |
| WCR Malt | Small / Large records | not recorded | captured in full (§3.2) | **Newly captured** |

**Changed values: none. Unresolved source conflicts:** the cholesterol "(g)" label (current site) versus "(mg)" (2021 PDF convention) remains unresolved at source; no 2021 PDF row exists for any of these three products (all post-date or sit outside that document), so no PDF comparison was forced. **Effect:** both LTO records' verification dates are now November 22, 2026 at dialog level — the 30-day LTO freshness clock restarts from today (the records in `lib/menu-data.ts` themselves were **not** edited in this phase).

## 5. Status summary

| Item | Status |
|---|---|
| White Chocolate Raspberry Shake (standalone, Medium default) | **VERIFIED** — full panel; Small/Large recorded as header values (dialogs at non-default sizes not opened, per the phase's own method) |
| Sleigh Berry Whatafresher (16 oz and 20 oz) | **VERIFIED** — full panels at both sizes |
| White Chocolate Raspberry Malt (family variant, all sizes) | **VERIFIED** — full panels at Small, Medium, and Large |
| Standalone ↔ family WCR Shake equivalence | **Established for values and allergens; NOT established for ingredients** (different presentations, §1.2) |

## 6. Issues that must remain flagged before publication

1. **Cholesterol "(g)" label** on all seven panels — publish only with the as-displayed caveat (Phase 3E rule).
2. **Family-page ingredient list is shared, not variant-specific** — it contains other flavours' syrups and no raspberry or malt entry; it must not be published as the WCR Shake's or Malt's ingredient list. The standalone page's list (§1.1) is the product-specific evidence for the Shake; **no product-specific ingredient list for the Malt exists in the source.**
3. **Sleigh Berry's missing Soft Whip ingredient entry** and its unmatched-parenthesis syrup entry (§2.1) — allergens (Milk, Soy) are listed without a soy-naming ingredient entry; do not present the ingredient list as complete against the build.
4. **LTO status:** both drinks remain limited-time; their records carry the 30-day re-verification rule from November 22, 2026.
5. **Malt data model undecided:** variant-within-Shakes evidence is recorded (§3.4); whether the project models it as a variant or an entry is a future data-phase decision — nothing was created or edited here.
6. **Non-default Shake sizes (Small/Large) are header-level only** — publishable as price/calorie displays for Store #111 with date, not as full nutrition records.

## 7. Files changed in this phase

- **Created:** `docs/verification/phase-4f-lto-drinks-verification.md` (this file).
- **Nothing else.** No changes to `lib/menu-data.ts`, application code, routes, metadata, public content, or earlier verification reports. Nothing was published or deployed. **v2 was not opened or modified.**

**Phase 4F complete: all three configurations verified at Store #111 — the two stale LTO records are refreshed at dialog level with zero changed values, and the WCR Malt is dialog-verified at all three sizes. Awaiting review before any further phase.**
