# Phase 4B — Sides: Full Official Verification (4 products, 7 records)

- **Phase:** 4B — Sides full verification (documentation-only research)
- **Verification date:** November 22, 2026
- **Store:** Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412, USA (location header: "Selected Location Airline & S Padre Island")
- **Target market:** United States — official site `whataburger.com`, prices in USD as displayed ($ symbol only; no currency code shown).
- **Source path (every item):** `whataburger.com/locations/111/menu` → Sides category (`/locations/111/menu/categories/side-and-salads-6`) → item tile → item page → "Show Nutrition" → "Nutrition & Allergen Information" → Ingredients. Size variants were reached by moving the on-page size slider; no recipe URL was deep-linked or reloaded; no sign-in, cart, order, or payment; "Add to My Order" never clicked. Read-only.
- **Order (as approved):** 1. Applesauce · 2. French Fries · 3. Onion Rings · 4. Family Fry Box. **All four VERIFIED** (French Fries in 3 size records, Onion Rings in 2 — §2, §3).
- **Historical reference:** March 29, 2021 official nutrition PDF (inspected directly in Phase 3E) — §5, historical only, never current.

## Standing observations (all items)

- **Category tiles:** name only — price and calories **not displayed** on any tile; recorded as "not displayed", never inferred from item pages.
- **Cholesterol unit:** every dialog labels the row **"Cholesterol (g)"** — recorded exactly as displayed, never converted (Phase 3E label conflict, unresolved at source).
- **Total fat / total carbs** appear only in the summary header; no separate detail rows.
- **No description text** on any of the four item pages; **no "Your Item includes" line** appeared on any of the four.
- **Cross-contact warning (identical in all dialogs, verbatim):** "Whataburger does not operate allergen-free kitchens or restaurants. Our foods are prepared in restaurants and supplied from facilities that use shared equipment and processing lines, and as a result, menu items may contain or come into contact with major food allergens through cross-contact, even when not intentionally added."
- **Footer notes (all dialogs):** "2,000 Calories a day is used for general nutrition advice, but calorie needs vary." · "Additional nutrition information available upon request."
- **Shared add-on groups:** French Fries and Onion Rings carry identical DIPPING SAUCES (ADD $) groups (8 sauces, $0.50 extra except Gravy $0.80), identical EXTRAS groups (5 items), and identical POPULAR DESSERTS (ADD $) groups (4 items) — none pre-selected on either page; the Family Fry Box carries the same sauces/extras groups but **no desserts group**. Add-on values are interface displays, recorded in the phase research record; they are not part of any item's base record below.

## 1. Applesauce — VERIFIED

- **Category tile:** "Applesauce" — price not displayed · calories not displayed.
- **Item page heading:** "Applesauce" (no sub-line)
- **Item page price/calories:** **$1.99 | 40 Cal**
- **What's On It:** Applesauce (1). **Groups:** INCLUDED: — "Applesauce" checked, "$1.99, 40 Cal" (only option; no other groups exist on this page).
- **Nutrition — summary:** Total Calories 40 · Total Fat (g) 0 · Total Carbs (g) 10
- **Nutrition — detail:** Weight (g) 90 · Calories 40 · Calories from Fat 0 · Saturated Fat (g) 0 · Trans Fat (g) 0 · **Cholesterol (g) 0** · Sodium (mg) 5 · Dietary Fiber (g) 1 · Protein (g) 0 · Sugars (g) 8
- **Allergens:** **NONE listed** — the Allergens heading appears with no icons and no names (a different form from every other item in the project; recorded as displayed, not treated as an error or as proof of absence).
- **Ingredients (complete, verbatim):** "Applesauce: Apples, High Fructose Corn Syrup, Ascorbic Acid (Vitamin C)." — a single short entry; the panel is complete in form but minimal in content.
- **Brand wording:** **no Mott's or manufacturer wording appears anywhere in the page text, dialog, or ingredients.** The brand appears only in the product **image** (the pouch shows "MOTT'S"). The verified record therefore names the product exactly as the official text does — "Applesauce" — with the brand noted as image-only.
- **Cross-contact warning:** as standing observations.
- **Not the project "Apple Slices":** a different product (§5).

## 2. French Fries — VERIFIED (3 size records)

