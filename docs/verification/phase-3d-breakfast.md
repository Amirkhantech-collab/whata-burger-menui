# Phase 3D Verification Report — Breakfast Items at Store #111

- **Phase:** 3D — Official Breakfast Menu Verification (Phase 3A–3C workflow)
- **Verification date:** November 22, 2026
- **Method:** Read-only session on the official Whataburger website (logged out; no sign-in, no cart, no order, no payment; the one "Add to My Order" button encountered was NOT clicked). No competitor or third-party source was used for any figure.
- **Status of this document:** Internal evidence record. **No public republication is authorised by this phase.** No existing menu data, public page, or earlier verification report was modified.

## 1. Selected items and rationale

The Breakfast category in `lib/menu-data.ts` contains 10 items, all regular (no limited-time flags). None had been verified before. The five selected are the recognizable core of the breakfast menu, including the project's featured breakfast item:

1. **Breakfast on a Bun** — the signature breakfast sandwich.
2. **Honey Butter Chicken Biscuit** — signature item; featured on the project homepage.
3. **Taquito with Cheese** — signature breakfast taquito.
4. **Cinnamon Roll** — the core baked item.
5. **Breakfast Platter** — the core plated breakfast.

Not selected this batch (remain for a future batch): Egg and Cheese Biscuit, Breakfast Burger, Pancakes, Hash Brown Sticks, Biscuit and Gravy. All five selected items were found at Store #111; no substitutions were made.

## 2. Store confirmation

- Menu loaded at `https://whataburger.com/locations/111/menu` (no `?unitnum=83`). Page title: "Whataburger Menu - 1521 Airline Rd Corpus Christi, TX". Location header: "Selected Location Airline & S Padre Island" — **Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412**. No other restaurant was used.
- Breakfast category URL: `https://whataburger.com/locations/111/menu/categories/breakfast-4`, heading **"Breakfast (11pm-11am)"**, "View all 19".
- **Notable:** the official category heading itself states the breakfast window as **11pm–11am**. Until now the project held this window as *reported/corroborated by third parties only*; this is the first observation of the window on the official website itself (the category heading at the reference store, 2026-11-22). It is recorded here as an official-site observation of the category heading — it does not by itself verify the window for every location.
- Path per item: store menu → Breakfast category → item's "View …" link → "Choose Your Meal" dialog where shown → item-only option → item page → "Show Nutrition" → "Ingredients". No recipe URL was deep-linked or reloaded.
- All values are for the **base (item-only) build**. Prices display with the "$" symbol only; currency is USD by store context.

## 3. Browser viewport

- **Requested:** 1440 × 900 CSS pixels.
- **Actual: 1920 × 1000** for the entire session. The browser tooling used for these phases has **no viewport/resize control**, so the requested size could not be applied. The layout was nonetheless **consistent across all five items** (same wide desktop layout), so tile observations are comparable within this batch and with Phase 3C (1920-wide), but not with the narrow-layout tile reads of Phases 3A/3B.
- At this viewport, Breakfast tiles display **name only** — no price, no calories (confirmed from tile screenshots, category page text, and tile link text). Tile price/calories are recorded as **not displayed** for every item; nothing was inferred from item pages.

## 4. Individual item evidence

Shared provenance unless noted: **source** = official Whataburger website (Breakfast category + item page + "Nutrition & Allergen Information" dialog); **restaurant** = Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412; **date** = 2026-11-22; **method** = §2 path; **viewport** = §3.

### 4.1 Breakfast on a Bun

**Category tile:** "Breakfast On A Bun®" — price: **not displayed**; calories: **not displayed**.

