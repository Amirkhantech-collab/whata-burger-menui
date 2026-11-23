# Phase 3B Verification Report — Five Core Burger Items at Store #111

- **Phase:** 3B — Official Verification: Five Core Burger Items (scaling the Phase 3A pilot method)
- **Verification date:** November 22, 2026
- **Method:** Read-only session on the official Whataburger website (logged out; no sign-in, no cart, no order, no payment), using the proven Phase 3A path. No competitor or third-party source was used for any figure.
- **Status of this document:** Internal evidence record. **No public republication is authorised by this phase.** No existing menu data or public page was modified. The Phase 3A pilot report is unchanged.

## 1. Selected items and selection rationale

Candidates were taken from the Burgers category of `lib/menu-data.ts` (11 regular items + 2 limited-time items). Excluded: Whataburger #1 (already verified in Phase 3A), both Bacon Blaze items (limited-time — excluded from this batch by instruction), and Green Chile Double (its own data note says availability "may vary by location and season" — seasonal risk, not a clean core item). The five selected are the canonical all-day core builds, two of them homepage-featured items:

1. **Double Meat Whataburger** — core line extension of the #1; featured item in the project data.
2. **Triple Meat Whataburger** — core line extension; largest standard build.
3. **Jalapeño & Cheese Whataburger** — long-standing core variant.
4. **Bacon & Cheese Whataburger** — long-standing core variant.
5. **Whataburger Patty Melt** — distinct core build (Texas toast); featured item in the project data.

All five were in fact found listed at Store #111 on 2026-11-22 (see §3), so no substitutions were needed. (Whataburger Jr., Double Meat Whataburger Jr., Avocado Bacon Burger and Sweet & Spicy Bacon Burger also qualify as core items but were not in this batch of five.)

## 2. Store confirmation

- Menu loaded at `https://whataburger.com/locations/111/menu` (the proven path, without `?unitnum=83`). Page title: "Whataburger Menu - 1521 Airline Rd Corpus Christi, TX". Location header: "Selected Location Airline & S Padre Island" — **Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412**, the approved reference store. No other restaurant was used.
- Path used for every item: store menu → Burgers category (`/locations/111/menu/categories/burgers-1`) → item's "View …" link → "Choose Your Meal" dialog → burger-only option → item page → "What Comes With It" → "Show Nutrition" → "Ingredients". No recipe URL was deep-linked or reloaded.
- All values below are for the **base (burger-only) build** of each item. All prices are displayed by the site with the "$" symbol only (no currency code); currency is USD by store context.

## 3. Individual item verification records

Shared provenance for every field in this section, unless noted otherwise: **source** = official Whataburger website (store menu + item page + "Nutrition & Allergen Information" dialog); **restaurant** = Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412; **date checked** = 2026-11-22; **method** = §2 path. Statuses use the Phase 3A set (`verified` / `awaiting-verification` / `unavailable-from-accessible-source` / `stale`).

### 3.1 Double Meat Whataburger

**Identity & availability**

| Field | Value | Status | Notes |
|---|---|---|---|
| Category label | "Double Meat Whataburger®" (listed as "#2 Double Meat Whataburger®") | `verified` | Numbered-meal position #2 shown in the category. |
| Item-page heading | Double Meat Whataburger® | `verified` | |
| Available at Store #111 | Yes, listed and opened 2026-11-22 | `verified` | |
| Official description | None shown on the item page | `unavailable-from-accessible-source` | Same as pilot: official item pages show no description paragraph. |
| What's On It | Large Bun (5"), Large Beef Patty (5") (2), Tomato (Regular), Lettuce (Regular), Pickles (Regular), Diced Onions (Regular), Mustard (Regular) | `verified` | |
| Customization headings | BREAD · BEEF (EXTRA ITEMS ADD $) · CHEESE (ADD $) · POPULAR ADD-ONS (ADD $) · TOPPINGS · SIGNATURE SAUCES (CURRENTLY AVAILABLE) | `verified` | Headings only. |

**Price**

| Display location | Value | Status |
|---|---|---|
| Burgers category tile | $7.49 \| 830 Cal | `verified` as displayed — **conflicts with item page, see §5** |
| Item page | **$7.19** | `verified` — the item-page value, shown alongside "Show Nutrition"; treated as the item's price record |

