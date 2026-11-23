# Phase 4H — Five Drink Products: Full Official Verification

- **Phase:** 4H — Five drink products full verification (documentation-only research)
- **Verification date:** November 22, 2026
- **Store:** Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412, USA (location header: "Selected Location Airline & S Padre Island")
- **Target market:** United States — official site `whataburger.com`, prices in USD as displayed ($ symbol only).
- **Source path:** `whataburger.com/locations/111/menu` → Drinks & Shakes category → item page → "Show Nutrition" → "Nutrition & Allergen Information" → Ingredients. Read-only: no sign-in, cart, order, or payment; "Add to My Order", "Choose Side & Drink", and "Continue" never clicked. Selections were changed only to observe panel responses and were restored to defaults afterwards (each default re-verified).
- **Panels captured:** 12 — Craft Lemonade ×3 (Small, Medium, Small + Soft Whip) · Hot Coffee ×3 (Small, Medium, Large) · Prickly Pear Raspberry ×2 (16 oz, 20 oz) · Iced Coffee ×2 (Medium, Large) · Flavored Hot Coffee ×2 (Vanilla 12 oz, Caramel 12 oz). **In every panel, the dialog's calorie value equals the page header's calorie value for that configuration.**
- **Standing observations:** cholesterol is labelled **"Cholesterol (g)"** in every panel — recorded exactly as displayed, never converted (Phase 3E label conflict, unresolved at source); total fat/total carbs appear only in summary headers; no description text on any page; no LTO or unavailability wording on any of the five pages; cross-contact warning identical in all dialogs ("Whataburger does not operate allergen-free kitchens or restaurants. Our foods are prepared in restaurants and supplied from facilities that use shared equipment and processing lines, and as a result, menu items may contain or come into contact with major food allergens through cross-contact, even when not intentionally added."); footer notes identical ("2,000 Calories a day is used for general nutrition advice, but calorie needs vary." / "Additional nutrition information available upon request.").
- **"What Comes With It" / layout note:** this session ran in the wide layout (1920 × 1000), in which there is **no collapsible section** — "What's On It" is displayed directly on all five pages, and the expansion instruction was satisfied in substance (nothing was collapsed). In this layout, **no "Your Item includes" line is displayed on products A–D; only Flavored Hot Coffee (§5) shows one.** Compare Phase 4G (narrow layout), where the line appeared inside the collapsed section for the three fixed singles — the line's visibility is layout- and page-dependent; each phase records what its layout actually displayed, and the difference is preserved here rather than reconciled.

## 1. Craft Lemonade — VERIFIED

