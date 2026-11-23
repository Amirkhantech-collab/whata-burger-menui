# Phase 3G — Chicken Batch 2: Official Verification (4 items) + Whatachick'n Sandwich Mapping Investigation

- **Phase:** 3G Batch 2 — Chicken category, item-level verification (documentation-only research)
- **Verification date:** November 22, 2026
- **Store:** Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412, USA (location header: "Selected Location Airline & S Padre Island")
- **Target market:** United States — official site `whataburger.com`, prices in USD as displayed ($ symbol only; no currency code shown).
- **Source path (every item):** `whataburger.com/locations/111/menu` → Chicken category (`/locations/111/menu/categories/chicken-2`, heading "Chicken", "View all 13") → item tile → "Choose Your Meal" dialog (item-only option chosen) → item page → "Show Nutrition" → "Nutrition & Allergen Information" → Ingredients. No `?unitnum=` link; no recipe URL deep-linked or reloaded; no sign-in, cart, order, or payment. Read-only.
- **Batch order (as approved):** 1. Whatachick'n Bites 9 pcs · 2. Signature Whatachick'n · 3. Premium Whatachick'n · 4. Buffalo Ranch Chicken Strip Sandwich Jr. **All four VERIFIED.**
- **Historical reference:** March 29, 2021 official nutrition PDF (inspected directly in Phase 3E) — §5, historical only, never current.
- **Mapping investigation:** §6 examines the unverified project entry "Whatachick'n Sandwich" against the Signature and Premium records. **Nothing was mapped, renamed, merged, or deleted** — evidence and recommendation are presented separately, per instructions.

## Standing observations (all four items)