**Nutrition (official dialog)**

| Field | Value | Status | Notes |
|---|---|---|---|
| Calories | 835 | `verified` | Summary header + detail agree (835). |
| Serving weight | 400 g | `verified` | Labelled "Weight (g)". |
| Calories from fat | 400 | `verified` | |
| Total fat | 44 g | `verified` | Summary header only; no detail row (all items). |
| Saturated fat | 14 g | `verified` | |
| Trans fat | 2 g | `verified` | |
| Cholesterol | 85 — displayed as "Cholesterol (g) 85" | `verified` as displayed | Unit-label flag, see §6. |
| Sodium | 1470 mg | `verified` | |
| Total carbohydrates | 62 g | `verified` | Summary header only. |
| Dietary fiber | 4 g | `verified` | |
| Sugars | 12 g | `verified` | |
| Protein | 47 g | `verified` | |

**Allergens (as displayed):** Wheat · Soy · Gluten · Sesame — `verified`. Cross-contact warning shown (identical text in all five dialogs; quoted once in §7).

**Ingredients (verbatim, as displayed):**
- Large White Bun: Unbleached enriched flour (wheat flour, malted barley flour, niacin, reduced iron, thiamin mononitrate, riboflavin, folic acid), water, high fructose corn syrup, yeast, soybean oil, contains 2% or less of each of the following: wheat gluten, salt, dough conditioners (contains one or more of the following: sodium stearoyl lactylate, calcium stearoyl lactylate, monoglycerides, mono- and diglycerides, distilled monoglycerides, calcium peroxide, calcium iodate, datem, ethoxylated mono- and diglycerides, enzymes, ascorbic acid), monocalcium phosphate, sesame flour, soy lecithin, calcium propionate (to retard spoilage) — Contains: wheat, soy, sesame — Contains a bioengineered food ingredient
- Beef Patty: USDA inspected 100% ground beef.
- Bun Oil: Liquid and hydrogenated soybean oil, soy lecithin, natural & artificial flavor, beta-carotene (color), TBHQ and citric acid added to protect flavor, dimethylpolysiloxane, an anti-foaming agent added.
- Mustard: Water, vinegar, mustard seed, salt, turmeric, garlic, oleoresin paprika (color).
- Iceberg Lettuce: U.S. No. 1 crisphead (Iceberg) lettuce.
- Tomato: U.S. No. 1 tomatoes coated with vegetable-, petroleum-, beeswax-, and/or shellack-based wax or resin.
- Pickles: Sliced cucumbers, water, vinegar, salt, alum, calcium chloride, natural flavoring, sodium benzoate and potassium sorbate (preservatives), oleoresin turmeric & yellow #5 (colors), polysorbate 80 (emulsifier).
- Diced Onions: Diced, U.S. jumbo yellow onions.
- Special Seasoning: Salt (yellow prussiate of soda added) and pepper.

### 3.2 Triple Meat Whataburger

**Identity & availability**

| Field | Value | Status | Notes |
|---|---|---|---|
| Category label | "Triple Meat Whataburger®" (listed as "#3 Triple Meat Whataburger®") | `verified` | |
| Item-page heading | Triple Meat Whataburger® | `verified` | |
| Available at Store #111 | Yes, listed and opened 2026-11-22 | `verified` | |
| Official description | None shown | `unavailable-from-accessible-source` | |
| What's On It | Large Bun (5"), Large Beef Patty (5") (3), Tomato (Regular), Lettuce (Regular), Pickles (Regular), Diced Onions (Regular), Mustard (Regular) | `verified` | |
| Customization headings | BREAD · BEEF (EXTRA ITEMS ADD $) · CHEESE (ADD $) · POPULAR ADD-ONS (ADD $) · TOPPINGS · SIGNATURE SAUCES (CURRENTLY AVAILABLE) | `verified` | Headings only. |

**Price**

| Display location | Value | Status |
|---|---|---|
| Burgers category tile | $8.89 \| 1090 Cal | `verified` as displayed — **conflicts with item page, see §5** |
| Item page | **$9.19** | `verified` — item-page record |

**Nutrition (official dialog)**

