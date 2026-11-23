# Phase 3C Verification Report — Next Core Burger Items at Store #111

- **Phase:** 3C — Next Core Burger Verifications (Phase 3A/3B workflow, with the Phase 3B tile-vs-page rules applied)
- **Verification date:** November 22, 2026
- **Method:** Read-only session on the official Whataburger website (logged out; no sign-in, no cart, no order, no payment), proven path via `https://whataburger.com/locations/111/menu`. No competitor or third-party source was used for any figure.
- **Status of this document:** Internal evidence record. **No public republication is authorised by this phase.** No existing menu data, public page, or earlier verification report was modified.
- **Batch size note:** the phase title says "five" per the commissioning brief, but **only four items qualified** under the brief's own eligibility rules (see §1). Four were verified; no item was added merely to reach five.

## 1. Candidate selection and rationale

Already verified before this phase: Whataburger #1 (Phase 3A); Double Meat, Triple Meat, Jalapeño & Cheese, Bacon & Cheese, Patty Melt (Phase 3B). The Burgers category in `lib/menu-data.ts` contains 11 regular items, so five remained:

| Remaining item | Eligible? | Reason |
|---|---|---|
| Whataburger Jr. | ✅ Yes | Regular all-day item in project data. |
| Double Meat Whataburger Jr. | ✅ Yes | Regular all-day item in project data. |
| Avocado Bacon Burger | ✅ Yes | Regular all-day item in project data. |
| Sweet & Spicy Bacon Burger | ✅ Yes | Regular all-day item in project data ("some builds vary by location" note, but not seasonal/LTO). |
| Green Chile Double | ❌ No | Its own record in the project data states "Availability may vary by location **and season**" — it fails the brief's *not seasonal* rule. Excluded, not verified. |

Also excluded by the brief: both Bacon Blaze burgers (limited-time), all Whatameal variants and custom combinations. **Result: 4 eligible items, all verified below.**

## 2. Store confirmation

- Menu loaded at `https://whataburger.com/locations/111/menu` (no `?unitnum=83`). Page title: "Whataburger Menu - 1521 Airline Rd Corpus Christi, TX". Location header: "Selected Location Airline & S Padre Island" — **Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412**. No other restaurant was used.
- Path per item: store menu → Burgers category (`/locations/111/menu/categories/burgers-1`) → item's "View …" link → "Choose Your Meal" dialog → burger-only option → item page → "Show Nutrition" → "Ingredients". No recipe URL was deep-linked or reloaded.
- All values are for the **base (burger-only) build**. Prices are displayed by the site with the "$" symbol only; currency is USD by store context.

## 3. Individual item evidence

Shared provenance for every field unless noted: **source** = official Whataburger website (store menu + item page + "Nutrition & Allergen Information" dialog); **restaurant** = Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412; **date** = 2026-11-22; **method** = §2 path.

### 3.1 Whataburger Jr.