- **Category tile:** "French Fries" — price not displayed · calories not displayed.
- **Item page heading:** "French Fries" (no sub-line). **Size mechanism:** a single checked radio plus a **size slider with three positions**, each clearly identified when selected — the "What's On It" line and the option line name the size (Small / Medium / Large), and the header and nutrition dialog update per size. Each size therefore has independently identifiable values and a clear label, and is recorded separately below. **Medium is the default** (slider value 1, handle centred); the slider was returned to Medium and re-confirmed after the investigation.
- **Allergens (all three sizes):** Soy (only).
- **Ingredients (identical at all three sizes, verbatim):** "French Fry Potatoes, soybean oil, dextrose, disodium dihydrogen pyrophosphate (to maintain natural color). (Note: Deep-fried in ZTF Whataburger liquid shortening and seasoned with Whataburger fry salt. Menu items that are deep-fried may come in contact with other products that contain gluten, wheat, dairy, egg, soybean, fish, or animal products.)" · "Fry Salt: Salt flour consisting of natural crystalline." — note the ingredients text has **no headed entry** for the fries themselves (the text begins directly with "French Fry Potatoes,…"), unlike most items.
- **Cross-contact warning:** as standing observations.

### 2a. French Fries — Small
- **Price/calories:** **$2.99 | 280 Cal** · What's On It: "Small French Fries" · option line "$2.99, 280 Cal"
- **Nutrition — summary:** 280 · Total Fat (g) 14 · Total Carbs (g) 35
- **Nutrition — detail:** Weight (g) 85 · Calories 280 · Calories from Fat 130 · Saturated Fat (g) 2 · Trans Fat (g) 0 · **Cholesterol (g) 0** · Sodium (mg) 170 · Dietary Fiber (g) 3 · Protein (g) 3 · Sugars (g) 0

### 2b. French Fries — Medium (default)
- **Price/calories:** **$3.39 | 420 Cal** · What's On It: "Medium French Fries" · option line "$3.39, 420 Cal"
- **Nutrition — summary:** 420 · Total Fat (g) 21 · Total Carbs (g) 52
- **Nutrition — detail:** Weight (g) 128 · Calories 420 · Calories from Fat 190 · Saturated Fat (g) 3 · Trans Fat (g) 0 · **Cholesterol (g) 0** · Sodium (mg) 260 · Dietary Fiber (g) 4 · Protein (g) 5 · Sugars (g) 1

### 2c. French Fries — Large
- **Price/calories:** **$3.79 | 560 Cal** · What's On It: "Large French Fries" · option line "$3.79, 560 Cal"
- **Nutrition — summary:** 560 · Total Fat (g) 28 · Total Carbs (g) 70
- **Nutrition — detail:** Weight (g) 170 · Calories 560 · Calories from Fat 260 · Saturated Fat (g) 3 · Trans Fat (g) 0 · **Cholesterol (g) 0** · Sodium (mg) 350 · Dietary Fiber (g) 6 · Protein (g) 7 · Sugars (g) 1
- **Flag:** saturated fat is **3 g at both Medium and Large** (2 g at Small) — it does not scale between Medium and Large although neighbouring fields do. Recorded as displayed.

## 3. Onion Rings — VERIFIED (2 size records)

- **Category tile:** "Onion Rings" — price not displayed · calories not displayed.
- **Item page heading:** "Onion Rings" (no sub-line). **Size mechanism:** a slider with **only two positions — Medium and Large**. Medium is the default and the minimum (slider value 0, handle at the left end; attempting to move left from Medium changes nothing). **No Small size exists for Onion Rings at this store** — a structural difference from French Fries, established by direct interaction, not assumed.
- **Allergens (both sizes):** Egg, Milk, Wheat, Soy, Gluten.
- **Ingredients (identical at both sizes, verbatim):** "Onion Rings: Onions, Water, Bleached Wheat Flour, Vegetable Oil (Soybean and/or Canola), Wheat Flour, Yellow Corn Flour. Contains 2% or less of: Dextrose, Dried Egg Whites, Extractives of Onion and Garlic, Leavening (Sodium Acid Pyrophosphate, Sodium Bicarbonate), Modified Corn Starch, Nonfat Milk, Onion Powder, Salt, Soy Flour, Sugar, Wheat Gluten, Whey. Note: Deep-fried in Whataburger liquid shortening. Menu items that are deep-fried may come in contact with other products that contain gluten, wheat, dairy, egg, soybean, fish, or animal products."
- **Cross-contact warning:** as standing observations.