| Field | Value | Status | Notes |
|---|---|---|---|
| Calories | 1075 | `verified` | |
| Serving weight | 484 g | `verified` | |
| Calories from fat | 570 | `verified` | |
| Total fat | 63 g | `verified` | Summary header only. |
| Saturated fat | 20 g | `verified` | |
| Trans fat | 3 g | `verified` | |
| Cholesterol | 130 — displayed as "Cholesterol (g) 130" | `verified` as displayed | Unit-label flag, §6. |
| Sodium | 1720 mg | `verified` | |
| Total carbohydrates | 62 g | `verified` | Summary header only. |
| Dietary fiber | 4 g | `verified` | |
| Sugars | 12 g | `verified` | |
| Protein | 65 g | `verified` | |

**Allergens (as displayed):** Wheat · Soy · Gluten · Sesame — `verified`.

**Ingredients (verbatim, as displayed):**
- Beef Patty, Large: USDA inspected 100% ground beef.
- Large White Bun: (same bun ingredient statement as §3.1)
- Mustard: Water, vinegar, mustard seed, salt, turmeric, garlic, oleoresin paprika (color).
- Iceberg Lettuce: U.S. No. 1 crisphead (Iceberg) lettuce.
- Tomato: U.S. No. 1 tomatoes coated with vegetable-, petroleum-, beeswax-, and/or shellack-based wax or resin.
- Pickles: Sliced cucumbers, water, vinegar, salt, alum, calcium chloride, natural flavoring, sodium benzoate and potassium sorbate (preservatives), oleoresin turmeric & yellow #5 (colors), polysorbate 80 (emulsifier).
- Diced Onions: Diced, U.S. jumbo yellow onions.
- Special Seasoning: Salt (yellow prussiate of soda added) and pepper.
- **Note:** as displayed, this item's ingredient list contains **no "Bun Oil" entry**, unlike the other burgers. Recorded as shown; not interpreted.

### 3.3 Jalapeño & Cheese Whataburger

**Identity & availability**

| Field | Value | Status | Notes |
|---|---|---|---|
| Category label | "Jalapeño & Cheese Whataburger®" (listed as "#4 Jalapeño & Cheese Whataburger®") | `verified` | |
| Item-page heading | Jalapeño & Cheese Whataburger® | `verified` | |
| Available at Store #111 | Yes, listed and opened 2026-11-22 | `verified` | |
| Official description | None shown | `unavailable-from-accessible-source` | |
| What's On It | Large Bun (5"), Large Beef Patty (5") (1), American Cheese (1 Slice), Jalapenos (1), Tomato (Regular), Lettuce (Regular), Pickles (Regular), Diced Onions (Regular), Mustard (Regular) | `verified` | |
| Customization headings | BREAD · BEEF (EXTRA ITEMS ADD $) · INCLUDED CHEESE (CHOOSE ONE) · JALAPENOS (CHOOSE ONE) · POPULAR ADD-ONS (ADD $) · TOPPINGS · SIGNATURE SAUCES (CURRENTLY AVAILABLE) | `verified` | Headings only. |

**Price**

| Display location | Value | Status |
|---|---|---|
| Burgers category tile | $6.49 \| 680 Cal | `verified` as displayed — **price conflicts with item page, see §5** (calories agree) |
| Item page | **$6.79** | `verified` — item-page record |

**Nutrition (official dialog)**

| Field | Value | Status | Notes |
|---|---|---|---|
| Calories | 680 | `verified` | |
| Serving weight | 352 g | `verified` | |
| Calories from fat | 290 | `verified` | |
| Total fat | 32 g | `verified` | Summary header only. |
| Saturated fat | 12 g | `verified` | |
| Trans fat | 1 g | `verified` | |
| Cholesterol | 65 — displayed as "Cholesterol (g) 65" | `verified` as displayed | Unit-label flag, §6. |
| Sodium | 1800 mg | `verified` | Highest sodium of this batch. |
| Total carbohydrates | 63 g | `verified` | Summary header only. |
| Dietary fiber | 4 g | `verified` | |
| Sugars | 12 g | `verified` | |
| Protein | 34 g | `verified` | |

**Allergens (as displayed):** Wheat · Soy · Gluten · Sesame · **Milk** — `verified`.

