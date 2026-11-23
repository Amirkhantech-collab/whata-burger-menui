# Phase 3F — Remaining Breakfast Items: Official Verification

- **Phase:** 3F — Remaining Breakfast Items (documentation-only research)
- **Verification date:** November 22, 2026
- **Store:** Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412, USA (location header: "Selected Location Airline & S Padre Island"; page title "Whataburger Menu - 1521 Airline Rd Corpus Christi, TX")
- **Target market:** United States — official site `whataburger.com`, prices in USD as displayed ($ symbol only; no currency code shown).
- **Source:** official Whataburger website only — location menu `whataburger.com/locations/111/menu` → Breakfast category (`/locations/111/menu/categories/breakfast-4`, heading "Breakfast (11pm-11am)", "View all 19") → individual item page → "Show Nutrition" → "Nutrition & Allergen Information" dialog → Ingredients. No `?unitnum=` link used; no recipe URL deep-linked or reloaded; no sign-in, cart, order, or payment. Read-only.
- **Viewport note:** the session began at the standardized 1920 × 1000 CSS pixels; later fresh tabs rendered at 905 × 444. The research browser offers no viewport control. Category tiles displayed **names only** at both sizes (see §2).
- **Currency/date basis:** all values below are the official site's displayed values on 2026-11-22 for Store #111. Nothing was taken from any other website. The March 29, 2021 nutrition PDF is used in §8 as historical reference only.

## 1. Candidate inventory (Step 1 — before research)

**Project breakfast data (`lib/menu-data.ts`) contains 10 items.**

Already verified (Phase 3D — not duplicated):
1. Breakfast on a Bun · 2. Honey Butter Chicken Biscuit · 3. Taquito with Cheese · 4. Cinnamon Roll · 5. Breakfast Platter

**Remaining candidates selected for this phase (5):**
1. **Egg and Cheese Biscuit** — in project data; core breakfast item.
2. **Breakfast Burger** — in project data; core breakfast item.
3. **Pancakes** — in project data; risk noted in advance: might exist only as a Pancake Platter (resolved in §5 — it is a standalone item).
4. **Hash Brown Sticks** — in project data; risk noted in advance: might exist only as a component (resolved in §6 — it is a standalone item).
5. **Biscuit and Gravy** — in project data; official name to be confirmed ("Biscuit and Gravy" vs "Buttermilk Biscuit & Gravy" — resolved in §7).

**Result: all 5 candidates were eligible and verified. None was excluded, none was unavailable or seasonal, and none had an unverifiable configuration.** The batch was not padded: these are all the unverified breakfast items in the project data.

**Observed in the official category but NOT in project data (out of scope — names recorded only, not verified):** the official Breakfast category at Store #111 lists **19 items**. Beyond the project's 10, it also shows: Biscuit Sandwich with Bacon · Pancake Platter · Biscuit with Bacon · Biscuit with Sausage · Jalapeno Cheddar Biscuit · Biscuit · Biscuit Sandwich · Breakfast Bowl · Egg Sandwich. Whether to add any of these to the project data is a separate decision for a future phase; no data was collected for them here beyond their tile names.

## 2. Standing observations (all five items)