| Field | Value | Status | Notes |
|---|---|---|---|
| Item-page heading | Breakfast On A Bun® | `verified` | |
| Item-page price | **$3.99** | `verified` | Line: "$3.99 \| 525 Cal". |
| Item-page calories | **525** | `verified` | |
| Available at Store #111 | Yes | `verified` | |
| Official description | None shown | `unavailable-from-accessible-source` | The item name is repeated as a line under the heading; that is not a description. |
| What's On It | Small Bun (4"), Sausage Breakfast on a Bun, Egg (1), American Cheese (1 Slice) | `verified` | |
| Customization headings | BREAD · PROTEIN · EGG · INCLUDED CHEESE (CHOOSE ONE) · POPULAR ADD-ONS (ADD $) · RANCHERO (ADD $) | `verified` | Headings only. |

**Nutrition (official dialog)**

| Field | Value | Status | Notes |
|---|---|---|---|
| Calories | 525 | `verified` | |
| Serving weight | 188 g | `verified` | |
| Calories from fat | 290 | `verified` | |
| Total fat | 32 g | `verified` | Summary header only. |
| Saturated fat | 12 g | `verified` | |
| Trans fat | 0 g | `verified` | |
| Cholesterol | 250 — displayed as "Cholesterol (g) 250" | `verified` as displayed | Unit flag, §8. |
| Sodium | 1190 mg | `verified` | |
| Total carbohydrates | 34 g | `verified` | Summary header only. |
| Dietary fiber | 1 g | `verified` | |
| Sugars | 5 g | `verified` | |
| Protein | 26 g | `verified` | |

**Allergens (as displayed):** Wheat · Soy · Gluten · Sesame · Egg · Milk — `verified`.

**Ingredients (verbatim, as displayed):**
- Small White Bun: Unbleached enriched flour (wheat flour, malted barley flour, niacin, reduced iron, thiamin mononitrate, riboflavin, folic acid), water, high fructose corn syrup, yeast, soybean oil, contains 2% or less of each of the following: wheat gluten, salt, dough conditioners (contains one or more of the following: sodium stearoyl lactylate, calcium stearoyl lactylate, monoglycerides, mono- and diglycerides, distilled monoglycerides, calcium peroxide, calcium iodate, datem, ethoxylated mono- and diglycerides, enzymes, ascorbic acid), monocalcium phosphate, sesame flour, soy lecithin, calcium propionate (to retard spoilage) — Contains: wheat, soy, sesame — Contains a bioengineered food ingredient *(punctuation spacing as displayed, including "folic acid),water,")*
- Sausage Patty: Pork, water, seasoning (salt, spices, monosodium glutamate, sugar, yeast extract, caramel color, natural flavors, soy lecithin). (Note: Sausage patties are deep-fried in ZTF Whataburger liquid shortening. Menu items that are deep-fried may come in contact with other products that contain gluten, wheat, dairy, egg, soybean, fish, or animal products.)
- Bun Oil: Liquid and hydrogenated soybean oil, soy lecithin, natural & artificial flavor, beta-carotene (color), TBHQ and citric acid added to protect flavor, dimethylpolysiloxane, an anti-foaming agent added.
- Scrambled Eggs: Whole eggs, nonfat milk, citric acid, 0.13% water added as carrier for citric acid. (Note: Bun oil used to prevent sticking during cooking preparation).
- Small American Cheese: Cultured milk and skim milk, water, cream, sodium citrate, salt, sodium phosphate, sorbic acid (preservative), citric acid, artificial color, acetic acid, enzymes, lecithin. Special Seasoning: Salt and Pepper.
- Special Seasoning: Salt (yellow prussiate of soda added) and pepper.
- **"Hash Brown": Soybean oil, soy lecithin, natural & artificial flavor, TBHQ added to protect flavor, beta carotene (color), dimethylpolysiloxane, an anti-foaming agent added. Contains: soybean.** *(Label/content mismatch — the entry labelled "Hash Brown" contains the bun-oil ingredient text, not hash-brown contents. Flagged in §8.)*
- Creamy Pepper Sauce: Soybean oil, water, distilled vinegar, high fructose corn syrup, egg yolk, buttermilk powder, salt, spices, modified food starch, dehydrated onion, dehydrated garlic, chipotle peppers, monosodium glutamate, phosphoric acid, xanthan gum, lemon juice concentrate, natural flavors, sodium benzoate and potassium sorbate as preservatives, calcium disodium EDTA to protect flavor. Contains: Soy, Egg, Milk, Monosodium Glutamate. *(Present in the ingredient list although Creamy Pepper is not part of the "What's On It" base build — flagged in §8.)*