**Ingredients (verbatim, as displayed):**
- Large White Bun: (same bun ingredient statement as §3.1)
- Beef Patty: USDA inspected 100% ground beef.
- Bun Oil: Liquid and hydrogenated soybean oil, soy lecithin, natural & artificial flavor, beta-carotene (color), TBHQ and citric acid added to protect flavor, dimethylpolysiloxane, an anti-foaming agent added.
- Sliced American Cheese: Cultured milk and skim milk, cream, sodium citrate, salt, sodium phosphate, sorbic acid (preservative), lactic acid, enzymes, artificial color, soy lecithin.
- Jalapenos: Whole and sliced Jalapeno Peppers, water, vinegar, salt, calcium chloride, sodium benzoate and potassium sorbate (preservatives), calcium disodium EDTA (to preserve color).
- Mustard: Water, vinegar, mustard seed, salt, turmeric, garlic, oleoresin paprika (color).
- Iceberg Lettuce: U.S. No. 1 crisphead (Iceberg) lettuce.
- Tomato: U.S. No. 1 tomatoes coated with vegetable-, petroleum-, beeswax-, and/or shellack-based wax or resin.
- Pickles: Sliced cucumbers, water, vinegar, salt, alum, calcium chloride, natural flavoring, sodium benzoate and potassium sorbate (preservatives), oleoresin turmeric & yellow #5 (colors), polysorbate 80 (emulsifier).
- Diced Onions: Diced, U.S. jumbo yellow onions.
- Special Seasoning: Salt (yellow prussiate of soda added) and pepper.

### 3.4 Bacon & Cheese Whataburger

**Identity & availability**

| Field | Value | Status | Notes |
|---|---|---|---|
| Category label | "Bacon & Cheese Whataburger®" (listed as "#5 Bacon & Cheese Whataburger®") | `verified` | |
| Item-page heading | Bacon & Cheese Whataburger® | `verified` | |
| Available at Store #111 | Yes, listed and opened 2026-11-22 (after extended spinner waits, §8) | `verified` | |
| Official description | None shown | `unavailable-from-accessible-source` | |
| What's On It | Large Bun (5"), Large Beef Patty (5") (1), American Cheese (1 Slice), Bacon Slices (3), Tomato (Regular), Lettuce (Regular), Pickles (Regular), Diced Onions (Regular), Mustard (Regular) | `verified` | |
| Customization headings | BREAD · BEEF (EXTRA ITEMS ADD $) · INCLUDED CHEESE (CHOOSE ONE) · POPULAR ADD-ONS (EXTRA ITEMS ADD $) · TOPPINGS · SIGNATURE SAUCES (CURRENTLY AVAILABLE) | `verified` | Headings only. |

**Price**

| Display location | Value | Status |
|---|---|---|
| Burgers category tile | $7.49 \| 750 Cal | `verified` as displayed — **price conflicts with item page, see §5** (calories agree) |
| Item page | **$7.69** | `verified` — item-page record |

**Nutrition (official dialog)**

| Field | Value | Status | Notes |
|---|---|---|---|
| Calories | 750 | `verified` | |
| Serving weight | 354 g | `verified` | |
| Calories from fat | 330 | `verified` | |
| Total fat | 37 g | `verified` | Summary header only. |
| Saturated fat | 14 g | `verified` | |
| Trans fat | 1 g | `verified` | |
| Cholesterol | 80 — displayed as "Cholesterol (g) 80" | `verified` as displayed | Unit-label flag, §6. |
| Sodium | 1910 mg | `verified` | |
| Total carbohydrates | 62 g | `verified` | Summary header only. |
| Dietary fiber | 4 g | `verified` | |
| Sugars | 12 g | `verified` | |
| Protein | 39 g | `verified` | |

**Allergens (as displayed):** Wheat · Soy · Gluten · Sesame · **Milk** — `verified`.