- **Heading:** "Craft Lemonade". **Default:** Small 16 oz, **$2.39 | 160 Cal** · What's On It: "Small Craft Lemonade, Ice (Regular)".
- **Groups:** LEMONADE — single radio [checked] with size slider (2 positions: 16oz / 20oz) · ADD-IN — Freeze Dried Cranberries ($1.00 extra, 0 Cal), Raspberry ($1.00 extra, 15 Cal), both unchecked · TOPPINGS (CHOOSE ONE) — Soft Whip ($1.00 extra, 120 Cal), unchecked · DRINK OPTIONS — Ice [checked], 0 Cal, ice slider Easy / Regular (default) / Extra. **Ice level changes neither price nor calories** (verified at all three positions; only the What's On It text changes).
- **Ingredients (all configurations, verbatim):** "Hubert’s Lemonade (Coca-Cola): Water, Cane Sugar, Lemon Juice Concentrate, Lemon Pulp, Natural Flavors." — **the list does not change when Soft Whip is selected (§1.3): no Soft Whip entry exists.**

### 1.1 Small 16 oz, plain default ($2.39 | 160 Cal)
- **Summary:** 160 · Total Fat (g) 0 · Total Carbs (g) 36
- **Detail:** Weight (g) **57** · Calories 160 · Calories from Fat 0 · Saturated Fat (g) 0 · Trans Fat (g) 0 · **Cholesterol (g) 0** · Sodium (mg) 10 · Dietary Fiber (g) 0 · Protein (g) 0 · Sugars (g) 36
- **Allergens:** NONE listed (empty).
- **⚠️ Flag:** serving weight **57 g** for a 16 oz drink (71 g at 20 oz, §1.2) is implausibly low beside comparable drinks (e.g. Sleigh Berry 300 g at 16 oz, Phase 4F). Preserved as displayed on both sizes; held out of any public weight claim.

### 1.2 Medium 20 oz ($2.69 | 200 Cal)
- **Summary:** 200 · Total Fat (g) 0 · Total Carbs (g) 45
- **Detail:** Weight (g) **71** · Calories 200 · Calories from Fat 0 · Saturated Fat (g) 0 · Trans Fat (g) 0 · **Cholesterol (g) 0** · Sodium (mg) 15 · Dietary Fiber (g) 0 · Protein (g) 0 · Sugars (g) 45
- **Allergens:** NONE listed (empty). **Ingredients:** identical to §1.1.

### 1.3 Small 16 oz + Soft Whip topping ($3.39 | 280 Cal) — add-in configuration, VERIFIED
- **Selection recorded exactly:** Soft Whip topping checked (quantity 1, $1.00 extra, 120 Cal displayed); no ADD-IN selected; Small 16 oz; Ice Regular. What's On It: "Small Craft Lemonade, Soft Whip (1), Ice (Regular)".
- **Summary:** 280 · Total Fat (g) 9 · Total Carbs (g) 44
- **Detail:** Weight (g) 99 · Calories 280 · Calories from Fat 80 · Saturated Fat (g) 9 · Trans Fat (g) 0 · **Cholesterol (g) 10** · Sodium (mg) 40 · Dietary Fiber (g) 0 · Protein (g) 0 · Sugars (g) 42
- **Allergens:** **Milk, Soy** (changed from the plain panel's empty list).
- **Finding:** add-ins **do** change the panel (values and allergens respond to the selection), but the **ingredient list does not** — it remains the lemonade entry alone, with no Soft Whip entry, even though Milk and Soy appear as allergens (the same pattern as Sleigh Berry's Soft Whip, Phase 4F §2.1). Add-in calorie effects are therefore panel-verified for this configuration only; nothing was assumed additive for the unselected add-ins (Cranberries, Raspberry), whose panel effects were not captured.

## 2. Hot Coffee — VERIFIED (all three sizes)

- **Heading:** "Hot Coffee" (project entry is named "Coffee" — §6). **Default:** Medium 16 oz, **$2.49 | 0 Cal** · What's On It: "Medium Hot Coffee".
- **Sizes (slider, 3):** Small - 12 oz $1.99 · Medium - 16 oz $2.49 (default) · Large - 20 oz $2.89 — **all display 0 Cal**.
- **Groups:** COFFEE (CHOOSE) — single option "Regular" [checked] (the only included default; everything below is an unchecked optional addition) · SWEET CREAM (ADD $) — Sweet Cream $0.30 extra, 90 Cal · EXTRA FLAVORING — Vanilla 30 Cal, Caramel 30 Cal (no extra charge) · EXTRA SWEETENER — Yellow Sugar Free Sweetener 0, Pink Sugar Free Sweetener 0, Sugar Packet 10 (no extra charge) · EXTRA CREAMER — Half & Half Creamer 10 (no extra charge) · POPULAR DESSERTS (ADD $) — Hot Apple Pie $1.99/270, Cinnamon Roll $3.29/570, Chocolate Chip Cookie $1.99/330, Brownie $3.29/390. **Not all options are zero-calorie** — flavourings, sweetener packet, creamer, and sweet cream all carry displayed calories, as recorded.
- **Ingredients (identical at all three sizes, verbatim):** "Whataburger Colombian Blend - Regular Hot Coffee (118335) INGREDIENTS: 100% GROUND COFFEE." · "Choice Of:" · "Whataburger Sweet Cream Coffee Creamer – Artificially Flavored (53216) INGREDIENTS: GRADE A MILK, GRADE A CREAM, SUGAR, WATER, ARTIFICIAL FLAVOR, SODIUM CITRATE, TETRASODIUM PYROPHOSPHATE, CARRAGEENAN. CONTAINS: MILK." · "Or" · "Whataburger Caramel Flavored Syrup for Coffee (118328) INGREDIENTS: HIGH FRUCTOSE CORN SYRUP, WATER, GLYCERIN, NATURAL AND ARTIFICIAL FLAVORS, POTASSIUM SORBATE (PRESERVATIVE), CITRIC ACID, CARAMELIZED SUGAR SYRUP, CORN SYRUP, CARAMEL COLOR." · "Or" · "Whataburger Chocolate Flavored Syrup for Mocha Coffee (118318) INGREDIENTS: HIGH FRUCTOSE CORN SYRUP, WATER, GLYCERIN, COCOA (PROCESSED WITH ALKALI), CONTAINS 1% OR LESS OF: NATURAL AND ARTIFICIAL FLAVORS, SUGAR, POTASSIUM SORBATE (PRESERVATIVE), CITRIC ACID, SALT, GELLAN GUM, XANTHAN GUM." · "Or" · "Whataburger Vanilla Flavored Syrup for Coffee (118323) INGREDIENTS: HIGH FRUCTOSE CORN SYRUP, WATER, GLYCERIN, NATURAL AND ARTIFICIAL FLAVOR, POTASSIUM SORBATE (PRESERVATIVE), CITRIC ACID."
  — a **shared "Choice Of:" list of possible additions**, not the selected build's ingredients: it includes a **Chocolate Flavored Syrup for Mocha Coffee** entry although **no Mocha option exists on this page**, and the creamer entry carries "CONTAINS: MILK." while the default panel's allergen list is **empty** (no creamer is selected by default).

### 2.1–2.3 Panels — Small / Medium / Large
All three panels are **zero in every field except Weight**:
| Size | Header | Weight | Every other field |
|---|---|---|---|
| Small - 12 oz | $1.99 · 0 Cal | 360 g | Calories 0 · Fat Cal 0 · Fat 0 · Sat 0 · Trans 0 · Cholesterol (g) 0 · Sodium 0 · Carbs 0 · Fiber 0 · Protein 0 · Sugars 0 |
| Medium - 16 oz (default) | $2.49 · 0 Cal | 480 g | (identical zeros) |
| Large - 20 oz | $2.89 · 0 Cal | 600 g | (identical zeros) |
- **Allergens (all sizes):** NONE listed (empty).
- **Wording anomaly:** the Large build line reads "Large **Regular** Hot Coffee" while Small/Medium read "Small Hot Coffee" / "Medium Hot Coffee".

## 3. Prickly Pear Raspberry — VERIFIED (both sizes) — standalone product, recorded separately

- **Heading:** "Prickly Pear Raspberry" (with a duplicated sub-line of the same name). **Default:** 16 oz, **$3.69 | 250 Cal** · What's On It: "Prickly Pear (16oz), Raspberry (1), Ice (Regular)". **No LTO or seasonal label anywhere** (Phase 4E finding confirmed again today). This record stands entirely on this product's own page; nothing is shared with or inferred from the Sleigh Berry Whatafresher.
- **Groups:** DRINKS (CHOOSE ONE) — single option "Prickly Pear" [checked], "$3.69, 235 Cal" at 16oz; size slider 2 positions (16oz / 20oz, ounces only) · ADD-IN — Raspberry [checked], no extra charge, 15 Cal, quantity 1 · Freeze Dried Cranberries ($1.00 extra, 0 Cal), unchecked · DRINK OPTIONS — Ice [checked], 0 Cal, ice slider (Regular default). **No TOPPINGS group.**
- **Header basis:** 235 (drink) + 15 (Raspberry) = 250 Cal at 16 oz; 285 + 15 = 300 Cal at 20 oz (displayed component values).
- **Ingredients (both sizes, verbatim):** "Prickly Pear Flavored Syrup: Sugar, Water, Glycerin, Natural Flavor, Citric Acid, Red Cabbage Juice (Color), Sodium Benzoate and Potassium Sorbate (Preservatives), Salt." · "Hubert’s Lemonade: Water, Cane Sugar, Lemon Juice Concentrate, Lemon Pulp, Natural Flavors." · "Freeze Dried Raspberry: Raspberries." — note the checked add-in is labelled "Raspberry" on the page but "Freeze Dried Raspberry" in the ingredients; the unchecked Freeze Dried Cranberries option has **no** ingredient entry.

### 3.1 16 oz, default build ($3.69 | 250 Cal)
- **Summary:** 250 · Total Fat (g) 0 · Total Carbs (g) 49
- **Detail:** Weight (g) 258 · Calories 250 · Calories from Fat 0 · Saturated Fat (g) 0 · Trans Fat (g) 0 · **Cholesterol (g) 0** · Sodium (mg) 35 · Dietary Fiber (g) 2 · Protein (g) 0 · Sugars (g) 49 (= total carbs, as displayed)
- **Allergens:** NONE listed (empty).

### 3.2 20 oz, default build ($3.99 | 300 Cal)
- **Summary:** 300 · Total Fat (g) 0 · Total Carbs (g) 62
- **Detail:** Weight (g) 322 · Calories 300 · Calories from Fat 0 · Saturated Fat (g) 0 · Trans Fat (g) 0 · **Cholesterol (g) 0** · Sodium (mg) 40 · Dietary Fiber (g) 2 · Protein (g) 0 · Sugars (g) 61
- **Allergens:** NONE listed (empty). **Ingredients:** identical to §3.1. Size change moves only weight, calories, carbs, sodium, sugars.

## 4. Iced Coffee — VERIFIED (both sizes)

- **Heading:** "Iced Coffee". **Default:** Large 20 oz, **$3.99 | 90 Cal** · What's On It: "Large Sweet Cream Iced Coffee, Sweet Cream (Regular)".
- **Sizes (slider, 2):** Medium - 16 oz $3.69 · Large - 20 oz $3.99 — **both display 90 Cal** (full panels captured for both, §4.1–4.2, per the phase instruction).
- **Groups:** COFFEE (CHOOSE) — Regular [checked] ("$3.99, 0 Cal" at Large); **Vanilla and Caramel options display NO price/calorie line** · SWEET CREAM (ADD $) — Sweet Cream [checked], no extra charge, 90 Cal, with an **amount slider: Regular (value 0) / Extra (value 1, "$0.30 extra, 110 Cal" — selecting Extra changed the header to $4.29 | 110 Cal; header-level observation only, no panel opened at Extra; restored to Regular)** · EXTRA FLAVORING — Vanilla 30, Caramel 30 · EXTRA SWEETENER — two sugar-free 0, Sugar Packet 10 · EXTRA CREAMER — Half & Half 10 · POPULAR DESSERTS (ADD $) — same 4 items as Hot Coffee.
- **Ingredients (both sizes):** the same shared "Choice Of:" list as Hot Coffee (§2), differing only in the blend entry: "Whataburger Colombian Blend - **Iced Coffee (118338)** INGREDIENTS: 100% GROUND COFFEE." — including the same Mocha syrup entry for which no option exists on this page either.

### 4.1 Large 20 oz, default ($3.99 | 90 Cal)
- **Summary:** 90 · Total Fat (g) 7 · Total Carbs (g) 7
- **Detail:** Weight (g) 662 · Calories 90 · Calories from Fat 70 · Saturated Fat (g) 5 · Trans Fat (g) 0 · **Cholesterol (g) 20** · Sodium (mg) 45 · Dietary Fiber (g) 0 · Protein (g) 0 · Sugars (g) 7
- **Allergens:** Milk.

### 4.2 Medium 16 oz ($3.69 | 90 Cal)
- **Summary:** 90 · Total Fat (g) 7 · Total Carbs (g) 7
- **Detail:** Weight (g) 542 · Calories 90 · Calories from Fat 70 · Saturated Fat (g) 5 · Trans Fat (g) 0 · **Cholesterol (g) 20** · Sodium (mg) 45 · Dietary Fiber (g) 0 · Protein (g) 0 · Sugars (g) 7
- **Allergens:** Milk. **Ingredients:** identical to §4.1.
- **Size finding (the phase's question):** changing size changes **price ($3.69 → $3.99) and weight (542 → 662 g) only** — every nutrition field is identical, because the panel's values come from the included Sweet Cream at the same "Regular" amount at both sizes while the coffee itself is 0 Cal (as displayed; recorded, not calculated). What's On It wording also differs by size ("Regular (Medium - 16oz)" vs "Large Sweet Cream Iced Coffee").

## 5. Flavored Hot Coffee — VERIFIED (both variants) — a separate product from Hot Coffee

- **Heading:** "Flavored Hot Coffee" — its own page and structure, recorded separately from Hot Coffee (§2) throughout. **Default:** Vanilla variant, 12 oz, **$2.79 | 150 Cal** · What's On It: "Hot Coffee with Vanilla and Sweet Cream (12 oz.), Sweet Cream (Regular)".
- **"Your Item includes: You can choose a side and drink later."** — the only one of this phase's five products displaying the line (wide layout); the page uses the salads-style **"Choose Side & Drink" / "Continue"** buttons (neither clicked). The product image carries a "FLAVORED" badge.
- **Groups:** COFFEE (CHOOSE) — "Hot Coffee with Vanilla and Sweet Cream" [checked] ("$2.79, 60 Cal" at 12 oz) · "Hot Coffee with Caramel and Sweet Cream" ("$2.79, 60 Cal" at 12 oz); each variant has its own size slider (3 positions, written "12 oz." with a period) · SWEET CREAM (ADD $) — Sweet Cream [checked], no extra charge, 90 Cal, amount slider (only "Regular" observed on this page; its other positions were not probed here — the equivalent slider on Iced Coffee has Regular/Extra, §4, recorded there only) · EXTRA FLAVORING — Vanilla 30, Caramel 30 · EXTRA SWEETENER — two sugar-free 0, Sugar Packet 10 · EXTRA CREAMER — Half & Half 10. **No POPULAR DESSERTS group** (differs from Hot Coffee and Iced Coffee).
- **Header basis:** coffee option line (60 Cal at 12 oz) + included Sweet Cream (90 Cal) = 150 Cal.
- **Ingredients (both variants):** the same shared "Choice Of:" list as Hot Coffee (§2), with the Regular Hot Coffee blend entry (118335) — including the Mocha syrup entry with no corresponding option.
- **Vanilla size headers:** 12 oz $2.79 | 150 Cal · 16 oz $3.39 | 180 Cal · 20 oz $3.99 | 210 Cal (dialogs not opened at 16/20 oz).

### 5.1 Vanilla variant, 12 oz ($2.79 | 150 Cal)
- **Summary:** 150 · Total Fat (g) 7 · Total Carbs (g) 20
- **Detail:** Weight (g) 322 · Calories 150 · Calories from Fat 70 · Saturated Fat (g) 5 · Trans Fat (g) 0 · **Cholesterol (g) 20** · Sodium (mg) 45 · Dietary Fiber (g) 0 · Protein (g) 0 · Sugars (g) 17
- **Allergens:** Milk.

### 5.2 Caramel variant, 12 oz ($2.79 | 150 Cal)
- **Summary:** 150 · Total Fat (g) 7 · Total Carbs (g) 20
- **Detail:** Weight (g) 322 · Calories 150 · Calories from Fat 70 · Saturated Fat (g) 5 · Trans Fat (g) 0 · **Cholesterol (g) 20** · Sodium (mg) 45 · Dietary Fiber (g) 0 · Protein (g) 0 · Sugars (g) 17
- **Allergens:** Milk. **Ingredients:** identical to §5.1.
- **Finding:** the Caramel panel is **numerically identical to the Vanilla panel in every field** — the two variants differ only in the flavour syrup named in the build; the panel does not distinguish them. Both are recorded in full regardless.

## 6. Historical and project-data comparisons

**Project data (`lib/menu-data.ts`, read read-only):** of the five products, only Hot Coffee has a project entry — **"Coffee"** (category `drinks-shakes`, all fields null): **name differs** (Coffee → Hot Coffee); no value conflicts (no project values exist); all of §2 is **newly captured**. Craft Lemonade, Prickly Pear Raspberry, Iced Coffee, and Flavored Hot Coffee have **no project entries** (established in Phase 4E) — their sections are first records, classified **newly captured**, with no project comparison possible.

**2021 official PDF (historical only):** the "COFFEE & TEA" section's plain Coffee rows are the genuinely comparable historical entries for Hot Coffee (sizes match exactly: 12/16/20 fl oz). PDF order: Cal · FatCal · Fat · Sat · Trans · Chol mg · Sodium · Carbs · Fiber · Sugar · Protein.
- **Small Coffee (12 fl oz)** — 5 · 0 · 0 · 0 · 0 · 0 · 5 · 0 · 0 · 0 · 0 → **2 differ:** calories 5 → 0; sodium 5 → 0. **Identical (9):** all remaining fields (all zero in both).
- **Medium Coffee (16 fl oz)** — 5 · 0 · 0 · 0 · 0 · 0 · 10 · 0 · 0 · 0 · 1 → **3 differ:** calories 5 → 0; sodium 10 → 0; protein 1 → 0. **Identical (8).**
- **Large Coffee (20 fl oz)** — 5 · 0 · 0 · 0 · 0 · 0 · 10 · 0 · 0 · 0 · 1 → **3 differ** (same fields as Medium). **Identical (8).**
- **No comparable PDF rows exist** for Craft Lemonade (the PDF's lemonade rows are Minute Maid® Light Lemonade and Poppin' Pink Lemonade — different products), Prickly Pear Raspberry, Iced Coffee, or Flavored Hot Coffee — **no comparisons were forced** for them. The PDF's Decaf Coffee rows are likewise not comparable (no Decaf option is offered on the current Hot Coffee page).

**Unresolved conflict (standing):** cholesterol's current "(g)" label versus the PDF's "(mg)" — preserved, never converted. (In this phase the conflict is moot numerically for Hot Coffee, whose current cholesterol values are 0, but the label is recorded as displayed.)

## 7. Publication flags and unresolved issues

1. **Cholesterol "(g)" label** on all panels — publish only with the as-displayed caveat (Phase 3E rule).
2. **Craft Lemonade serving weights (57 g / 71 g)** are flagged suspicious and held out of public weight claims (§1.1).
3. **Coffee-family ingredient lists are shared "Choice Of:" lists**, not selected-build ingredients — they include a Mocha syrup with no corresponding option on any of the three coffee pages, and (Hot Coffee) a milk-containing creamer entry beside an empty default allergen list. They must not be published as any single configuration's ingredient list.
4. **Soft Whip has no ingredient entry** on Craft Lemonade (or Sleigh Berry, Phase 4F) although it changes values and allergens when selected — ingredient lists must not be presented as complete for add-in configurations.
5. **Empty allergen lists** (Craft Lemonade plain, Hot Coffee, Prickly Pear) are as-displayed observations, not proof of absence; the cross-contact warning accompanies every dialog.
6. **Flavored Hot Coffee's two variants are panel-identical** — any publication must present them as flavour variants of one panel, not as two distinct nutrition records.
7. **Header-only observations** (not panel-verified): Iced Coffee Sweet Cream "Extra" ($4.29 | 110 Cal); Flavored Hot Coffee 16/20 oz headers; the unselected add-ins on Craft Lemonade (Cranberries, Raspberry) and Prickly Pear (Cranberries).
8. **Layout dependence of the "Your Item includes" line** (§header note) remains an unresolved interface observation across Phases 4E–4H.

## 8. Verification status

| Product / configuration | Status |
|---|---|
| Craft Lemonade — Small (plain) · Medium (plain) · Small + Soft Whip | **VERIFIED** (weights flagged, §1.1) |
| Hot Coffee — Small · Medium · Large | **VERIFIED** |
| Prickly Pear Raspberry — 16 oz · 20 oz | **VERIFIED** |
| Iced Coffee — Medium · Large (Regular Sweet Cream) | **VERIFIED** (Extra amount: header-level only) |
| Flavored Hot Coffee — Vanilla 12 oz · Caramel 12 oz | **VERIFIED** (16/20 oz: header-level only) |

## 9. Files changed in this phase

- **Created:** `docs/verification/phase-4h-five-drink-products.md` (this file).
- **Nothing else.** No changes to `lib/menu-data.ts`, application code, routes, metadata, public content, or earlier verification reports. Nothing was published or deployed. **v2 was not opened or modified.**

**Phase 4H complete: all five drink products verified at Store #111 — 12 configuration panels, with Hot Coffee and Flavored Hot Coffee kept strictly separate and Prickly Pear Raspberry recorded entirely on its own evidence. Awaiting review before any further phase.**