### 4.2 Honey Butter Chicken Biscuit

**Category tile:** "Honey Butter Chicken Biscuit" — price: **not displayed**; calories: **not displayed**.

| Field | Value | Status | Notes |
|---|---|---|---|
| Item-page heading | Honey Butter Chicken Biscuit | `verified` | |
| Item-page price | **$3.49** | `verified` | Line: "$3.49 \| 570 Cal". |
| Item-page calories | **570** | `verified` | |
| Available at Store #111 | Yes | `verified` | |
| Official description | None shown | `unavailable-from-accessible-source` | |
| What's On It | Buttermilk Biscuit, Chicken Strip (1), Honey Butter Sauce (Regular) | `verified` | |
| Customization headings | BREAD (CHOOSE ONE) · CHICKEN (COMES WITH 1 STRIP) · CHEESE (ADD $) · POPULAR ADD-ONS (ADD $) · SIGNATURE SAUCES (CURRENTLY AVAILABLE) | `verified` | Headings only. |

**Nutrition (official dialog)**

| Field | Value | Status | Notes |
|---|---|---|---|
| Calories | 570 | `verified` | |
| Serving weight | 159 g | `verified` | |
| Calories from fat | 320 | `verified` | |
| Total fat | 36 g | `verified` | Summary header only. |
| Saturated fat | 12 g | `verified` | |
| Trans fat | 0 g | `verified` | |
| Cholesterol | 25 — displayed as "Cholesterol (g) 25" | `verified` as displayed | Unit flag, §8. |
| Sodium | 1000 mg | `verified` | |
| Total carbohydrates | 50 g | `verified` | Summary header only. |
| Dietary fiber | 2 g | `verified` | |
| Sugars | 10 g | `verified` | |
| Protein | 15 g | `verified` | |

**Allergens (as displayed):** Milk · Wheat · Soy · Gluten · Egg — `verified`.

**Ingredients (verbatim, as displayed):**
- Chicken Strip: Southern style chicken fritter strips. Containing up to 12% solution of water, isolated soy protein, salt, sodium phosphate. Battered & breaded with: bleached wheat flour, water, salt, leavening (sodium bicarbonate, sodium aluminum phosphate, monocalcium phosphate), spices, hydrogenated soybean oil, garlic powder, onion powder, natural flavor. Breading set in vegetable oil. (Note: Deep-fried in ZTF Whataburger liquid shortening. Menu items that are deep-fried may come in contact with other products that contain gluten, wheat, dairy, egg, soybean, fish, or animal products.)
- Honey Butter Sauce: Soybean oil, high fructose corn syrup, honey, water, egg yolks, natural flavors (milk, egg, soybean), contains less than 2% of distilled vinegar, salt, sodium benzoate, and potassium sorbate (as preservatives), xanthan gum, caramel color, calcium disodium EDTA added to protect flavor, annatto (color).
- Buttermilk Biscuit: Enriched Bleached Wheat Flour (Wheat Flour, Malted Barley Flour, Niacin, Reduced Iron, Thiamine Mononitrate, Riboflavin, Folic Acid), Buttermilk (Cultured Low Fat Milk, Food Starch, Salt, Sodium Citrate, Carob Bean Gum, Carrageenan, Vitamin A Palmitate, Vitamin D3), Palm Oil, Biscuit Concentrate (Leavening [Sodium Bicarbonate, Sodium Acid Pyrophosphate, Sodium Aluminum Phosphate], Salt, Sugar, Dextrose, Bleached Enriched Flour [Wheat Flour, Niacin, Iron, Thiamine Mononitrate, Riboflavin, Folic Acid], Calcium Propionate, Calcium Sulfate, Soybean and /or Cottonseed Oil, Guar Gum), Soybean Oil, Artificial Butter Flavor, Potassium Sorbate, Ascorbic Acid. CONTAINS: Milk, Wheat.
- Liquid Margarine (for Buttermilk Biscuit): Liquid and Hydrogenated Soybean Oil, Water, Salt, Vegetable Mono and Diglycerides, Soy Lecithin, Sodium Benzoate (A Preservative), Citric Acid, Natural and Artificial Flavor, Calcium Disodium EDTA Added to Protect Flavor, Beta Carotene (Color), Vitamin A Palmitate Added. CONTAINS: Soybean.