**Ingredients (verbatim, as displayed):**
- Large White Bun: (same bun ingredient statement as §3.1)
- Beef Patty: USDA inspected 100% ground beef.
- Bun Oil: Liquid and hydrogenated soybean oil, soy lecithin, natural & artificial flavor, beta-carotene (color), TBHQ and citric acid added to protect flavor, dimethylpolysiloxane, an anti-foaming agent added.
- Sliced American Cheese: Cultured milk and skim milk, cream, sodium citrate, salt, sodium phosphate, sorbic acid (preservative), lactic acid, enzymes, artificial color, soy lecithin.
- Bacon: Bacon cured with Water, Salt, Sugar, Natural Smoke Flavor, Sodium Phosphates, Sodium Erythorbate, Sodium Nitrite.
- Mustard: Water, vinegar, mustard seed, salt, turmeric, garlic, oleoresin paprika (color).
- Iceberg Lettuce: U.S. No. 1 crisphead (Iceberg) lettuce.
- Tomato: U.S. No. 1 tomatoes coated with vegetable-, petroleum-, beeswax-, and/or shellack-based wax or resin.
- Pickles: Sliced cucumbers, water, vinegar, salt, alum, calcium chloride, natural flavoring, sodium benzoate and potassium sorbate (preservatives), oleoresin turmeric & yellow #5 (colors), polysorbate 80 (emulsifier).
- Diced Onions: Diced, U.S. jumbo yellow onions.
- Special Seasoning: Salt (yellow prussiate of soda added) and pepper.

### 3.5 Whataburger Patty Melt

**Identity & availability**

| Field | Value | Status | Notes |
|---|---|---|---|
| Category label | "Whataburger Patty Melt" (no ® and no number badge in the category) | `verified` | Label differs in form from the other four. |
| Item-page heading | Whataburger® Patty Melt | `verified` | Recipe slug observed: `patty-melt-single-145` — see the build note below. |
| Available at Store #111 | Yes, listed and opened 2026-11-22 | `verified` | |
| Official description | None shown | `unavailable-from-accessible-source` | |
| What's On It | Texas Toast, Large Beef Patty (5") **(2)**, Monterey Jack Cheese (2 Slices), Grilled Onions (Regular), Creamy Pepper (Regular) | `verified` | **The item page's default build contains TWO patties** despite the "single" recipe slug — this is the build the price and nutrition below describe. Flagged in §5/§6. |
| Customization headings | BREAD · BEEF (EXTRA ITEMS ADD $) · INCLUDED CHEESE (CHOOSE ONE) · POPULAR ADD-ONS (ADD $) · TOPPINGS · SIGNATURE SAUCES (CURRENTLY AVAILABLE) | `verified` | Headings only. |

**Price**

| Display location | Value | Status |
|---|---|---|
| Burgers category tile | $7.39 \| 760 Cal | `verified` as displayed — **large conflict with item page, see §5** |
| Item page | **$8.79** | `verified` — item-page record, for the default two-patty build as displayed |

**Nutrition (official dialog — for the default build as displayed)**

| Field | Value | Status | Notes |
|---|---|---|---|
| Calories | 950 | `verified` | |
| Serving weight | 331 g | `verified` | |
| Calories from fat | 550 | `verified` | |
| Total fat | 61 g | `verified` | Summary header only. |
| Saturated fat | 21 g | `verified` | |
| Trans fat | 2 g | `verified` | |
| Cholesterol | 125 — displayed as "Cholesterol (g) 125" | `verified` as displayed | Unit-label flag, §6. |
| Sodium | 1760 mg | `verified` | |
| Total carbohydrates | 45 g | `verified` | Summary header only. |
| Dietary fiber | 1 g | `verified` | |
| Sugars | 6 g | `verified` | |
| Protein | 49 g | `verified` | |

**Allergens (as displayed):** Wheat · Soy · Gluten · **Milk · Egg** (no Sesame listed for this item) — `verified`.