### 3a. Onion Rings — Medium (default)
- **Price/calories:** **$3.99 | 300 Cal** · What's On It: "Medium Onion Rings" · option line "$3.99, 300 Cal"
- **Nutrition — summary:** 300 · Total Fat (g) 17 · Total Carbs (g) 32
- **Nutrition — detail:** Weight (g) 91 · Calories 300 · Calories from Fat 150 · Saturated Fat (g) 2 · Trans Fat (g) 0 · **Cholesterol (g) 0** · Sodium (mg) 430 · Dietary Fiber (g) 4 · Protein (g) 4 · Sugars (g) 2

### 3b. Onion Rings — Large
- **Price/calories:** **$4.49 | 450 Cal** · What's On It: "Large Onion Rings" · option line "$4.49, 450 Cal"
- **Nutrition — summary:** 450 · Total Fat (g) 25 · Total Carbs (g) 49
- **Nutrition — detail:** Weight (g) 136 · Calories 450 · Calories from Fat 230 · Saturated Fat (g) 4 · Trans Fat (g) 0 · **Cholesterol (g) 0** · Sodium (mg) 650 · Dietary Fiber (g) 6 · Protein (g) 7 · Sugars (g) 3

## 4. Family Fry Box — VERIFIED (total basis; serving basis unresolved at source)