### 4.3 Taquito with Cheese

**Category tile:** "Taquito with Cheese" — price: **not displayed**; calories: **not displayed**.

| Field | Value | Status | Notes |
|---|---|---|---|
| Item-page heading | Taquito with Cheese | `verified` | |
| Item-page price | **$3.79** | `verified` | Line: "$3.79 \| 435 Cal". |
| Item-page calories | **435** | `verified` | |
| Available at Store #111 | Yes | `verified` | Base build read is the sausage variant as displayed; the PROTEINS group offers a choice (see ingredients "Choice Of"). |
| Official description | None shown | `unavailable-from-accessible-source` | |
| What's On It | Sausage Taquito with Cheese, American Cheese (1 Slice) | `verified` | |
| Customization headings | PROTEINS (CHOOSE ONE FREE) · INCLUDED CHEESE (CHOOSE ONE) · POPULAR ADD-ONS (ADD $) | `verified` | Headings only. |

**Nutrition (official dialog)**

| Field | Value | Status | Notes |
|---|---|---|---|
| Calories | 435 | `verified` | |
| Serving weight | 177 g | `verified` | |
| Calories from fat | 240 | `verified` | |
| Total fat | 26 g | `verified` | Summary header only. |
| Saturated fat | 12 g | `verified` | |
| Trans fat | 0 g | `verified` | |
| Cholesterol | **345** — displayed as "Cholesterol (g) 345" | `verified` as displayed | **Anomaly flagged in §8** — far above the batch's other values. |
| Sodium | 1050 mg | `verified` | |
| Total carbohydrates | 28 g | `verified` | Summary header only. |
| Dietary fiber | 1 g | `verified` | |
| Sugars | 1 g | `verified` | |
| Protein | 19 g | `verified` | |

**Allergens (as displayed):** Egg · Milk · Soy · Wheat · Gluten — `verified`.

**Ingredients (verbatim, as displayed):**
- Flour Tortilla: Enriched bleached wheat flour (wheat flour, niacin, reduced iron, thiamine mononitrate, riboflavin, folic acid), water, vegetable shortening (soybean oil, hydrogenated soybean oil). Contains 2% or less of each of the following: salt, leavening (baking soda, sodium aluminum sulfate, corn starch, monocalcium phosphate and/ or sodium acid pyrophosphate, calcium sulfate), dough conditioners (fumaric acid, L-cysteine), calcium propionate and sorbic acid (to preserve freshness).
- Scrambled Eggs: Whole eggs, nonfat milk, citric acid, 0.13% water added as carrier for citric acid. (Note: Bun oil used to prevent sticking during cooking preparation).
- Bun Oil: Liquid and hydrogenated soybean oil, soy lecithin, natural & artificial flavor, TBHQ added to protect flavor, beta carotene (color), dimethylpolysiloxane, an anti-foaming agent added.
- American Cheese Slice: Cultured milk and skim milk, water, cream, sodium citrate, salt, sodium phosphate, sorbic acid (preservative), citric acid, artificial color, acetic acid, enzymes, sodium glyceryl oleate phosphate (for slice separation).
- Special Seasoning: Salt (yellow prussiate of soda added) and pepper.
- Choice Of: Potatoes: Potatoes, Soybean Oil, Salt, Dextrose, Disodium Dihydrogen Pyrophosphate (to Maintain Natural Color). Or Sausage: Pork, Water, Seasoning (Salt, Spices, Monosodium Glutamate, Sugar, Yeast Extract, Caramel Color, Natural Flavors, Soy Lecithin). Or Bacon: Bacon Cured With: Water, Salt, Sugar, Natural Smoke Flavor, Sodium Phosphates, Sodium Erythorbate, Sodium Nitrite.