**Category tile (as displayed this session):** name "#7 Whataburger Junior." — **price: not displayed; calories: not displayed** (see §4 — tile price/calorie lines were not rendered in this session's layout at all).

| Field | Value | Status | Notes |
|---|---|---|---|
| Item-page heading | Whataburger Jr.® | `verified` | Tile spells it "Whataburger Junior."; the item page uses "Jr." — name-form difference recorded, §7. |
| Item-page price | **$3.99** | `verified` | Item-page line: "$3.99 \| 310 Cal". |
| Item-page calories | **310** | `verified` | Agrees with dialog. |
| Available at Store #111 | Yes | `verified` | |
| Official description | None shown | `unavailable-from-accessible-source` | Consistent with all previous items. |
| What's On It | Small Bun (4"), Small Beef Patty (4") (1), Tomato (Regular), Lettuce (Regular), Pickles (Regular), Diced Onions (Regular), Mustard (Regular) | `verified` | |
| Customization headings | BREAD · BEEF (EXTRA ITEMS ADD $) · CHEESE (ADD $) · POPULAR ADD-ONS (ADD $) · TOPPINGS · SIGNATURE SAUCES (CURRENTLY AVAILABLE) | `verified` | Headings only. |
| Tile price / calories | Not displayed in this session's layout | `unavailable-from-accessible-source` | §4. |

**Nutrition (official dialog)**

| Field | Value | Status | Notes |
|---|---|---|---|
| Calories | 310 | `verified` | |
| Serving weight | 158 g | `verified` | "Weight (g)". |
| Calories from fat | 100 | `verified` | |
| Total fat | 11 g | `verified` | Summary header only. |
| Saturated fat | 3 g | `verified` | |
| Trans fat | 0 g | `verified` | |
| Cholesterol | 20 — displayed as "Cholesterol (g) 20" | `verified` as displayed | Unit flag, §7. |
| Sodium | 580 mg | `verified` | |
| Total carbohydrates | 36 g | `verified` | Summary header only. |
| Dietary fiber | 2 g | `verified` | |
| Sugars | 6 g | `verified` | |
| Protein | 14 g | `verified` | |

**Allergens (as displayed):** Wheat · Soy · Gluten · Sesame — `verified`.

**Ingredients (verbatim, as displayed):**
- Beef Patty, Small: USDA inspected 100% ground beef.
- Small White Bun: Unbleached enriched flour (wheat flour, malted barley flour, niacin, reduced iron, thiamin mononitrate, riboflavin, folic acid), water, high fructose corn syrup, yeast, soybean oil, contains 2% or less of each of the following: wheat gluten, salt, dough conditioners (contains one or more of the following: sodium stearoyl lactylate, calcium stearoyl lactylate, monoglycerides, mono- and diglycerides, distilled monoglycerides, calcium peroxide, calcium iodate, datem, ethoxylated mono- and diglycerides, enzymes, ascorbic acid), monocalcium phosphate, sesame flour, soy lecithin, calcium propionate (to retard spoilage) — Contains: wheat, soy, sesame — Contains a bioengineered food ingredient
- Bun Oil for Small White Bun: Liquid and hydrogenated soybean oil, soy lecithin, natural & artificial flavor, beta-carotene (color), TBHQ and citric acid added to protect flavor, dimethylpolysiloxane, an anti-foaming agent added.
- Mustard: Water, vinegar, mustard seed, salt, turmeric, garlic, oleoresin paprika (color).
- Iceberg Lettuce: U.S. No. 1 crisphead (Iceberg) lettuce.
- Tomato: U.S. No. 1 tomatoes coated with vegetable-, petroleum-, beeswax-, and/or shellack-based wax or resin.
- Pickles: Sliced cucumbers, water, vinegar, salt, alum, calcium chloride, natural flavoring, sodium benzoate and potassium sorbate (preservatives), oleoresin turmeric & yellow #5 (colors), polysorbate 80 (emulsifier).
- Diced Onions: Diced, U.S. jumbo yellow onions.
- Special Seasoning: Salt (yellow prussiate of soda added) and pepper.

### 3.2 Double Meat Whataburger Jr.

**Category tile:** name "#8 Double Meat Whataburger Junior." — **price: not displayed; calories: not displayed** (§4).

| Field | Value | Status | Notes |
|---|---|---|---|
| Item-page heading | Double Meat Whataburger Jr.® | `verified` | Tile uses "Junior." spelling; page uses "Jr." |
| Item-page price | **$4.99** | `verified` | Line: "$4.99 \| 420 Cal". |
| Item-page calories | **420** | `verified` | |
| Available at Store #111 | Yes | `verified` | |
| Official description | None shown | `unavailable-from-accessible-source` | |
| What's On It | Small Bun (4"), Small Beef Patty (4") (2), Tomato (Regular), Lettuce (Regular), Pickles (Regular), Diced Onions (Regular), Mustard (Regular) | `verified` | |
| Customization headings | BREAD · BEEF (EXTRA ITEMS ADD $) · CHEESE (ADD $) · POPULAR ADD-ONS (ADD $) · TOPPINGS · SIGNATURE SAUCES (CURRENTLY AVAILABLE) | `verified` | Headings only. |
| Tile price / calories | Not displayed in this session's layout | `unavailable-from-accessible-source` | §4. |

**Nutrition (official dialog)**

| Field | Value | Status | Notes |
|---|---|---|---|
| Calories | 420 | `verified` | |
| Serving weight | 198 g | `verified` | |
| Calories from fat | 180 | `verified` | |
| Total fat | 20 g | `verified` | Summary header only. |
| Saturated fat | 6 g | `verified` | |
| Trans fat | 1 g | `verified` | |
| Cholesterol | 40 — displayed as "Cholesterol (g) 40" | `verified` as displayed | Unit flag, §7. |
| Sodium | 700 mg | `verified` | |
| Total carbohydrates | 36 g | `verified` | Summary header only. |
| Dietary fiber | 2 g | `verified` | |
| Sugars | 6 g | `verified` | |
| Protein | 23 g | `verified` | |

**Allergens (as displayed):** Wheat · Soy · Gluten · Sesame — `verified`.

**Ingredients (verbatim, as displayed):** identical component set to §3.1 (Beef Patty, Small · Small White Bun · Bun Oil for Small White Bun · Mustard · Iceberg Lettuce · Tomato · Pickles · Diced Onions · Special Seasoning), with the same texts as recorded in §3.1. Recorded in full during the session; reproduced there to avoid divergence between two copies of the same evidence.

### 3.3 Avocado Bacon Burger

**Category tile:** name "#6 Avocado Bacon Burger" — **price: not displayed; calories: not displayed** (§4).

| Field | Value | Status | Notes |
|---|---|---|---|
| Item-page heading | Avocado Bacon Burger | `verified` | |
| Item-page price | **$8.49** | `verified` | Line: "$8.49 \| 815 Cal". |
| Item-page calories | **815** | `verified` | |
| Available at Store #111 | Yes | `verified` | |
| Official description | None shown | `unavailable-from-accessible-source` | |
| What's On It | Texas Toast, Large Beef Patty (5") (1), American Cheese (1 Slice), Bacon Slices (3), Avocado (1), Tomato (Regular), Diced Onions (Regular), Creamy Pepper (Regular) | `verified` | Note: no lettuce on this build, as displayed. |
| Customization headings | BREAD · BEEF (EXTRA ITEMS ADD $) · INCLUDED CHEESE (CHOOSE ONE) · POPULAR ADD-ONS (EXTRA ITEMS ADD $) · TOPPINGS · SIGNATURE SAUCES (CURRENTLY AVAILABLE) | `verified` | Headings only. |
| Tile price / calories | Not displayed in this session's layout | `unavailable-from-accessible-source` | §4. |

**Nutrition (official dialog)**

| Field | Value | Status | Notes |
|---|---|---|---|
| Calories | 815 | `verified` | |
| Serving weight | 327 g | `verified` | |
| Calories from fat | 440 | `verified` | |
| Total fat | 49 g | `verified` | Summary header only. |
| Saturated fat | 16 g | `verified` | |
| Trans fat | 1 g | `verified` | |
| Cholesterol | 85 — displayed as "Cholesterol (g) 85" | `verified` as displayed | Unit flag, §7. |
| Sodium | 1510 mg | `verified` | |
| Total carbohydrates | 51 g | `verified` | Summary header only. |
| Dietary fiber | 4 g | `verified` | |
| Sugars | 7 g | `verified` | |
| Protein | 37 g | `verified` | |

**Allergens (as displayed):** Wheat · Soy · Gluten · **Milk · Egg** (no Sesame listed) — `verified`.

**Ingredients (verbatim, as displayed):**
- Beef Patty: USDA inspected 100% ground beef.
- Texas Toast: Unbleached enriched flour (wheat flour, malted barley flour, niacin, reduced iron, thiamin mononitrate, riboflavin, folic acid), water, high fructose corn syrup, contains 2% or less of each of the following: yeast, salt, soybean oil, wheat gluten, dough conditioners (contains one or more of the following: sodium stearoyl lactylate, calcium stearoyl lactylate, monoglycerides and/or diglycerides, calcium peroxide, calcium iodate, datem, ethoxylated, mono- and diglycerides, enzymes), soy flour, yeast food (ammonium sulfate), monocalcium phosphate, calcium sulfate, soy lecithin, calcium propionate (to retard spoilage). Can also contain: citric acid, potassium iodate, cornstarch, and calcium phosphate. Note: Toasted using bun oil. Manufactured in a facility that uses wheat, milk, eggs, soy and tree nuts.
- Bun Oil: Liquid and hydrogenated soybean oil, soy lecithin, natural & artificial flavor, beta-carotene (color), TBHQ and citric acid added to protect flavor, dimethylpolysiloxane, an anti-foaming agent added.
- American Cheese: Cultured Milk and Skim Milk, Water, Cream, Sodium Citrate, Salt, Sodium Phosphate, Sorbic Acid (Preservative), Citric Acid, Artificial Color, **Acetic Acid,,** Enzymes, Lecithin. *(Double comma reproduced exactly as displayed — §7.)*
- Bacon: Bacon cured with Water, Salt, Sugar, Natural Smoke Flavor, Sodium Phosphates, Sodium Erythorbate, Sodium Nitrite.
- Creamy Pepper Sauce: Soybean oil, water, distilled vinegar, high fructose corn syrup, egg yolk, buttermilk powder, salt, spices, modified food starch, dehydrated onion, dehydrated garlic, chipotle peppers, monosodium glutamate, phosphoric acid, xanthan gum, lemon juice concentrate, natural flavors, sodium benzoate and potassium sorbate as preservatives, calcium disodium EDTA to protect flavor. Contains: Soy, Egg, Milk, Monosodium Glutamate.
- Tomato: U.S. No. 1 tomatoes coated with vegetable-, petroleum-, beeswax-, and/or shellack-based wax or resin.
- Diced Onions: Diced, U.S. jumbo yellow onions.
- Avocado: Avocado, Citric Acid, Ascorbic Acid (to maintain color).

### 3.4 Sweet & Spicy Bacon Burger

**Category tile:** name "Sweet & Spicy Bacon Burger" (no number badge) — **price: not displayed; calories: not displayed** (§4).

| Field | Value | Status | Notes |
|---|---|---|---|
| Item-page heading | Sweet & Spicy Bacon Burger | `verified` | |
| Item-page price | **$8.99** | `verified` | Line: "$8.99 \| 1095 Cal". |
| Item-page calories | **1095** | `verified` | |
| Available at Store #111 | Yes | `verified` | |
| Official description | None shown | `unavailable-from-accessible-source` | |
| What's On It | Large Bun (5"), Large Beef Patty (5") **(2)**, American Cheese and Monterey Jack Cheese (1), Bacon Slices (3), Grilled Onions (Regular), Sweet & Spicy (Regular), Mustard (Regular) | `verified` | **Default base build contains TWO patties** — same pattern as the Patty Melt in Phase 3B. |
| Customization headings | BREAD · BEEF (EXTRA ITEMS ADD $) · CHEESE INCLUDED · POPULAR ADD-ONS (EXTRA ITEMS ADD $) · TOPPINGS · SIGNATURE SAUCES (CURRENTLY AVAILABLE) | `verified` | Headings only. |
| Tile price / calories | Not displayed in this session's layout | `unavailable-from-accessible-source` | §4. |

**Nutrition (official dialog)**

| Field | Value | Status | Notes |
|---|---|---|---|
| Calories | 1095 | `verified` | |
| Serving weight | 392 g | `verified` | |
| Calories from fat | 560 | `verified` | |
| Total fat | 62 g | `verified` | Summary header only. |
| Saturated fat | 23 g | `verified` | |
| Trans fat | 2 g | `verified` | |
| Cholesterol | 140 — displayed as "Cholesterol (g) 140" | `verified` as displayed | Unit flag, §7. Highest value seen across all batches. |
| Sodium | **2310 mg** | `verified` | Highest sodium of any item verified so far (3A–3C). |
| Total carbohydrates | 69 g | `verified` | Summary header only. |
| Dietary fiber | 3 g | `verified` | |
| Sugars | 18 g | `verified` | |
| Protein | 60 g | `verified` | |

**Allergens (as displayed, in the site's order):** Soy · Wheat · Gluten · Sesame · **Milk** — `verified`.

**Ingredients (verbatim, as displayed):**
- Bun: Unbleached enriched flour (wheat flour, malted barley flour, niacin, reduced iron, thiamin mononitrate, riboflavin, folic acid), water, high fructose corn syrup, yeast, soybean oil, contains 2% or less of each of the following: wheat gluten, salt, dough conditioners (contains one or more of the following: sodium stearoyl lactylate, calcium stearoyl lactylate, monoglycerides, mono- and diglycerides, distilled monoglycerides, calcium peroxide, calcium iodate, datem, ethoxylated mono- and diglycerides, enzymes, ascorbic acid), monocalcium phosphate, sesame flour, soy lecithin, calcium propionate (to retard spoilage) — Contains: wheat, soy, sesame — Contains a bioengineered food ingredient
- Bun Oil: Soybean oil, soy lecithin, natural and artificial flavor, TBHQ added to protect flavor, beta carotene (color), dimethylpolysiloxane, an antifoaming agent added. *(Wording differs from the Bun Oil text on the other items — §7.)*
- Sweet and Spicy Pepper Sauce: Sugar, water, cider vinegar, corn syrup, green jalapeno pepper, apple juice concentrate, tomato paste, contains less than 2% of: food starch modified, salt, red bell pepper*, acetic acid, spice, sodium benzoate and potassium sorbate (as preservatives), konjac gum, xanthan gum. *Dehydrated.
- Bacon: Bacon cured with Water, Salt, Sugar, Natural Smoke Flavor, Sodium Phosphates, Sodium Erythorbate, Sodium Nitrite.
- Onion: Diced yellow onions.
- Beef: 100% USDA-inspected pure beef. Special Seasoning: Salt (yellow prussiate of soda added) and pepper.
- Small American Cheese: Cultured milk and skim milk, water, cream, sodium citrate, salt, sodium phosphate, sorbic acid (preservative), citric acid, artificial color, acetic acid, enzymes, soy lecithin.
- Monterey Jack Cheese: Cultured milk and skim milk, water, cream, sodium citrate, salt, sodium phosphate, sorbic acid (preservative), lactic acid, enzymes, artificial color, soy lecithin.
- Mustard: Water, vinegar, mustard seed, salt, turmeric, **spices, garlic powder, and natural flavors**. *(This Mustard text differs from the Mustard text on the other items — §7.)*

## 4. Category tile versus item-page comparison

| Item | Tile name | Tile price | Tile calories | Item-page price | Item-page calories | Discrepancy |
|---|---|---|---|---|---|---|
| Whataburger Jr. | #7 Whataburger Junior. | not displayed | not displayed | $3.99 | 310 | Name form differs ("Junior." vs "Jr.®"). Price/calorie comparison **not possible this session**. |
| Double Meat Whataburger Jr. | #8 Double Meat Whataburger Junior. | not displayed | not displayed | $4.99 | 420 | Same as above. |
| Avocado Bacon Burger | #6 Avocado Bacon Burger | not displayed | not displayed | $8.49 | 815 | Name agrees; comparison not possible. |
| Sweet & Spicy Bacon Burger | Sweet & Spicy Bacon Burger | not displayed | not displayed | $8.99 | 1095 | Name agrees; comparison not possible. |

**Why no tile values exist this batch (recorded, not guessed):** in this session the browser viewport was wide (1919 px) and the category tiles rendered **name and number badge only** — confirmed three ways (tile screenshots, category page text, tile link text). In the Phase 3A/3B sessions the narrower layout (905 px) exposed "$x.xx | NNN Cal" lines in the category text. **Tile price/calorie display is therefore layout-dependent.** Consequences:
- The Phase 3B discrepancy findings stand as recorded for that session's layout — the tile values there were genuinely displayed and genuinely disagreed with the item pages.
- For this batch, tile price/calories are honestly recorded as `unavailable-from-accessible-source` **for this session's layout**; nothing was back-filled from the item pages.
- The permanent rules from Phase 3C Task 4 remain in force and are strengthened: a tile alone never counts as verification, and a tile read is only meaningful when the tile actually displays the values in the layout used.

## 5. Field-level verification summary

For **each** of the four items, `verified` (2026-11-22, Store #111, official site): existence/availability · item heading · item-page price · item-page calories · serving weight · calories from fat · total fat · saturated fat · trans fat · cholesterol (as displayed) · sodium · total carbohydrates · dietary fiber · sugars · protein · allergens · ingredients · cross-contact warning · customization headings · "What's On It".

Still open per item: official description (`unavailable-from-accessible-source` — none exists on the official pages) · tile price/calories this session (`unavailable-from-accessible-source`, §4) · Whatameal variants and option-level add-on prices (`awaiting-verification`, out of scope) · future availability/end dates (`awaiting-verification`, none published by the source).

**Cross-contact warning (identical in all four dialogs, verbatim):**
> "Whataburger does not operate allergen-free kitchens or restaurants. Our foods are prepared in restaurants and supplied from facilities that use shared equipment and processing lines, and as a result, menu items may contain or come into contact with major food allergens through cross-contact, even when not intentionally added."

Each dialog also showed: "2,000 Calories a day is used for general nutrition advice, but calorie needs vary." and "Additional nutrition information available upon request."

## 6. Historical comparisons

- None of the four items has any historical figure in the project records (all were `awaiting-verification` with null values), so there is nothing to compare against and nothing was overwritten. These are first verifications.
- Cross-batch consistency note (not a historical comparison): the shared components' ingredient texts (bun, beef, mustard, produce) matched the Phase 3A/3B records **except** where flagged in §7 — the official source is not perfectly self-consistent across items.

## 7. Suspicious units and source inconsistencies

1. **Cholesterol "(g)" (all four items; now 10 of 10 items across 3A–3C):** values 20–140 under a "(g)" label. Preserved raw everywhere; never converted or corrected.
2. **Name-form inconsistency:** category tiles spell "Whataburger Junior." / "Double Meat Whataburger Junior." while the item pages use "Whataburger Jr.®" / "Double Meat Whataburger Jr.®".
3. **Default-build patty counts:** Sweet & Spicy Bacon Burger's base build defaults to **2 patties** (as did the Patty Melt's in 3B) — the item-page price/nutrition describe that default build. Anyone assuming a single-patty default would misread both items.
4. **Ingredient-text variants for identical components:** this batch's Sweet & Spicy record shows a differently worded **Bun Oil** (no "liquid and hydrogenated", different additive order) and a differently worded **Mustard** (adds "spices, garlic powder, and natural flavors") versus the same components on the other nine items. Recorded as displayed per item; the official source itself is inconsistent here.
5. **Typo preserved:** "Acetic Acid,," (double comma) in the Avocado Bacon Burger's American Cheese ingredient text, exactly as displayed.
6. **Layout-dependent tiles:** §4 — tile price/calorie display depends on viewport layout, which affects the comparability of tile evidence across sessions.
7. Total fat / total carbohydrates remain summary-header-only fields (all items, all batches).

## 8. Workflow limitations

- Spinner hangs persist (Double Meat Jr.'s first click-through hung >105 seconds; category re-entry fixed it, as before).
- The Avocado Bacon meal-dialog option's accessible name omits the word "Only" (it is a separate heading inside the option) — a minor automation quirk, worked around by clicking the observed option.
- Tile evidence is layout-dependent (§4): future batches should fix one viewport width for all sessions so tile reads are comparable, and should state the width in the report.
- The store menu loaded cleanly this session (no repeat of the Phase 3B transient 500 error).
- Session duration: ~5 minutes for four items (17:07–17:12 PKT), including the >105-second hang.

## 9. Recommendation for the next verification batch

**Burgers are now 10 of 11 regular items verified** (all except the excluded, seasonally-flagged Green Chile Double). Recommended next steps, in order, each requiring its own approval:
1. **Close the burger category:** a small decision is needed on Green Chile Double — verify it with its seasonal caveat recorded, or formally defer it. It is the only regular burger left.
2. **Move to the next category** with the same method — Chicken (10 items in project data) or Breakfast (10 items) are the natural next batches of ~5.
3. **Fix the session viewport width** (recommend the narrow layout used in 3A/3B) so tile values are displayed and comparable in every future batch.
4. Still outstanding from earlier phases: the **five stale LTO re-verifications** (Bacon Blaze ×3, Sleigh Berry Whatafresher, White Chocolate Raspberry Shake) — a separate approved phase, time-sensitive under the 30-day LTO freshness rule.

**Batch outcome: 4 of 4 eligible items verified at field level. Awaiting approval before proceeding.**