- **Category tile:** "Family Fry Box" — price not displayed · calories not displayed.
- **Item page heading:** "Family Fry Box" (no sub-line)
- **Item page price/calories:** **$14.39 | 1500 Cal** — the header shows the **TOTAL** only.
- **What's On It:** Family Fry Box. **Groups:** FAMILY FRY BOX — radio checked, option line **"$14.39, 420 Calories (Per Serving) 1500 Cal (Total)"** (the option line uses "Calories" for the per-serving figure and "Cal" for the total, as displayed) · EXTRAS: · DIPPING SAUCES (ADD $): — **no POPULAR DESSERTS group** on this page.
- **Nutrition — summary:** Total Calories 1500 · Total Fat (g) 76 · Total Carbs (g) 186
- **Nutrition — detail:** Weight (g) 454 · Calories 1500 · Calories from Fat 680 · Saturated Fat (g) 9 · Trans Fat (g) 0 · **Cholesterol (g) 5** · Sodium (mg) 920 · Dietary Fiber (g) 16 · Protein (g) 17 · Sugars (g) 2
- **Serving-basis finding (the phase's central question):** the nutrition dialog contains **no** "per serving", "servings per container", "serving size", or "servings" wording anywhere — a full-text search of the page found the **only** "serving" mention is the option line quoted above. The dialog **does not declare its basis in words**; its values (1500 Cal and the matching detail fields) correspond to the **TOTAL** figure, not the per-serving 420 Cal. **No serving count and no serving size is stated anywhere** on the page or in the dialog, and none was calculated. The record above is therefore a **total-basis record**; the per-serving figure (420 Cal) exists only as an option-line display with no accompanying panel, and the two must never be interchanged.
- **Allergens:** Soy (only).
- **Ingredients:** **identical to French Fries** (§2, including the ZTF shortening note and the Fry Salt entry).
- **Cross-contact warning:** as standing observations.
- **Flag:** cholesterol reads **(g) 5** here, while French Fries — with identical ingredients text — read 0 at every size. Preserved as displayed on both products; not reconciled.

## 5. Historical cross-reference — 2021 official PDF (supplementary, historical only)

PDF column order: Calories · Fat Cal · Fat · Sat · Trans · Chol (mg) · Sodium · Carbs · Fiber · Sugar · Protein. Historical values are never current.

| Record | PDF entry | Comparison |
|---|---|---|
| Fries — Small (280) | "Small French Fries" — 270 · 130 · 14 · 2 · 0 · 0 · 170 · 34 · 3 · 0 · 3 | **2 differ:** calories 270→280; carbs 34→35. **Identical (9):** fat cal 130; fat 14; sat 2; trans 0; cholesterol 0; sodium 170; fiber 3; sugar 0; protein 3. |
| Fries — Medium (420) | "Medium French Fries" — 400 · 190 · 21 · 3 · 0 · 0 · 260 · 51 · 4 · 1 · 4 | **3 differ:** calories 400→420; carbs 51→52; protein 4→5. **Identical (8):** fat cal 190; fat 21; sat 3; trans 0; cholesterol 0; sodium 260; fiber 4; sugar 1. |
| Fries — Large (560) | "Large French Fries" — 530 · 250 · 28 · 3.5 · 0 · 0 · 350 · 68 · 6 · 1 · 6 | **5 differ:** calories 530→560; fat cal 250→260; sat 3.5→3; carbs 68→70; protein 6→7. **Identical (6):** fat 28; trans 0; cholesterol 0; sodium 350; fiber 6; sugar 1. |
| Onion Rings — Medium (300) | "Medium Onion Rings" — 300 · 150 · 17 · 2.5 · 0 · 0 · 430 · 33 · 4 · 2 · 4 | **2 differ:** sat 2.5→2; carbs 33→32. **Identical (9):** calories 300; fat cal 150; fat 17; trans 0; cholesterol 0; sodium 430; fiber 4; sugar 2; protein 4. |
| Onion Rings — Large (450) | "Large Onion Rings" — 450 · 230 · 25 · 3.5 · 0 · 0 · 650 · 49 · 6 · 3 · 7 | **1 differs:** sat 3.5→4. **Identical (10):** calories 450; fat cal 230; fat 25; trans 0; cholesterol 0; sodium 650; carbs 49; fiber 6; sugar 3; protein 7 — the closest match in this phase. (The PDF has **no Small Onion Rings row**, consistent with the two-position slider observed today.) |
| Applesauce (40) | **No Applesauce entry.** The PDF's "Apple Slices" row (30 Cal) is a **different product** | **Not compared.** The Apple Slices row belongs to the project's (currently unlisted) Apple Slices product history, never to Applesauce. |
| Family Fry Box (1500) | **No entry** | **Not comparable.** No historical basis exists in the 2021 PDF. |

**Cholesterol pattern:** "(g)" label on all seven records; the values (0 on six records, 5 on the Family Fry Box) sit beside PDF "(mg)" values of 0 for the comparable rows. Label conflict unresolved (Phase 3E §4.1); nothing converted or corrected.

## 6. Anomalies and conflicts (summary)

1. **Applesauce's empty allergen list (§1)** — the only item in the project whose Allergens heading carries no entries at all; and its brand exists only in the product image, never in official text.
2. **Slider asymmetry (§2, §3)** — French Fries: 3 sizes, Medium centred (value 1). Onion Rings: 2 sizes, Medium at the minimum (value 0). The Phase 4A "unlabelled positions" question is resolved: positions are identified by the What's On It line, option line, header, and dialog when selected.
3. **Fries saturated fat plateau (§2)** — 3 g at both Medium and Large.
4. **Family Fry Box basis (§4)** — dual displayed bases (420 per serving / 1500 total); the dialog silently uses the total; no serving count or serving size exists anywhere in the source; cholesterol (g) 5 against Fries' 0 with identical ingredients text.
5. **Fries ingredient text has no headed entry (§2)** — it begins directly with the product text, unlike headed entries elsewhere.

## 7. Completeness table

| Product | Records | Price(s) | Calories | Panel | Ingredients | Allergens | Historical |
|---|---|---|---|---|---|---|---|
| Applesauce | 1 | $1.99 | 40 | Complete | Complete (1 entry) | **None listed at source** | No comparable row |
| French Fries | 3 (S/M/L) | $2.99 / $3.39 / $3.79 | 280 / 420 / 560 | Complete ×3 | Complete (shared) | Soy ×3 | Compared ×3 |
| Onion Rings | 2 (M/L) | $3.99 / $4.49 | 300 / 450 | Complete ×2 | Complete (shared) | 5 allergens ×2 | Compared ×2 |
| Family Fry Box | 1 (total basis) | $14.39 | 1500 total (420/serving, option line only) | Complete (total) | Complete (= Fries) | Soy | No comparable row |

## 8. Files changed in this phase

- **Created:** `docs/verification/phase-4b-sides-verification.md` (this file).
- **Nothing else.** No changes to `lib/menu-data.ts` (the Apple Slices record is untouched), application code, routes, metadata, public content, earlier verification reports, or v2. Garden Salad was not moved. Nothing was published or deployed.

**Phase 4B complete: all four official Sides products verified at Store #111 — 7 records in total (Applesauce ×1, French Fries ×3 sizes, Onion Rings ×2 sizes, Family Fry Box ×1 total-basis). Awaiting review before any further phase.**