### 4.4 Cinnamon Roll

**Category tile:** "Cinnamon Roll" — price: **not displayed**; calories: **not displayed**.

| Field | Value | Status | Notes |
|---|---|---|---|
| Item-page heading | Cinnamon Roll | `verified` | |
| Item-page price | **$3.29** | `verified` | Line: "$3.29 \| 570 Cal". |
| Item-page calories | **570** | `verified` | |
| Available at Store #111 | Yes | `verified` | |
| Official description | None shown | `unavailable-from-accessible-source` | |
| What's On It | Cinnamon Roll | `verified` | Single-component item as displayed. |
| Customization headings | BUNS | `verified` | Options displayed under BUNS: "Cinnamon Roll — $3.29, 570 Cal" (selected) and "Tray of 6 Cinnamon Rolls — $12.39, 3420 Cal". The tray is recorded **as a displayed option only** — it was not opened or verified as a separate item in this phase. |
| Meal dialog | **None** — this item has no "Choose Your Meal" dialog; the item page loads directly and its only action button is "Add to My Order" (not clicked) | `verified` | Workflow difference vs the other items, §9. |

**Nutrition (official dialog)**

| Field | Value | Status | Notes |
|---|---|---|---|
| Calories | 570 | `verified` | |
| Serving weight | 175 g | `verified` | |
| Calories from fat | 160 | `verified` | |
| Total fat | 17 g | `verified` | Summary header only. |
| Saturated fat | 11 g | `verified` | |
| Trans fat | 0 g | `verified` | |
| Cholesterol | 15 — displayed as "Cholesterol (g) 15" | `verified` as displayed | Unit flag, §8. |
| Sodium | 1290 mg | `verified` | Notably high for a sweet baked item — recorded as displayed. |
| Total carbohydrates | 94 g | `verified` | Summary header only. |
| Dietary fiber | 7 g | `verified` | |
| Sugars | 38 g | `verified` | |
| Protein | 10 g | `verified` | |

**Allergens (as displayed):** Egg · Milk · Wheat · Soy · Gluten — `verified`.