**Ingredients (verbatim, as displayed):**
- Beef Patty: USDA inspected 100% ground beef.
- Texas Toast: Unbleached enriched flour (wheat flour, malted barley flour, niacin, reduced iron, thiamin mononitrate, riboflavin, folic acid), water, high fructose corn syrup, contains 2% or less of each of the following: yeast, salt, soybean oil, wheat gluten, dough conditioners (contains one or more of the following: sodium stearoyl lactylate, calcium stearoyl lactylate, monoglycerides and/or diglycerides, calcium peroxide, calcium iodate, datem, ethoxylated, mono- and diglycerides, enzymes), soy flour, yeast food (ammonium sulfate), monocalcium phosphate, calcium sulfate, soy lecithin, calcium propionate (to retard spoilage). Can also contain: citric acid, potassium iodate, cornstarch, and calcium phosphate. Note: Toasted using bun oil. Manufactured in a facility that uses wheat, milk, eggs, soy and tree nuts.
- Bun Oil: Liquid and hydrogenated soybean oil, soy lecithin, natural & artificial flavor, beta-carotene (color), TBHQ and citric acid added to protect flavor, dimethylpolysiloxane, an anti-foaming agent added.
- Creamy Pepper Sauce: Soybean oil, water, distilled vinegar, high fructose corn syrup, egg yolk, buttermilk powder, salt, spices, modified food starch, dehydrated onion, dehydrated garlic, chipotle peppers, monosodium glutamate, phosphoric acid, xanthan gum, lemon juice concentrate, natural flavors, sodium benzoate and potassium sorbate as preservatives, calcium disodium EDTA to protect flavor. Contains: Soy, Egg, Milk, Monosodium Glutamate.
- Diced Onions: Diced, U.S. jumbo yellow onions.
- Monterey Jack Cheese: Cultured milk and skim milk, water, cream, sodium citrate, salt, sodium phosphate, sorbic acid (preservative), lactic acid, enzymes, artificial color, soy lecithin.

## 4. Field-level summary across the batch

For **each** of the five items, the following field groups are `verified` (2026-11-22, Store #111, official site): existence/availability · category label · item heading · price (item-page value) · calories · serving weight · calories from fat · total fat · saturated fat · trans fat · cholesterol (as displayed) · sodium · total carbohydrates · dietary fiber · sugars · protein · allergens · ingredients · cross-contact warning · customization headings · "What's On It".

For each item, the following remain open:
- **Official description:** `unavailable-from-accessible-source` (none is published on the official item pages).
- **Category-tile price/calories:** recorded, but in conflict with the item page (§5) — usable only as evidence of the conflict, never as the item's price.
- **Whatameal variant price/nutrition and option-level add-on prices:** `awaiting-verification` (out of scope for this batch, not read).
- **Availability end dates / future availability:** `awaiting-verification` (the official pages give none; none invented).

## 5. Category-tile vs item-page discrepancies (major finding)

For **all five items**, the price/calorie line on the Burgers **category tile** differed from the line on the **item page**:

| Item | Category tile | Item page | Difference |
|---|---|---|---|
| Double Meat Whataburger | $7.49 \| 830 Cal | $7.19 \| 835 Cal | −$0.30, +5 Cal |
| Triple Meat Whataburger | $8.89 \| 1090 Cal | $9.19 \| 1075 Cal | +$0.30, −15 Cal |
| Jalapeño & Cheese Whataburger | $6.49 \| 680 Cal | $6.79 \| 680 Cal | +$0.30, calories agree |
| Bacon & Cheese Whataburger | $7.49 \| 750 Cal | $7.69 \| 750 Cal | +$0.20, calories agree |
| Whataburger Patty Melt | $7.39 \| 760 Cal | $8.79 \| 950 Cal | **+$1.40, +190 Cal** |

Handling, per the project's evidence rules:
- **Both values are recorded** for every item; neither was silently overwritten.
- The **item-page value is treated as the item's record**, because it is the value presented with the item's own "Show Nutrition" dialog and customization build. The tile appears to be a category-level summary that does not always match the item page's default build.
- The Patty Melt gap has a visible explanation **in the official evidence itself**: the item page's default "What's On It" lists **two** beef patties (and 2 cheese slices) even though its recipe slug says "single" — i.e., the tile and the page appear to describe different builds. No further explanation is asserted; the official site does not state one.
- **Consequence for any future publication:** a price scraped from a category listing — ours or anyone else's — cannot be trusted for these items. Only item-page reads are usable. (The Phase 3A pilot item showed no such conflict: its $5.59 / 590 read matched the October observation.)

## 6. Suspicious official labels and units

1. **Cholesterol unit (all five items, and the pilot):** the dialog's detailed list labels the row "Cholesterol (g)" with values 65–130. Reproduced exactly as displayed in every record; **not** corrected. Any future publication must decide how to present this (the values are consistent with milligrams, but that interpretation is ours, not the site's label, and is recorded here only as an observation).
2. **Total fat / total carbohydrates placement (all items):** present only in the dialog's summary header, absent from the detailed list. Recorded with that provenance per item.
3. **Patty Melt recipe slug vs default build:** slug `patty-melt-single-145` vs a default build listing 2 patties / 2 cheese slices (§5).
4. **Triple Meat ingredient list:** no "Bun Oil" entry, unlike the other bun-based burgers (§3.2). Recorded as shown.
5. **"Your Item includes" line:** some items showed "Ice (Regular)" and others "You can choose a side and drink later." — an inconsistent page artifact, recorded in the pilot and observed again here; not interpreted as product information.
6. **Menu API error reference:** on first load this session, the site displayed an error citing an API path containing `/locations/46/` while the location header showed Store #111's location. Recorded as observed (§8); no interpretation asserted.