- **Category tiles:** name only — price and calories **not displayed** on any tile, at either viewport. Tile values are recorded per item as "not displayed"; nothing was inferred from item pages.
- **Cholesterol unit:** every dialog's detail list labels the row **"Cholesterol (g)"** — recorded exactly as displayed, never converted (see the Phase 3E reconciliation: the 2021 official PDF uses "(mg)" and the values align with it; the label conflict remains unresolved at the source).
- **Total fat / total carbs** appear only in each dialog's summary header; the detail list has no separate Total Fat or Total Carbohydrates row (same pattern as Phases 3A–3D).
- **No description text** was shown on any of the five item pages.
- **Cross-contact warning (identical in all five dialogs, verbatim):** "Whataburger does not operate allergen-free kitchens or restaurants. Our foods are prepared in restaurants and supplied from facilities that use shared equipment and processing lines, and as a result, menu items may contain or come into contact with major food allergens through cross-contact, even when not intentionally added."
- **Dialog footer notes (all five):** "2,000 Calories a day is used for general nutrition advice, but calorie needs vary." · "Additional nutrition information available upon request."
- **Field statuses:** every field recorded below is `verified` (read from the item page + nutrition dialog at Store #111 on 2026-11-22) except where explicitly flagged as an anomaly in §9. Tile price/calories are `unavailable-from-accessible-source` (not displayed in this layout).

## 3. Egg and Cheese Biscuit — VERIFIED

- **Category tile:** "Egg and Cheese Biscuit" — price not displayed · calories not displayed.
- **Item page heading:** "Egg and Cheese Biscuit"
- **Item page price/calories:** **$3.29 | 465 Cal**
- **Availability:** listed in the Breakfast category at Store #111 on 2026-11-22.
- **Meal dialog:** none appeared — the item page loaded directly (after a ~60-second spinner); no "Choose Meal Option" button (only "Choose Side & Drink").
- **Description:** none shown.
- **What's On It (base build as displayed):** Buttermilk Biscuit, American Cheese (1 Slice). "Your Item includes: You can choose a side and drink later."
- **Customization headings:** BREAD (CHOOSE ONE): · INCLUDED CHEESE (CHOOSE ONE): · POPULAR ADD-ONS (ADD $): · RANCHERO (ADD $):
- **Nutrition — summary header:** Total Calories 465 · Total Fat (g) 29 · Total Carbs (g) 34
- **Nutrition — detail (verbatim values):** Weight (g) 159 · Calories 465 · Calories from Fat 260 · Saturated Fat (g) 14 · Trans Fat (g) 0 · **Cholesterol (g) 220** · Sodium (mg) 1020 · Dietary Fiber (g) 1 · Protein (g) 16 · Sugars (g) 3
- **Allergens:** Egg, Soy, Milk, Wheat, Gluten
- **Ingredients (verbatim):**
  - "Buttermilk Biscuit: Enriched Bleached Wheat Flour (Wheat Flour, Malted Barley Flour, Niacin, Reduced Iron, Thiamine Mononitrate, Riboflavin, Folic Acid), Buttermilk (Cultured Low Fat Milk, Food Starch, Salt, Sodium Citrate, Carob Bean Gum, Carrageenan, Vitamin A Palmitate, Vitamin D3), Palm Oil, Biscuit Concentrate (Leavening [Sodium Bicarbonate, Sodium Acid Pyrophosphate, Sodium Aluminum Phosphate], Salt, Sugar, Dextrose, Bleached Enriched Flour [Wheat Flour, Niacin, Iron, Thiamine Mononitrate, Riboflavin, Folic Acid], Calcium Propionate, Calcium Sulfate, Soybean and /or Cottonseed Oil, Guar Gum), Soybean Oil, Artificial Butter Flavor, Potassium Sorbate, Ascorbic Acid. CONTAINS: Milk, Wheat."
  - "Liquid Margarine (for Buttermilk Biscuit): Liquid and Hydrogenated Soybean Oil, Water, Salt, Vegetable Mono and Diglycerides, Soy Lecithin, Sodium Benzoate (A Preservative), Citric Acid, Natural and Artificial Flavor, Calcium Disodium EDTA Added to Protect Flavor, Beta Carotene (Color), Vitamin A Palmitate Added. CONTAINS: Soybean."
  - "Small American Cheese: Cultured milk and skim milk, water, cream, sodium citrate, salt, sodium phosphate, sorbic acid (preservative), citric acid, artificial color 4, acetic acid, enzymes, lecithin."
  - "Egg: Fresh USDA grade AA ex-large whole shell egg"
  - "Bun Oil: Soybean oil, soy lecithin, natural & artificial flavor, TBHQ added to protect flavor, beta carotene (color), dimethylpolysiloxane, an anti-foaming agent added."
  - "Special Seasoning: Salt (yellow prussiate of soda added) and pepper."
- **Cross-contact warning:** as §2.
- **⚠️ ANOMALY (flagged, §9.1):** the item is named "Egg and Cheese Biscuit", yet the displayed base build ("What's On It") lists **no egg** — only biscuit and cheese — while an Egg entry **is** present in the ingredients, Egg **is** in the allergens, and the displayed option values are arithmetically consistent with an egg being counted (biscuit 330 Cal + cheese 45 Cal = 375 Cal vs the item's 465 Cal; a Fried Egg add-on is shown at $0.95 / 90 Cal, and 375 + 90 = 465). The arithmetic is an observation from displayed option values, not a source statement: the build list, ingredients/allergens, and nutrition do not agree about the egg. Recorded unresolved; nothing corrected.

## 4. Breakfast Burger — VERIFIED

- **Category tile:** "Breakfast Burger" — price not displayed · calories not displayed.
- **Item page heading:** "Breakfast Burger"
- **Item page price/calories:** **$5.89 | 670 Cal**
- **Availability:** listed in the Breakfast category at Store #111 on 2026-11-22.
- **Meal dialog:** appeared; the item-only option "Breakfast Burger Only" was selected.
- **Description:** none shown.
- **What's On It (base build as displayed):** Small Bun (4"), Small Beef Patty (4") (1), Egg (1), Hash Browns (3), American Cheese (1), Bacon Slices (2), Creamy Pepper (Regular). "Your Item includes: Ice (Regular)" (page artifact, as seen in earlier phases).
- **Customization headings:** BREAD: · BEEF (EXTRA ITEMS ADD $): · EGG (EXTRA ITEMS ADD $): · HASH BROWN STICKS: · CHEESE (ADD $): · POPULAR ADD-ONS (ADD $): · RANCHERO (ADD $): · SIGNATURE SAUCES (CURRENTLY AVAILABLE):
- **Nutrition — summary header:** Total Calories 670 · Total Fat (g) 38 · Total Carbs (g) 51
- **Nutrition — detail:** Weight (g) 238 · Calories 670 · Calories from Fat 340 · Saturated Fat (g) 11 · Trans Fat (g) 0 · **Cholesterol (g) 255** · Sodium (mg) 1540 · Dietary Fiber (g) 2 · Protein (g) 28 · Sugars (g) 6
- **Allergens:** Wheat, Soy, Gluten, Sesame, Egg, Milk
- **Ingredients (verbatim):**
  - "Small White Bun: Unbleached enriched flour (wheat flour, malted barley flour, niacin, reduced iron, thiamin mononitrate, riboflavin, folic acid),water, high fructose corn syrup, yeast, soybean oil, contains 2% or less of each of the following: wheat gluten, salt, dough conditioners (contains one or more of the following: sodium stearoyl lactylate, calcium stearoyl lactylate, monoglycerides, mono- and diglycerides, distilled monoglycerides, calcium peroxide, calcium iodate, datem, ethoxylated mono- and diglycerides, enzymes, ascorbic acid) , monocalcium phosphate, sesame flour, soy lecithin, calcium propionate (to retard spoilage) / Contains: wheat, soy, sesame / Contains a bioengineered food ingredient"
  - "Beef Patty, Small: USDA inspected 100% ground beef."
  - "Bun Oil: Soybean oil, soy lecithin, natural & artificial flavor, TBHQ added to protect flavor, beta carotene (color), dimethylpolysiloxane, an anti-foaming agent added. Contains: soybean. Creamy Pepper Sauce: Soybean Oil, Water, Distilled Vinegar, High Fructose Corn Syrup, Egg Yolks, Buttermilk Powder, Salt, Food Starch-Modified, Minced Onion, Dried Guajillo Chiles, Spice, Monosodium Glutamate, Phosphoric Acid, Dried Garlic, Xanthan Gum, Lemon Juice Concentrate, Potassium Sorbate and Sodium Benzoate (Preservatives), Chipotle Chili Paste, Dried Parsley, Natural Flavor, Calcium Disodium EDTA to protect flavor. Allergens: Egg, Milk." — **one run-together paragraph as displayed (see §9.2).**
  - "Bacon: Bacon cured with Water, Salt, Sugar, Natural Smoke Flavor, Sodium Phosphates, Sodium Erythorbate, Sodium Nitrite."
  - "Egg: Fresh USDA grade AA ex-large whole shell egg."
  - "Hash Brown: Soybean oil, soy lecithin, natural & artificial flavor, TBHQ added to protect flavor, beta carotene (color), dimethylpolysiloxane, an anti-foaming agent added. Contains: soybean." — **mislabelled entry; see §9.2.**
  - "Hash Brown Sticks: Potatoes, Soybean Oil, Salt, Dextrose, Disodium Dihydrogen Pyrophosphate (to Maintain Natural Color)."
  - "Small American Cheese: Cultured milk and skim milk, water, cream, sodium citrate, salt, sodium phosphate, sorbic acid (preservative), citric acid, artificial color, acetic acid, enzymes, lecithin."
  - "Special Seasoning: Salt and Pepper."
- **Cross-contact warning:** as §2.
- **⚠️ ANOMALIES (flagged, §9.2):** the "Hash Brown" bun-oil mislabel repeats here (second item after Breakfast on a Bun); Bun Oil and Creamy Pepper Sauce run together in one paragraph, and this Creamy Pepper text is yet another wording variant (cf. Phase 3E §5.3 pattern); bun punctuation defects as displayed.

## 5. Pancakes — VERIFIED (standalone item)

- **Category tile:** "Pancakes" — price not displayed · calories not displayed. (A separate "Pancake Platter" tile also exists in the category; "Pancakes" is its own standalone item — the advance concern that it might exist only as a platter is **resolved: it does not**.)
- **Item page heading:** "Pancakes"
- **Item page price/calories:** **$3.29 | 630 Cal**
- **Availability:** listed in the Breakfast category at Store #111 on 2026-11-22.
- **Meal dialog:** none appeared — the item page loaded directly.
- **Description:** none shown.
- **What's On It:** Pancakes. "Your Item includes: You can choose a side and drink later."
- **Customization headings:** PANCAKES (COMES WITH 3): — option shown: "Pancakes — No extra charge, 630 Cal".
- **Nutrition — summary header:** Total Calories 630 · Total Fat (g) 17 · Total Carbs (g) 108
- **Nutrition — detail:** Weight (g) 264 · Calories 630 · Calories from Fat 150 · Saturated Fat (g) 6 · Trans Fat (g) 0 · **Cholesterol (g) 0** · Sodium (mg) 1350 · Dietary Fiber (g) 3 · Protein (g) 9 · Sugars (g) 36
- **Allergens:** Egg, Milk, Wheat, Soy, Gluten
- **Ingredients (verbatim):**
  - "Pancakes: Enriched bleached flour (wheat flour, niacin, reduced iron, thiamin mononitrate, riboflavin, folic acid), sugar, soy flour, dextrose, whey, palm oil. Contains less than 2% of: sodium bicarbonate, sodium acid pyrophosphate, salt, corn syrup solids, monocalcium phosphate, egg white, sodium caseinate, dipotassium phosphate, monoglycerides. (Note: Whataburger Pancake Mix is reconstituted with water)."
  - "Sunglow Butter Blend : Vegetable oil blend (soybean oil and palm oil), skim milk, butter (cream, salt), contains less than 2% of natural flavor, vitamin A palmitate added, beta carotene (color), soy lecithin, salt. Contains milk and soy."
  - "Pancake Syrup: Corn syrup, high fructose corn syrup, water, artificial maple flavor, potassium sorbate as preservative, caramel color, citric acid"
- **Cross-contact warning:** as §2.
- **Flag (see §9.3):** cholesterol displayed as 0 although Egg is an allergen and "egg white" appears in the mix ingredients — recorded exactly as shown; §8 shows the 2021 PDF likewise lists 0 for its pancakes entry, so the figure is consistent with the historical official document.

## 6. Hash Brown Sticks — VERIFIED (standalone item)

- **Category tile:** "Hash Brown Sticks" — price not displayed · calories not displayed.
- **Item page heading:** "Hash Brown Sticks"
- **Item page price/calories:** **$1.99 | 190 Cal**
- **Availability:** listed in the Breakfast category at Store #111 on 2026-11-22 — a standalone side, not only a component of other items (the advance concern is resolved).
- **Meal dialog:** none appeared — the item page loaded directly.
- **Description:** none shown.
- **What's On It:** Hash Brown Sticks. "Your Item includes: You can choose a side and drink later."
- **Customization headings:** HASH BROWN STICKS (COMES WITH 4): — option shown: "Hash Brown Sticks — $1.99, 190 Cal" · DIPPING SAUCES (ADD $): · EXTRAS:
- **Nutrition — summary header:** Total Calories 190 · Total Fat (g) 11 · Total Carbs (g) 21
- **Nutrition — detail:** Weight (g) 60 · Calories 190 · Calories from Fat 100 · Saturated Fat (g) 1 · Trans Fat (g) 0 · **Cholesterol (g) 0** · Sodium (mg) 500 · Dietary Fiber (g) 2 · Protein (g) 2 · Sugars (g) 0
- **Allergens:** Soy (the only allergen listed)
- **Ingredients (verbatim):** "Hash Brown Sticks: Potatoes, Soybean Oil, Salt, Dextrose, Disodium Dihydrogen Pyrophosphate (to Maintain Natural Color)."
- **Cross-contact warning:** as §2.
- **Note:** this clean, correct entry is the reference contrast for the mislabelled "Hash Brown" (bun-oil contents) entries found on Breakfast on a Bun (3D) and the Breakfast Burger (§4).

## 7. Biscuit and Gravy — VERIFIED

- **Category tile:** "Biscuit and Gravy" — price not displayed · calories not displayed.
- **Official name:** exactly **"Biscuit and Gravy"** — the alternative "Buttermilk Biscuit & Gravy" was not shown anywhere on the site (that name exists only as the 2021 PDF's entry title; see §8). The project data name matches the official name.
- **Item page heading:** "Biscuit and Gravy"
- **Item page price/calories:** **$3.39 | 510 Cal**
- **Availability:** listed in the Breakfast category at Store #111 on 2026-11-22.
- **Meal dialog:** appeared; the item-only option "Biscuit and Gravy Only" was selected.
- **Description:** none shown.
- **What's On It (base build as displayed):** Buttermilk Biscuit, Cream Gravy with Sausage (1). "Your Item includes: Ice (Regular)" (page artifact, as before).
- **Customization headings:** BREAD (CHOOSE ONE): · EGGS (ADD $): · CHEESE (EXTRA ADD $): · POPULAR ADD-ONS (ADD $): · SIGNATURE SAUCES (CURRENTLY AVAILABLE):
- **Nutrition — summary header:** Total Calories 510 · Total Fat (g) 32 · Total Carbs (g) 48
- **Nutrition — detail:** Weight (g) 259 · Calories 510 · Calories from Fat 290 · Saturated Fat (g) 15 · Trans Fat (g) 0 · **Cholesterol (g) 15** · Sodium (mg) 1550 · Dietary Fiber (g) 1 · Protein (g) 9 · Sugars (g) 5
- **Allergens:** Milk, Wheat, Soy, Gluten
- **Ingredients (verbatim):**
  - "Buttermilk Biscuit: Enriched Bleached Wheat Flour (Wheat Flour, Malted Barley Flour, Niacin, Reduced Iron, Thiamine Mononitrate, Riboflavin, Folic Acid), Buttermilk (Cultured Low Fat Milk, Food Starch, Salt, Sodium Citrate, Carob Bean Gum, Carrageenan, Vitamin A Palmitate, Vitamin D3), Palm Oil, Biscuit Concentrate (Leavening [Sodium Bicarbonate, Sodium Acid Pyrophosphate, Sodium Aluminum Phosphate], Salt, Sugar, Dextrose, Bleached Enriched Flour [Wheat Flour, Niacin, Iron, Thiamine Mononitrate, Riboflavin, Folic Acid], Calcium Propionate, Calcium Sulfate, Soybean and /or Cottonseed Oil, Guar Gum), Soybean Oil, Artificial Butter Flavor, Potassium Sorbate, Ascorbic Acid. CONTAINS: Milk, Wheat."
  - "Liquid Margarine (for Buttermilk Biscuit): Liquid and **Partially Hydrogenated** Soybean Oil, Water, Salt, Vegetable Mono and Diglycerides, Soy Lecithin, Sodium Benzoate (A Preservative), Citric Acid, Natural and Artificial Flavor, Calcium Disodium EDTA Added to Protect Flavor, Beta Carotene (Color), Vitamin A Palmitate Added. CONTAINS: Soybean." — wording variant flagged in §9.4 ("Partially Hydrogenated" here vs "Hydrogenated" in the same entry on the Egg and Cheese Biscuit, §3).
  - "Peppered Gravy Mix: Enriched Bleached Flour (Wheat Flour, Niacin, Reduced Iron, Thiamin Mononitrate, Riboflavin, Folic Acid), Palm Oil, Corn Syrup Solids, Food Starch-Modified, Salt. Contains less than 2% of: Black Pepper, Sodium Caseinate, Color Added, Dipotassium Phosphate, Monoglycerides, and Soy Lecithin. CONTAINS: Wheat, Milk. May also contain Soy and Egg. Note: Reconstituted and prepared with water."
  - "Pork Sausage Crumbles: Pork, Water, Seasoning (Salt, Spices, Monosodium Glutamate, Sugar, Yeast Extract, Caramel Color, Natural Flavors, Soy Lecithin)."
- **Cross-contact warning:** as §2.

## 8. Historical cross-reference — 2021 official PDF (supplementary, historical only)

The March 29, 2021 PDF (inspected directly in Phase 3E) contains related entries. These are **historical values, never current**, shown only to continue the Phase 3E reconciliation pattern. PDF column order: Calories · Fat Cal · Fat · Sat · Trans · Chol (mg) · Sodium · Carbs · Fiber · Sugar · Protein.

| Item (this phase) | PDF entry | Comparison |
|---|---|---|
| Egg and Cheese Biscuit (465 Cal, chol 220) | "Buttermilk Biscuit with Egg & Cheese" — 440 · 240 · 27 · 14 · 0 · **220** · 1000 · 35 · 1 · 3 · 14 | **Historical difference (6 fields):** calories 440→465; calories from fat 240→260; total fat 27→29; sodium 1000→1020; carbohydrates 35→34; protein 14→16. **Identical (5 fields):** saturated fat 14; trans fat 0; cholesterol 220; fiber 1; sugar 3. Name differs from the current item name. |
| Breakfast Burger (670 Cal, chol 255) | **No entry** | Item not present in the 2021 PDF — consistent with a post-2021 menu addition; no historical comparison possible. |
| Pancakes (630 Cal, chol 0) | "Pancakes with syrup & margarine" — 630 · 150 · 17 · 5 · 0 · **0** · 1350 · 108 · 3 · 33 · 9 | Near-identical: only sat fat (5→6) and sugar (33→36) differ. Cholesterol 0 in both — the current 0 is the long-standing official figure (see §9.3). |
| Hash Brown Sticks (190 Cal, chol 0) | "Hashbrowns" — 190 · 100 · 11 · 1.5 · 0 · **0** · 500 · 21 · 2 · 0 · 2 | Near-identical: only sat fat (1.5→1) differs. |
| Biscuit and Gravy (510 Cal, chol 15) | "#26 Buttermilk Biscuit & Gravy" — 490 · 270 · 30 · 14 · 0 · **15** · 1530 · 49 · 1 · 5 · 8 | **Historical difference (7 fields):** calories 490→510; calories from fat 270→290; total fat 30→32; saturated fat 14→15; sodium 1530→1550; carbohydrates 49→48; protein 8→9. **Identical (4 fields):** trans fat 0; cholesterol 15; fiber 1; sugar 5. PDF title differs from the current official name. |

**Cholesterol pattern holds:** in every comparable case the current value equals the PDF's milligram value (220, 0, 0, 15), while the current dialog labels the unit "(g)" against the PDF's "(mg)" — the same unresolved label conflict documented in Phase 3E §4.1. No value was converted or corrected.

## 9. Source anomalies and conflicts (summary)

1. **Egg and Cheese Biscuit — the missing egg (§3).** Name, ingredients, and allergens all include egg; the displayed base build does not; displayed option arithmetic suggests the nutrition counts one. The three parts of the same official item page disagree. Unresolved at source; recorded, not corrected.
2. **Breakfast Burger — repeated "Hash Brown" mislabel + run-together paragraph (§4).** The bun-oil text under a "Hash Brown" label now appears on **two** items (Breakfast on a Bun in 3D, Breakfast Burger here), alongside the correct "Hash Brown Sticks" entry on the same page — a systematic template defect, not a one-off. Its Creamy Pepper Sauce text is a further wording variant of the same component (joining the variants catalogued in Phase 3E §5), and it is typeset run together with the Bun Oil entry in a single paragraph.
3. **Pancakes — cholesterol 0 with egg present (§5).** Displayed as 0 despite Egg allergen and egg white in the mix. The 2021 PDF also lists 0, so this is a long-standing official figure, flagged for the label/record only — the same "(g)" unit caveat applies.
4. **Biscuit and Gravy — margarine wording variant (§7).** "Liquid and Partially Hydrogenated Soybean Oil" here vs "Liquid and Hydrogenated Soybean Oil" in the same named entry on the Egg and Cheese Biscuit verified minutes earlier — identical components with different ingredient statements across items, the recurring pattern from Phases 3C/3E.
5. **Cholesterol "(g)" label (all five).** As Phases 3A–3E; values corroborated by the 2021 PDF (§8), label unresolved.
6. **Category contents vs project data.** The official category lists 19 items; the project data holds 10, all now verified (Phases 3D + 3F). The 9 additional official items (§1) are recorded by name only — adding them is a future data decision, not part of this phase.
7. **Workflow notes (for the record):** breakfast tiles intermittently fail to render when re-entering the category in the same tab (fresh tab per item used, as in 3D); Egg and Cheese Biscuit's page sat on a spinner ~60 s before rendering; three of the five items show no meal dialog and load directly (Egg and Cheese Biscuit, Pancakes, Hash Brown Sticks), two show it (Breakfast Burger, Biscuit and Gravy — item-only option chosen in both).

## 10. Files changed in this phase

- **Created:** `docs/verification/phase-3f-remaining-breakfast.md` (this file).
- **Nothing else.** No changes to `lib/menu-data.ts`, application code, pages, components, public content, earlier verification reports, or v2. No menu data was published anywhere.

**Breakfast verification is now complete for all 10 breakfast items in the project data (5 in Phase 3D + 5 here), all at Store #111 on the official US site. Research complete. Awaiting approval before any further phase.**