- **Category tiles:** name only — price and calories **not displayed** on any tile; recorded per item as "not displayed", never inferred from item pages.
- **Cholesterol unit:** every dialog labels the row **"Cholesterol (g)"** — recorded exactly as displayed, never converted (Phase 3E label conflict, unresolved at source).
- **Total fat / total carbs** appear only in the summary header; no separate detail rows.
- **No description text** on any of the four item pages.
- **Cross-contact warning (identical in all four dialogs, verbatim):** "Whataburger does not operate allergen-free kitchens or restaurants. Our foods are prepared in restaurants and supplied from facilities that use shared equipment and processing lines, and as a result, menu items may contain or come into contact with major food allergens through cross-contact, even when not intentionally added."
- **Footer notes (all four):** "2,000 Calories a day is used for general nutrition advice, but calorie needs vary." · "Additional nutrition information available upon request."
- **Field statuses:** all fields below are `verified` (item page + dialog, Store #111, 2026-11-22) except where flagged in §7. Tile price/calories: `unavailable-from-accessible-source`.
- **Workflow note:** after the first item, re-entering the Chicken category in the same tab showed only the heading under a grey overlay (no tiles after 60+ seconds); a fresh tab rendered the tiles normally — the known behaviour, handled the standard way.

## 1. Whatachick'n Bites 9 pcs — VERIFIED

- **Category tile:** "Whatachick'n® Bites 9 pcs" — price not displayed · calories not displayed.
- **Item page heading:** "Whatachick'n® Bites 9 pcs"
- **Item page price/calories:** **$8.99 | 600 Cal**
- **Meal dialog:** appeared; "Whatachick'n® Bites 9 pcs Only" chosen.
- **What's On It:** Gravy (1) — default dip included in the displayed base configuration. "Your Item includes: You can choose a side and drink later."
- **Customization headings:** BREAD: (Texas Toast option, $0.45 extra, 110 Cal — unchecked) · DIPPING SAUCE (EXTRAS ON NEXT SCREEN): — default "Gravy — No extra charge, 60 Cal" (checked); other displayed options: Honey BBQ 90 Cal, Creamy Pepper 240 Cal, Honey Butter Sauce 220 Cal, Jalapeno Ranch 280 Cal, Buffalo Sauce 30 Cal, Ranch Dressing 240 Cal, Honey Mustard Dressing 200 Cal, "No Dipping Sauce — No extra charge, 200 Cal".
- **Nutrition — summary:** Total Calories 600 · Total Fat (g) 30 · Total Carbs (g) 44
- **Nutrition — detail:** Weight (g) 337 · Calories 600 · Calories from Fat 300 · Saturated Fat (g) 6 · Trans Fat (g) 0 · **Cholesterol (g) 90** · Sodium (mg) 1580 · Dietary Fiber (g) 3 · Protein (g) 45 · Sugars (g) 2
- **Allergens:** Egg, Milk, Wheat, Soy, Gluten
- **Ingredients (verbatim):**
  - "Whatachick'n® Chicken Bites: Breaded boneless skinless chicken tender chunks containing up to 15% of a solution of water, seasoning [salt, modified corn starch, garlic powder, onion powder, disodium inosinate and disodium guanylate, spice extractives (including extractives of celery seed), silicon dioxide], modified corn starch, whey protein concentrate and sodium phosphates. Breaded and predusted with: wheat flour, modified corn starch, nonfat dry milk, salt, leavening [(sodium aluminum phosphate, acidic), sodium bicarbonate], citric acid, onion powder, garlic powder, spice, soybean oil. Battered with: water, wheat flour, modified corn starch, nonfat dry milk, salt, leavening [(sodium aluminum phosphate, acidic), sodium bicarbonate], citric acid, onion powder, garlic powder, spice, soybean oil. Breading set in vegetable oil. (Note: Menu items that are deep-fried may come in contact with other products that contain gluten, wheat, dairy, egg, soybean, fish, or animal products.)" — the same shared Bites entry as the 6 pcs and the WhataWings (Batch 1).
  - "Cream Gravy: Enriched bleached flour (wheat flour, niacin, reduced iron, thiamin mononitrate, riboflavin, folic acid), palm oil, corn syrup solids, food starch-modified, salt, contains less than 2% of: black pepper, sodium caseinate, color added, dipotassium phosphate, monoglycerides, soy lecithin. (Note: Reconstituted with water)."
- **Cross-contact warning:** as standing observations.
- **Flag:** "No Dipping Sauce — 200 Cal" recurs (§7.3). Size comparison with the verified 6 pcs (Batch 1): 9 pcs $8.99 / 600 Cal / 337 g / protein 45 g vs 6 pcs $6.19 / 420 Cal / 253 g / protein 30 g.

## 2. Signature Whatachick'n — VERIFIED

- **Category tile:** "Signature Whatachick'n" — price not displayed · calories not displayed.
- **Item page heading:** "Signature Whatachick'n" (sub-line "Sandwich")
- **Item page price/calories:** **$4.99 | 510 Cal**
- **Meal dialog:** appeared; "Sandwich" chosen (Whatameal option: "Comes with Medium Fries and a Medium Drink").
- **What's On It (base build):** Potato Bun, Chicken Filet (1), Pickles (Regular). "Your Item includes: You can choose a side and drink later."
  - **Base sauce: NONE** — no sauce is checked in SIGNATURE SAUCES and no dipping sauce is selected. (Contrast Batch 1: Grilled Chicken Sandwich's base is WhataSauce®; Spicy's base is Mayonnaise.)
  - **Lettuce and tomato are NOT in the base build** (both unchecked options); pickles are.
  - Displayed component values: Potato Bun 240 Cal + Chicken Filet 270 Cal = 510 Cal, matching the item total.
- **Customization headings:** BREAD: (Potato Bun checked, 240 Cal; Small Bun (4") 170 Cal; Texas Toast 230 Cal; No Bun 0 Cal) · CHICKEN: (Chicken Filet checked, 270 Cal — only option) · CHEESE (ADD $): (none selected) · POPULAR ADD-ONS (ADD $): (none selected) · TOPPINGS: (Pickles checked; Tomato 5 Cal, Leaf Lettuce 0 Cal, Diced Onions 10 Cal, Grilled Onions 20 Cal — unchecked) · SIGNATURE SAUCES (CURRENTLY AVAILABLE): (Blaze 50, WhataSauce® 30, Mustard 5, Mayonnaise 25, Ketchup 15, Honey BBQ 15, Creamy Pepper 15, Buffalo 0, Ranch Dressing 60, Sweet & Spicy 40 — **none checked**) · DIPPING SAUCE (EXTRAS ON NEXT SCREEN): (none selected)
- **Nutrition — summary:** Total Calories 510 · Total Fat (g) 14 · Total Carbs (g) 65
- **Nutrition — detail:** Weight (g) 251 · Calories 510 · Calories from Fat 130 · Saturated Fat (g) 4 · Trans Fat (g) 0 · **Cholesterol (g) 70** · Sodium (mg) 1860 · Dietary Fiber (g) 3 · Protein (g) 33 · Sugars (g) 10
- **Allergens:** Wheat, Soy (only two; recorded as displayed)
- **Ingredients (verbatim):**
  - "4\" Whataburger Split Top Brioche, SL, 8/12ct (UnbleachedEnriched Flour (Wheat Flour, Malted Barley Flour, Niacin, Iron, Thiamin Mononitrate, Riboflavin, Folic Acid), Glaze (Sunflower and/or Canola Oil, Pea Protein,Dextrose, Maltodextrins, Corn Starch), Spices (Turmeric and Paprika), Wheat Flour, Calcium Propionate (Preservative), Natural Artificial Flavors, Sunflower Lecithin,Sodium Alginate, Wheat Starch, Wheat Protein Isolate, Salt, Potato Flakes, Oat Flour, Palm Oil, Soybean Oil, Wheat Gluten, High Fructose Corn Syrup, Sugar, Yeast,Water, Enzymes, Ascorbic Acid)" — **headed "Split Top Brioche" although What's On It says "Potato Bun" (§7.1)**; spacing defects and "Natural Artificial Flavors" as displayed.
  - "Bun Oil: Liquid and hydrogenated soybean oil, soy lecithin, natural & artificial flavor, TBHQ added to protect flavor, beta carotene (color), dimethylpolysiloxane, an anti-foaming agent added."
  - "Uncooked Breaded Boneless Skinless Chicken Breast Fillets Without Rib Meat 28%" — **the entire chicken ingredient entry: a product line with no composition after it (§7.2).**
  - "Pickles: Sliced cucumbers, water, vinegar, salt, alum, calcium chloride, natural flavoring, sodium benzoate and potassium sorbate (preservatives), oleoresin turmeric & yellow #5 (colors), polysorbate 80 (emulsifier)."
- **Cross-contact warning:** as standing observations.
- **Note:** nothing on the page explains what "Signature" means; the word appears only in the item name and the "SIGNATURE SAUCES" group heading.

## 3. Premium Whatachick'n — VERIFIED

- **Category tile:** "Premium Whatachick'n" — price not displayed · calories not displayed.
- **Item page heading:** "Premium Whatachick'n" (sub-line "Sandwich")
- **Item page price/calories:** **$5.39 | 515 Cal**
- **Meal dialog:** appeared; "Sandwich" chosen.
- **What's On It (base build):** Potato Bun, Chicken Filet (1), Tomato (Regular), Leaf Lettuce (Regular), Pickles (Regular). "Your Item includes: You can choose a side and drink later."
  - **Base sauce: NONE** (no sauce checked), as with Signature.
  - **Lettuce, tomato, AND pickles are all in the base build.**
  - Displayed component values: 240 (bun) + 270 (filet) + 5 (tomato) = 515 Cal, matching the item total.
- **Customization headings:** identical to Signature's (BREAD: · CHICKEN: · CHEESE (ADD $): · POPULAR ADD-ONS (ADD $): · TOPPINGS: · SIGNATURE SAUCES (CURRENTLY AVAILABLE): · DIPPING SAUCE (EXTRAS ON NEXT SCREEN):), with the same displayed option values; the only selection differences are Tomato, Leaf Lettuce, and Pickles checked in TOPPINGS.
- **Nutrition — summary:** Total Calories 515 · Total Fat (g) 14 · Total Carbs (g) 66
- **Nutrition — detail:** Weight (g) 288 · Calories 515 · Calories from Fat 130 · Saturated Fat (g) 4 · Trans Fat (g) 0 · **Cholesterol (g) 70** · Sodium (mg) 1860 · Dietary Fiber (g) 3 · Protein (g) 33 · Sugars (g) 10
- **Allergens:** Wheat, Soy (only two; recorded as displayed)
- **Ingredients (verbatim):** the Split Top Brioche entry and Bun Oil entry are identical to Signature's (§2, including all defects), then:
  - "Uncooked Breaded Boneless Skinless Chicken Breast Fillets Without Rib Meat 28%" — no composition (§7.2).
  - "Tomato: U.S. No. 1 tomatoes coated with vegetable-, petroleum-, beeswax-, and/or shellack-based wax or resin."
  - "Greenleaf Lettuce."
  - **No Pickles ingredient entry appears**, although Pickles (Regular) is in the base build — and Signature's list (§2) does include one (§7.2).
- **Cross-contact warning:** as standing observations.
- **Signature vs Premium (as displayed):** Premium is exactly Signature + Tomato (Regular) + Leaf Lettuce (Regular) in the base build — **+$0.40 and +5 Cal**. Same filet, same bun, same sauce state (none), near-identical nutrition (identical fat, sat fat, trans, cholesterol, sodium 1860, fiber, protein, sugars; carbs 65→66). Weight differs by +37 g (251→288) for the added tomato and lettuce. Nothing on the page explains what "Premium" means.

## 4. Buffalo Ranch Chicken Strip Sandwich Jr. — VERIFIED

- **Category tile:** "Buffalo Ranch Chicken Strip Sandwich Jr." — price not displayed · calories not displayed. (The tile link's accessible name spells it "…Sandwich Junior." with a trailing period; the dialog, heading, and recipe path use "Jr." — recorded as displayed.)
- **Item page heading:** "Buffalo Ranch Chicken Strip Sandwich Jr." (no sub-line)
- **Item page price/calories:** **$4.00 | 650 Cal**
- **Meal dialog:** appeared; "Buffalo Ranch Chicken Strip Sandwich Jr. Only" chosen (Whatameal option here: "Comes with Small Fries and a Small Drink" — Small, unlike the Medium on the adult sandwiches).
- **What's On It (base build):** Small Bun (4"), Chicken Strips, Monterey Jack Cheese (2 Slices), Ranch Dressing (Regular), Buffalo Sauce (Regular). "Your Item includes: You can choose a side and drink later."
  - Displayed component values: Small Bun 170 + Chicken Strips 330 + Monterey Jack 120 + Ranch Dressing 30 + Buffalo Sauce 0 = 650 Cal, matching the item total.
- **Customization headings:** BREAD: (Small Bun (4") checked, 170 Cal; Large Bun (5") 310; Potato Bun 240; Texas Toast 230; No Bun 0) · CHICKEN (COMES WITH 2 STRIPS): (Chicken Strips checked, 330 Cal — only option) · INCLUDED CHEESE (CHOOSE ONE): (Monterey Jack checked, 120 Cal; American Cheese 180 Cal; No Cheese) · POPULAR ADD-ONS (ADD $): (none selected) · TOPPINGS: (Tomato, Leaf Lettuce, Pickles, Diced Onions — all displayed at 0 Cal, none selected) · SIGNATURE SAUCES (CURRENTLY AVAILABLE): (Ranch Dressing checked "Regular" 30 Cal; Buffalo Sauce checked "Regular" 0 Cal; others unchecked). **No DIPPING SAUCE group exists on this page.**
- **Nutrition — summary:** Total Calories 650 · Total Fat (g) 35 · Total Carbs (g) 55
- **Nutrition — detail:** Weight (g) 209 · Calories 650 · Calories from Fat 310 · Saturated Fat (g) 10 · Trans Fat (g) 0 · **Cholesterol (g) 70** · Sodium (mg) 1850 · Dietary Fiber (g) 3 · Protein (g) 28 · Sugars (g) 6
- **Allergens:** Wheat, Soy, Gluten, Sesame, Milk, Egg (Sesame present here; it is absent from the Whatachick'n Strips 3 pcs allergen list in Batch 1)
- **Ingredients (verbatim):**
  - "Small White Bun: Unbleached enriched flour (wheat flour, malted barley flour, niacin, reduced iron, thiamin mononitrate, riboflavin, folic acid),water, high fructose corn syrup, yeast, soybean oil, contains 2% or less of each of the following: wheat gluten, salt, dough conditioners (contains one or more of the following: sodium stearoyl lactylate, calcium stearoyl lactylate, monoglycerides, mono- and diglycerides, distilled monoglycerides, calcium peroxide, calcium iodate, datem, ethoxylated mono- and diglycerides, enzymes, ascorbic acid) , monocalcium phosphate, sesame flour, soy lecithin, calcium propionate (to retard spoilage) Contains: wheat, soy, sesame Contains a bioengineered food ingredient" — headed "Small White Bun" although What's On It says "Small Bun (4")" (§7.1); spacing defects as displayed.
  - "Bun Oil: Liquid and hydrogenated soybean oil, soy lecithin, natural & artificial flavor, beta-carotene (color), TBHQ and citric acid added to protect flavor, dimethylpolysiloxane, an anti-foaming agent added." — the hyphenated "beta-carotene" + citric-acid wording variant (same variant as the Bacon Blaze's Bun Oil, Batch 1).
  - "Chicken Strips: Southern style chicken fritter strips. Containing up to 12% solution of water, isolated soy protein, salt, sodium phosphate. Battered & breaded with: bleached wheat flour, water, salt, leavening (sodium bicarbonate, sodium aluminum phosphate, monocalcium phosphate), spices, hydrogenated soybean oil, garlic powder, onion powder, natural flavor. Breading set in vegetable oil. (Note: Deep-fried in ZTF Whataburger liquid shortening. Menu items that are deep-fried may come in contact with other products that contain gluten, wheat, dairy, egg, soybean, fish, or animal products.)" — a differently-worded strips entry from the Batch 1 Strips item's "Whatachick'n® Chicken Strips:…" text for what is displayed as the same 330 Cal / 2-strip component family.
  - "Monterey Jack Cheese: Cultured milk and skim milk, water, cream, sodium citrate, salt, sodium phosphate, sorbic acid (preservative), lactic acid, enzymes, artificial color, soy lecithin."
  - "Buttermilk Ranch Dressing: Soybean oil, cultured buttermilk (nonfat milk solids, culture), water, egg yolks, distilled vinegar, contains less than 2% of: salt, sugar, sour cream powder (cultured cream, nonfat milk), parsley, monosodium glutamate, buttermilk powder, whey powder, food starch-modified, lactic acid, maltodextrin, dehydrated soy sauce (fermented soybeans, salt), mushroom powder, butter oil, mustard flour, citric acid, garlic powder, onion powder, xanthan gum, potassium sorbate (preservative), propylene glycol alginate, natural and artificial flavors, lemon juice concentrate, spices, calcium disodium EDTA (to protect flavor), dextrose, autolyzed yeast extract."
  - "Buffalo Sauce: Water, aged red cayenne pepper, distilled vinegar, salt, soybean oil, contains less than 2% of: food starch-modified, garlic*, xanthan gum, paprika, sodium benzoate and potassium sorbate (as preservatives), natural and artificial flavor (includes milk), calcium disodium EDTA (to protect flavor). *Dehydrated."
- **Cross-contact warning:** as standing observations.
- **Flags:** serving weight 209 g reads light for a 650 Cal two-strip sandwich (Signature: 251 g at 510 Cal) — recorded as displayed, noted as an observation (§7.4). All four TOPPINGS options display 0 Cal here, while Tomato shows 5 Cal and Diced Onions 10 Cal on the Signature/Premium pages (§7.3).

## 5. Historical cross-reference — 2021 official PDF (supplementary, historical only)

PDF column order: Calories · Fat Cal · Fat · Sat · Trans · Chol (mg) · Sodium · Carbs · Fiber · Sugar · Protein. Historical values are never current.

| Item | PDF entry | Comparison |
|---|---|---|
| Bites 9 pcs (600, chol 90) | "#15 Whatachick'n® Bites (9)" — 580 · 250 · 28 · 4 · 0 · **110** · 1160 · 37 · 3 · 1 · 45 | **Historical difference (8 fields), with the gravy configuration caveat:** calories 580→600; fat cal 250→300; fat 28→30; sat 4→6; cholesterol 110→90; sodium 1160→1580; carbs 37→44; sugar 1→2. **Identical (3):** trans 0; fiber 3; protein 45. Caveat as in Batch 1: today's base includes the default Gravy dip (60 Cal per option values); 580 + 60 = 640 ≠ 600, so the dip does not reconcile the gap. Cholesterol differs from the PDF for the second time (after Bites 6 pcs, 75→60). |
| Signature Whatachick'n | **No entry under this name** | See §6 (mapping investigation) — the 2021 #10 Whatachick'n Sandwich rows are the relevant historical entries, and neither is treated as this item's history. |
| Premium Whatachick'n | **No entry under this name** | See §6. |
| Buffalo Ranch Chicken Strip Sandwich Jr. (650, chol 70) | "Jr. Buffalo Ranch Chicken Strip Sandwich†" — 660 · 310 · 35 · 10 · 0 · **70** · 2040 · 56 · 3 · 6 · 28 | **Historical difference (3 fields):** calories 660→650; sodium 2040→1850; carbs 56→55. **Identical (8):** fat cal 310; fat 35; sat 10; trans 0; cholesterol 70; fiber 3; sugar 6; protein 28. One of the closest historical matches in any batch. (The PDF's full-size Buffalo Ranch row — 990 Cal, sodium 2790 — is a different configuration and was not used.) |

**Cholesterol pattern:** "(g)" label on all four again. Values: Bites 9 differs from the PDF (110→90); Buffalo Ranch Jr. matches exactly (70); Signature/Premium have no same-name PDF basis. Label conflict unresolved (Phase 3E §4.1); nothing converted or corrected.

## 6. Mapping investigation — project entry "Whatachick'n Sandwich" vs Signature / Premium

**The project entry (from `lib/menu-data.ts`, unchanged):** name "Whatachick'n Sandwich"; description "Crispy chicken filet sandwich with lettuce and tomato."; availability "All-day menu."; **no verified fields** (price, calories, protein, sodium, allergens all null; `awaiting-verification`; last checked 2026-10-17 against a non-official default source).

### Evidence

1. **The historical product (2021 PDF):** "#10 Whatachick'n® Sandwich" existed in two sauce-defined variants — *with Whatasauce™* (540 Cal · chol 80 · sodium 960 · protein 32) and *with Mayonnaise* (580 Cal · chol 80 · sodium 900 · protein 32). A sauce was constitutive of the historical item: there was no sauceless #10.
2. **Signature Whatachick'n today:** filet + pickles on a bun, **no sauce, no lettuce, no tomato** — $4.99 / 510 Cal / sodium 1860 / protein 33. Its build contradicts the project description on lettuce and tomato (both absent), and its sodium (1860) is roughly double either 2021 variant (960/900).
3. **Premium Whatachick'n today:** filet + tomato + lettuce + pickles, **no sauce** — $5.39 / 515 Cal / sodium 1860 / protein 33. Its build **matches the project description's "with lettuce and tomato"** (and adds pickles, which the description doesn't mention), but it has no sauce, and its sodium (1860) likewise matches neither 2021 variant.
4. **Neither current item reproduces either historical variant:** both 2021 variants were defined by their sauce; both 2026 items are sauceless by default. Calories also match neither variant (510/515 vs 540/580), and the sodium gap is large and unexplained by any displayed component.
5. **What Signature and Premium demonstrably are:** a two-tier line built on one identical filet (270 Cal) and one identical bun (240 Cal), differing only by tomato + lettuce, $0.40 and 5 Cal apart, with no on-page explanation of either name. They occupy the plain chicken-sandwich slot the #10 once held, but the official source nowhere states that either is the #10 renamed, and their displayed builds and nutrition do not establish it.

### Conclusion (evidence only)

**Demonstrable equivalence is NOT established for either item.** Premium is the closer relative of the project entry (it alone carries the lettuce and tomato the project description names), but "closer" is not equivalence: the missing sauce and the sodium discontinuity (1860 vs 960/900) stand against it, and Signature fails the description outright. Treating either as the same product as the historical #10 — or renaming the project entry after either — would assert something the official evidence does not show.

### Recommendation (separate from the evidence; no action taken)

In a future **data** phase (not this research phase), the clean treatment is:
- Add **Signature Whatachick'n** and **Premium Whatachick'n** as two new entries carrying this phase's verified data.
- Keep the legacy **"Whatachick'n Sandwich"** entry explicitly marked as a historical/unverified name (or retire it in that same data phase) — do **not** attach either new item's figures to it, and do not rename it to Premium despite the build resemblance.

This recommendation is recorded here only; `lib/menu-data.ts` was not modified.

## 7. Source anomalies and conflicts (summary)

1. **"Potato Bun" build vs "Split Top Brioche" entry (§2, §3) + "Small White Bun" (§4).** The bun-name mismatch pattern from Batch 1 repeats on all three sandwiches in this batch: the build list's bun name never matches the bun ingredient entry's heading.
2. **Incomplete and inconsistent ingredient lists (§2, §3).** Both Whatachick'n sandwiches' chicken entry is a bare product line ("Uncooked Breaded Boneless Skinless Chicken Breast Fillets Without Rib Meat 28%") with **no composition** — the ingredient record for the main component is effectively empty at source. Premium additionally lacks a Pickles entry although pickles are in its build (Signature has one) — the recurring build↔ingredients disagreement, in both directions, across batches.
3. **Option-value inconsistencies across pages (§1–§4).** WhataSauce® displays 30 Cal on the Signature/Premium pages but 60 Cal on the Grilled and Bacon Blaze pages (Batch 1); Ranch Dressing displays 30 Cal on the Buffalo Ranch Jr. page but 60 Cal on Signature/Premium/Bacon Blaze; Buffalo Sauce displays 0 Cal on Buffalo Ranch Jr. but 30 Cal in the Bites dip list; all TOPPINGS display 0 Cal on the Jr. page but Tomato 5 / Diced Onions 10 on Signature/Premium. And "No Dipping Sauce — 200 Cal" recurs on Bites 9, Signature, and Premium (the Batch 1 QC framing applies: an observed interface inconsistency, not a proven nutrition-data defect; the dialog totals are unaffected). All values recorded exactly as displayed, per page.
4. **Buffalo Ranch Jr. serving weight (§4).** 209 g as displayed reads light for its 650 Cal build beside Signature's 251 g at 510 Cal — recorded as an observation only; the value is preserved, not corrected (compare the Spicy Chicken Sandwich's flagged 143 g in Batch 1).
5. **Cholesterol "(g)" label (all four).** As all previous phases; see §5 for values (one match, one genuine difference, two with no same-name historical basis).
6. **Name-form inconsistencies.** "Jr." (tile, dialog, heading) vs "Junior." (tile link text); "Leaf Lettuce" (topping) vs "Greenleaf Lettuce" (ingredient heading); the Jr.'s strips ingredient entry is worded differently from the Batch 1 Strips entry for the same displayed component family.

## 8. Files changed in this phase

- **Created:** `docs/verification/phase-3g-chicken-batch-2.md` (this file).
- **Nothing else.** No changes to `lib/menu-data.ts`, application code, pages, components, public content, earlier verification reports, or v2. No menu data was published anywhere. The mapping investigation (§6) is documentation only — nothing was mapped, renamed, merged, or deleted.

**Chicken Batch 2 complete: 4 of 4 items verified at Store #111 on the official US site. With Batch 1, 10 of the 13 official Chicken listings are now verified (the 18/36 WhataWings Bundles and the Big Ranch Wrap remain, plus the availability questions for the Honey BBQ Strip Sandwich, the full-size Buffalo Ranch, and the Chicken Fajita Taco from the Batch 1 audit). Awaiting review before any further phase.**