## 7. Historical comparisons

- **None applicable within this batch.** The project's historical verified figures are the Whataburger #1 observation (handled in Phase 3A) and the five limited-time items from 2026-10-21 (excluded from this batch; still stale and awaiting their own re-verification phase). No historical record was overwritten or modified by this phase.
- One cross-check worth noting: the competitor homepage figures recorded in October (e.g. Patty Melt "$4.29 | 510 Cal" on uswhataburgermenu.com) match **neither** the official tile ($7.39 / 760) **nor** the official item page ($8.79 / 950) at Store #111. This is recorded as further evidence for the project's no-competitor-figures rule; the competitor figures themselves are not evidence and were not used.

**Cross-contact warning (shown identically in all five dialogs, verbatim):**
> "Whataburger does not operate allergen-free kitchens or restaurants. Our foods are prepared in restaurants and supplied from facilities that use shared equipment and processing lines, and as a result, menu items may contain or come into contact with major food allergens through cross-contact, even when not intentionally added."

Each dialog also showed: "2,000 Calories a day is used for general nutrition advice, but calorie needs vary." and "Additional nutrition information available upon request."

## 8. Access issues and workflow observations

- **Transient menu-load error:** the store menu failed once on first load with a site error ("Error retrieving Menu data: Http failure response … 500 OK", citing an API path with `/locations/46/`). One reload of the menu page fixed it; the location header was correct throughout.
- **Spinner hangs persist:** the Bacon & Cheese click-through hung twice (~21s, then up to ~45s before the meal dialog appeared). Returning to the category and clicking through again — never reloading the recipe URL — remained the reliable recovery, exactly as in the pilot.
- Two transient click failures occurred and were each retried successfully from a fresh view.
- **No workflow change** was observed versus Phase 3A: same picker behaviour, same dialog structure, same summary-header/detail split.
- **Time:** the full five-item batch completed in a single browser session of roughly five minutes of active navigation (16:57–17:02 PKT), versus ~8 minutes for the single pilot item — the proven path plus no picker negotiation made the batch markedly faster per item. Spinner waits remain the main variance.

## 9. Recommendation on scaling further

**The method scales — with one new mandatory rule.** Five of five items were found, opened, and fully read (identity, price, complete dialog nutrition, allergens, ingredients) with no substitutions and no third-party data. The workflow is repeatable and fast once the store context is established.

Conditions for further scaling:
1. **Always record BOTH the category-tile and item-page price/calorie lines** and treat the item page as the record (new rule arising from §5). A tile-only read is not verification.
2. Keep the per-item pace and the no-reload discipline; expect occasional long spinner waits and rare transient site errors, recovered by category re-entry or one menu reload.
3. Keep flagging label/unit quirks as displayed (cholesterol "(g)", summary-header-only fields, build/slug mismatches) rather than normalising them during collection.
4. Remaining unverified scope after this batch, for future approved phases: the other 4 core burgers (Jr., Double Jr., Avocado Bacon, Sweet & Spicy), Green Chile Double (seasonal caveat), all other categories, Whatameal variants, and the five stale LTO re-verifications.

**Batch outcome: 5 of 5 core burgers verified at field level. Awaiting approval before any further scaling.**