**Ingredients (verbatim, as displayed — one continuous paragraph on the site):**
Ingredients: Dough: Enriched bleached wheat flour (wheat flour, malted barley flour, niacin, reduced iron, thiamin mononitrate, riboflavin, folic acid), water, sugar, margarine (palm oil, water, soybean oil, salt mono- and diglycerides, artificial flavor, annatto (color), calcium disodium EDTA added as a preservative, Vitamin A palmitate added), active dry yeast (yeast, sorbitan monostearate, ascorbic acid), nonfat dry milk, dough conditioner (enriched wheat flour (wheat flour, niacin, reduced iron, thiamin mononitrate, riboflavin, folic acid), guar gum, sodium stearoyl lactylate, diacetyl tartaric acid esters of mono- and diglycerides (datem), sunflower oil and 2% or less of each of the following: ascorbic acid (Vitamin C), enzymes (contains wheat), mono- and diglycerides, wheat starch, silicon dioxide (flow aid), emulsifier (water, monoglycerides, and 2% or less of the following: preservatives (propionic acid, phosphoric acid), salt, sodium stearoyl lactylate, soybean oil. Icing: Powdered sugar (sugar, cornstarch), water, sugar, icing stabilizer (dextrose, calcium sulfate, calcium carbonate, agar agar, contains 2% or less of: salt, mono-diglycerides, locust bean gum, titanium dioxide, artificial flavor), shortening (palm oil), artificial vanilla flavor. Smear: Sugar, water, margarine (palm oil, water, soybean oil, salt, mono- and diglycerides, artificial flavor, colored with annatto, calcium disodium EDTA added as a preservative, Vitamin A palmitate, cinnamon, bleached enriched wheat flour (wheat flour, malted barley flour, niacin, reduced iron, thiamine mononitrate, riboflavin, folic acid), powdered sugar (sugar cornstarch), soybean oil, artificial vanilla flavor. May also contain egg.
*(Punctuation reproduced as displayed, including "sugar cornstarch" without a comma and an unclosed parenthesis in the emulsifier clause — §8.)*

### 4.5 Breakfast Platter

**Category tile:** "Breakfast Platter" — price: **not displayed**; calories: **not displayed**.

| Field | Value | Status | Notes |
|---|---|---|---|
| Item-page heading | Breakfast Platter | `verified` | Base read is the bacon variant as displayed ("Breakfast Platter Only" → with Bacon). |
| Item-page price | **$4.99** | `verified` | Line: "$4.99 \| 655 Cal". |
| Item-page calories | **655** | `verified` | |
| Available at Store #111 | Yes | `verified` | |
| Official description | None shown | `unavailable-from-accessible-source` | |
| What's On It | Buttermilk Biscuit, Breakfast Platter with Bacon, Scrambled Eggs (1) | `verified` | |
| Customization headings | BREAD (CHOOSE ONE) · PROTEIN · EGGS (EXTRA ADD $) · CHEESE (ADD $) · POPULAR ADD-ONS (ADD $) | `verified` | Headings only. |

**Nutrition (official dialog)**

| Field | Value | Status | Notes |
|---|---|---|---|
| Calories | 655 | `verified` | |
| Serving weight | 274 g | `verified` | |
| Calories from fat | 380 | `verified` | |
| Total fat | 43 g | `verified` | Summary header only. |
| Saturated fat | 15 g | `verified` | |
| Trans fat | 0 g | `verified` | |
| Cholesterol | **655** — displayed as "Cholesterol (g) 655" | `verified` as displayed | **Anomaly flagged in §8** — exactly equal to the item's total calories. |
| Sodium | 1220 mg | `verified` | |
| Total carbohydrates | 38 g | `verified` | Summary header only. |
| Dietary fiber | 1 g | `verified` | |
| Sugars | 5 g | `verified` | |
| Protein | 29 g | `verified` | |

**Allergens (as displayed):** Milk · Wheat · Soy · Gluten · Egg — `verified`.

**Ingredients (verbatim, as displayed):**
- Biscuit, Buttermilk: Ingredients: enriched, bleached wheat flour (wheat flour, malted barley flour, niacin, reduced iron, thiamine mononitrate, riboflavin, folic acid), buttermilk (cultured low fat milk, nonfat dry milk, food starch, salt, carrageenan, pectin), palm oil, biscuit concentrate (leavening (sodium bicarbonate, sodium acid pyrophosphate, sodium aluminum phosphate), salt, sugar, dextrose, bleached enriched flour (wheat flour, niacin, iron, thiamine mononitrate, riboflavin, folic acid), calcium propionate, calcium sulfate, soybean and /or cottonseed oil, guar gum), soybean oil, artificial butter flavor, potassium sorbate, sodium bicarbonate.
- Bun Oil: Liquid and hydrogenated soybean oil, soy lecithin, natural & artificial flavor, beta-carotene (color), TBHQ and citric acid added to protect flavor, dimethylpolysiloxane, an anti-foaming agent added.
- Liquid Margarine for Biscuit: Liquid and hydrogenated soybean oil, water, salt, vegetable mono & diglycerides, soy lecithin, sodium benzoate (a preservative), citric acid, natural and artificial flavor, calcium disodium EDTA added to protect flavor, beta carotene (color), vitamin A palmitate.
- Scrambled Eggs: Whole eggs, nonfat milk, citric acid, 0.13% water added as a carrier for citric acid. (Note: Bun oil used to prevent sticking during cooking preparation).
- Bacon: Bacon cured with Water, Salt, Sugar, Natural Smoke Flavor, Sodium Phosphates, Sodium Erythorbate, Sodium Nitrite.
- Special Seasoning: Salt (yellow prussiate of soda added) and pepper.

## 5. Category tile observations (batch summary)

At the session viewport (1920 × 1000), all five Breakfast tiles displayed **name only**:

| Item | Tile name | Tile price | Tile calories |
|---|---|---|---|
| Breakfast on a Bun | Breakfast On A Bun® | not displayed | not displayed |
| Honey Butter Chicken Biscuit | Honey Butter Chicken Biscuit | not displayed | not displayed |
| Taquito with Cheese | Taquito with Cheese | not displayed | not displayed |
| Cinnamon Roll | Cinnamon Roll | not displayed | not displayed |
| Breakfast Platter | Breakfast Platter | not displayed | not displayed |

Tile-vs-page price comparison was therefore **not possible** in this batch (as in Phase 3C). Tile evidence remains discovery-only; all verification rests on item pages + dialogs, per the permanent rules.

## 6. Complete nutrition records

Consolidated for convenience — the authoritative per-item records are §4.1–§4.5 and values are not merged across items there or here.

| Item | Cal | Weight | Fat | Sat | Trans | Chol (as shown "(g)") | Sodium | Carbs | Fiber | Sugars | Protein | Cal-from-fat |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Breakfast on a Bun | 525 | 188 g | 32 g | 12 g | 0 g | 250 | 1190 mg | 34 g | 1 g | 5 g | 26 g | 290 |
| Honey Butter Chicken Biscuit | 570 | 159 g | 36 g | 12 g | 0 g | 25 | 1000 mg | 50 g | 2 g | 10 g | 15 g | 320 |
| Taquito with Cheese | 435 | 177 g | 26 g | 12 g | 0 g | **345** | 1050 mg | 28 g | 1 g | 1 g | 19 g | 240 |
| Cinnamon Roll | 570 | 175 g | 17 g | 11 g | 0 g | 15 | 1290 mg | 94 g | 7 g | 38 g | 10 g | 160 |
| Breakfast Platter | 655 | 274 g | 43 g | 15 g | 0 g | **655** | 1220 mg | 38 g | 1 g | 5 g | 29 g | 380 |

## 7. Ingredients and allergen information (batch summary)

- Allergen sets: Breakfast on a Bun — Wheat, Soy, Gluten, Sesame, Egg, Milk · Honey Butter Chicken Biscuit — Milk, Wheat, Soy, Gluten, Egg · Taquito with Cheese — Egg, Milk, Soy, Wheat, Gluten · Cinnamon Roll — Egg, Milk, Wheat, Soy, Gluten · Breakfast Platter — Milk, Wheat, Soy, Gluten, Egg. (Order as displayed per item; full records in §4.)
- Full ingredient texts are recorded per item in §4. Breakfast items introduce new components not seen in the burger batches (sausage patty, scrambled eggs, biscuits, tortilla, honey butter sauce) — all captured verbatim, including the official deep-frying cross-contact notes embedded in the sausage and chicken-strip entries.
- **Cross-contact warning (identical in all five dialogs, verbatim):**
> "Whataburger does not operate allergen-free kitchens or restaurants. Our foods are prepared in restaurants and supplied from facilities that use shared equipment and processing lines, and as a result, menu items may contain or come into contact with major food allergens through cross-contact, even when not intentionally added."
- Each dialog also showed: "2,000 Calories a day is used for general nutrition advice, but calorie needs vary." and "Additional nutrition information available upon request."

## 8. Source inconsistencies (all preserved, none corrected)

1. **Cholesterol unit "(g)" — now 15 of 15 items** across Phases 3A–3D. Values in this batch: 15–655 under a gram label.
2. **Breakfast Platter cholesterol = 655, exactly equal to its total calories (655).** Implausible as cholesterol and consistent with the calorie value having been copied into the cholesterol field on the official site. Recorded exactly as displayed; **this field should be treated as suspect in any future use** — it is verified *as displayed*, not verified as true.
3. **Taquito with Cheese cholesterol = 345**, far above the batch's other egg-containing items (250, 25) and above every burger verified. Recorded as displayed; same caution as (2).
4. **Breakfast on a Bun "Hash Brown" ingredient entry contains bun-oil contents** — label and contents do not match on the official page.
5. **Breakfast on a Bun lists Creamy Pepper Sauce in its ingredients** although it is not in the base build's "What's On It".
6. **Ingredient punctuation defects preserved:** Cinnamon Roll paragraph ("sugar cornstarch", unclosed parenthesis); Breakfast on a Bun bun text spacing ("folic acid),water,").
7. **Total fat / total carbohydrates remain summary-header-only** fields (all items, all batches).
8. The Cinnamon Roll's BUNS group displays a "Tray of 6 Cinnamon Rolls — $12.39, 3420 Cal" option — recorded as a displayed option only, not verified as an item.

## 9. Unavailable fields and workflow limitations

- **Official descriptions:** `unavailable-from-accessible-source` for all five items (none exists on the official item pages — now 15 of 15 items).
- **Tile prices/calories:** not displayed at the session viewport for all five items.
- **Viewport standardization was only partially achieved:** the requested 1440 × 900 could not be set (the browser tooling has no viewport control); a consistent 1920 × 1000 was used instead and is recorded in §3. Future phases should either accept 1920 × 1000 as the standard or use tooling that can set a viewport.
- **Category re-entry rendering fault:** re-entering the Breakfast category in the same tab repeatedly rendered only the heading under a loading overlay (no tiles, even after 60-second waits and a category-page reload). Workaround: open the category URL in a fresh tab per item; tiles then rendered (occasionally after one category-page reload). The first entry from the store menu rendered immediately. No recipe URL was ever deep-linked or reloaded.
- **Cinnamon Roll has no meal dialog** — its page loads directly with only an "Add to My Order" button (not clicked).
- **Breakfast Platter page needed up to ~60 seconds** on a spinner after the meal choice before rendering.
- Whatameal variants, protein-choice variants (Taquito/Platter alternate proteins) and option-level prices remain `awaiting-verification` (out of scope).
- Session duration: ~10 minutes for five items (17:20–17:30 PKT), including the category-rendering workarounds.

## 10. Recommendation for the next batch

**Breakfast is now 5 of 10 items verified.** Recommended next steps, each requiring its own approval:
1. **Breakfast batch 2** (Egg and Cheese Biscuit, Breakfast Burger, Pancakes, Hash Brown Sticks, Biscuit and Gravy) to complete the category — noting Hash Brown Sticks deserves care given the §8(4) label/content mismatch seen on another item's ingredient list.
2. **A decision on the two suspect cholesterol fields** (Taquito 345; Breakfast Platter 655): recommend they be published, if ever, only with the as-displayed caveat, or withheld pending a re-read in a later freshness pass to see whether the official site corrects them.
3. **Viewport standard:** adopt 1920 × 1000 as the documented standard for this tooling (or change tooling) so future reports stop carrying the same deviation note.
4. Still outstanding: Chicken category (10 items), Sides (4), Drinks & Shakes (10), Green Chile Double decision, and the five stale LTO re-verifications.

**Batch outcome: 5 of 5 breakfast items verified at field level. Awaiting approval before proceeding.**
