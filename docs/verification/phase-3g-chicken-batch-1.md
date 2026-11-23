# Phase 3G — Chicken Batch 1: Official Verification (6 items)

- **Phase:** 3G Batch 1 — Chicken category, item-level verification (documentation-only research)
- **Verification date:** November 22, 2026
- **Store:** Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412, USA (location header: "Selected Location Airline & S Padre Island"; page title "Whataburger Menu - 1521 Airline Rd Corpus Christi, TX")
- **Target market:** United States — official site `whataburger.com`, prices in USD as displayed ($ symbol only; no currency code shown).
- **Source path (every item):** `whataburger.com/locations/111/menu` → Chicken category (`/locations/111/menu/categories/chicken-2`, heading "Chicken", "View all 13") → item tile → "Choose Your Meal" dialog (item-only option chosen) → item page → "Show Nutrition" → "Nutrition & Allergen Information" → Ingredients. No `?unitnum=` link; no recipe URL deep-linked or reloaded; no sign-in, cart, order, or payment. Read-only.
- **Batch order (as approved):** 1. Bacon Blaze Whatachick'n · 2. Grilled Chicken Sandwich · 3. Spicy Chicken Sandwich · 4. Whatachick'n Strips 3 pcs · 5. WhataWings 9 Piece · 6. Whatachick'n Bites 6 pcs. **All six VERIFIED. None was missing or unavailable.**
- **Historical reference:** March 29, 2021 official nutrition PDF (inspected directly in Phase 3E) — §8, historical only, never current.

## Standing observations (all six items)

- **Category tiles:** name only — price and calories **not displayed** on any tile; recorded per item as "not displayed", never inferred from item pages.
- **Cholesterol unit:** every dialog labels the row **"Cholesterol (g)"** — recorded exactly as displayed, never converted (Phase 3E: the 2021 PDF uses "(mg)"; label conflict unresolved at source).
- **Total fat / total carbs** appear only in the summary header; no separate detail rows (pattern unchanged since 3A).
- **No description text** on any of the six item pages.
- **Cross-contact warning (identical in all six dialogs, verbatim):** "Whataburger does not operate allergen-free kitchens or restaurants. Our foods are prepared in restaurants and supplied from facilities that use shared equipment and processing lines, and as a result, menu items may contain or come into contact with major food allergens through cross-contact, even when not intentionally added."
- **Footer notes (all six):** "2,000 Calories a day is used for general nutrition advice, but calorie needs vary." · "Additional nutrition information available upon request."
- **Field statuses:** all fields below are `verified` (item page + dialog, Store #111, 2026-11-22) except where flagged in §9. Tile price/calories: `unavailable-from-accessible-source`.

## 1. Bacon Blaze Whatachick'n — VERIFIED (re-verification of the stale LTO)

- **Availability re-verified:** still listed in the Chicken category at Store #111 on 2026-11-22, tile carrying its "Limited Time Offer" label; item page loads normally. **Still available today.**
- **Re-verification of existing figures:** the 2026-10-21 official-app record ($7.99 / 765 Cal) is **confirmed identical** on the official website today — price $7.99, calories 765. The stale record is refreshed by this phase (new verification date 2026-11-22), and the previously missing fields (full nutrition, allergens, ingredients) are now captured below.
- **Category tile:** "Bacon Blaze Whatachick'n" (+ Limited Time Offer label) — price not displayed · calories not displayed.
- **Item page heading:** "Bacon Blaze Whatachick'n" (sub-line "Sandwich")
- **Item page price/calories:** **$7.99 | 765 Cal**
- **Meal dialog:** appeared; "Sandwich" chosen (Whatameal option: "Comes with Medium Fries and a Medium Drink").
- **What's On It:** Potato Bun, Bacon Blaze Whatachick'n Sandwich, Aged Cheddar Cheese (1), Bacon Slices (2), Jalapenos (1), Jalapeño Cream Cheese (1), Blaze Sauce (Regular). "Your Item includes: You can choose a side and drink later."
- **Customization headings:** BREAD: · CHICKEN (CHOOSE ONE): · INCLUDED CHEESE: · POPULAR ADD-ONS (EXTRA ITEMS ADD $): · TOPPINGS: · SIGNATURE SAUCES (CURRENTLY AVAILABLE): — the CHICKEN group shows all three filet options at the same $7.99 (Whatachick'n 270 Cal, Grilled 130 Cal, Spicy 250 Cal); the verified record is the default build.
- **Nutrition — summary:** Total Calories 765 · Total Fat (g) 38 · Total Carbs (g) 69
- **Nutrition — detail:** Weight (g) 317 · Calories 765 · Calories from Fat 340 · Saturated Fat (g) 12 · Trans Fat (g) 4 · **Cholesterol (g) 130** · Sodium (mg) 2360 · Dietary Fiber (g) 3 · Protein (g) 43 · Sugars (g) 11
- **Allergens:** Wheat, Soy, Milk, Egg — **note: Gluten is NOT listed for this item**, unlike most other items that list Gluten alongside Wheat (recorded as displayed).
- **Ingredients (verbatim):**
  - "4\" Whataburger Potato Buns, 10/12ct (Unbleached Enriched Flour (Wheat Flour, Malted Barley Flour, Niacin, Iron, Thiamin Mononitrate,Riboflavin, Folic Acid), Wheat Starch, Corn Starch, Maltodextrins, Dextrose, Pea Protein, Canola Oil, Calcium Propionate (Preservative), Enzymes, Natural Flavor,Salt, Potato Flour, Soybean Oil, Wheat Gluten, Yeast, Sugar, Water, Spices (Turmeric, Paprika {Color}), Ascorbic Acid)"
  - "Uncooked Breaded Boneless Skinless Chicken Breast Fillets Without Rib Meat 28% Ingredients:Extractives of turmeric, sugar, yeast, dehydrated garlic, natural flavor, guar gum, disodium guanylate, disodium inosinate, soybean oil, spices (including celery seed), paprika, chicken broth, yeast extract, breading set in vegetable oil., yellow corn flour, leavening (sodium acid pyrophosphate, sodium, bicarbonate), salt, onion powder, garlic powder, contains 2% or less of the following: enriched wheat flour (enriched with niacin, reduced iron, thiamine mononitrate, riboflavin, folic acid), modified corn starch, water, battered and Predusted with: wheat flour, breaded, sodiumphosphates., seasoning (monosodium glutamate, salt, modified corn starch, sugar, paprika, spices, soybean oil, natural flavor) and, containing up to 15% of a solution of water, uncooked breaded boneless skinless chicken breast fillets without rib meat, chicken fat, contains: wheat)" — **garbled/out-of-order paragraph, preserved exactly (§9.1).**
  - "Special Seasoning: Salt (yellow prussiate of soda added) and pepper."
  - "Bun Oil: Liquid and hydrogenated soybean oil, soy lecithin, natural & artificial flavor, beta-carotene (color), TBHQ and citric acid added to protect flavor, dimethylpolysiloxane, an anti-foaming agent added."
  - "Bacon: Bacon cured with Water, Salt, Sugar, Natural Smoke Flavor, Sodium Phosphates, Sodium Erythorbate, Sodium Nitrite."
  - "Sliced Jalapenos: Whole jalapeño peppers, vinegar, water, salt and spices added."
  - "Jalapeno Cream Cheese Spread: Pasteurized milk and cream, water, jalapeno peppers, salt, cheese culture, sugar, onion powder, guar gum, yeast extract, minced garlic, natural flavor, jalapeno peppers*, xanthan gum, carob bean gum, garlic powder, green bell pepper, spice, tomato powder, citric acid, natamycin (a natural mold inhibitor). *Dried. Contains: Milk."
  - "Jalapeno Ranch Sauce: Soybean Oil, Cultured Buttermilk (Nonfat Milk Solids, Culture), Water, Distilled Vinegar, Jalapeño Peppers, Egg Yolks, Contains Less Than 2% of Salt, Sugar, Maltodextrin, Sour Cream Powder (Cultured Cream, Nonfat Milk), Spices, Parsley, Food Starch-Modified, Buttermilk Powder, Whey Powder, Monosodium Glutamate, Natural and Artificial Flavors, Lemon Juice Concentrate, Xanthan Gum, Sodium Acid Sulfate, Mustard Flour, Garlic Powder, Lactic Acid, Citric Acid, Onion Powder, Potassium Sorbate and Sodium Benzoate (Preservatives), Polysorbate 60, Calcium Disodium EDTA (Protect Flavor), Mushroom Powder, Dextrose, Dehydrated Soy Sauce (Fermented Soybeans, Salt), Butter Oil, Autolyzed Yeast Extract. CONTAINS: Egg, Milk, Soy."
  - "Sliced Mild Cheddar Cheese: Pasteurized Milk, Cheese Culture, Salt, Enzymes, Color Added. CONTAINS: Milk."
- **Cross-contact warning:** as standing observations.
- **Flags:** Trans Fat 4 g is the highest trans-fat value seen in any batch so far (recorded as displayed). "What's On It" lists "Bacon Blaze Whatachick'n Sandwich" as a component of itself. See §9.1.

## 2. Grilled Chicken Sandwich — VERIFIED

- **Category tile:** "#11 Grilled Chicken Sandwich" — price not displayed · calories not displayed.
- **Item page heading:** "Grilled Chicken Sandwich"
- **Item page price/calories:** **$6.49 | 440 Cal**
- **Meal dialog:** appeared; "Grilled Chicken Sandwich Only" chosen.
- **Base sauce (specifically checked):** **WhataSauce® (Regular)** — checked in SIGNATURE SAUCES and listed in What's On It. Mayonnaise is an unselected option ("Mayonnaise — No extra charge, 25 Cal"), NOT the base sauce. This makes the 2021 PDF's "with Whatasauce™" row the comparable historical entry (§8).
- **What's On It:** Potato Bun, Grilled Chicken Filet (1), Tomato (Regular), Leaf Lettuce (Regular), WhataSauce® (Regular). "Your Item includes: You can choose a side and drink later."
- **Customization headings:** BREAD: · CHICKEN (EXTRA ADD $): · CHEESE (ADD $): · POPULAR ADD-ONS (ADD $): · TOPPINGS: · SIGNATURE SAUCES (CURRENTLY AVAILABLE):
- **Nutrition — summary:** Total Calories 440 · Total Fat (g) 15 · Total Carbs (g) 44
- **Nutrition — detail:** Weight (g) 243 · Calories 440 · Calories from Fat 130 · Saturated Fat (g) 4 · Trans Fat (g) 0 · **Cholesterol (g) 85** · Sodium (mg) 1020 · Dietary Fiber (g) 3 · Protein (g) 32 · Sugars (g) 11
- **Allergens:** Wheat, Soy, Egg (only three — no Milk, no Gluten; recorded as displayed)
- **Ingredients (verbatim):**
  - "Whatasauce: SOYBEAN OIL,HIGH FRUCTOSE CORN SYRUP, PREPARED MUSTARD (WATER, DISTILLED VINEGAR, MUSTARD SEED, SALT), WATER, DISTILLED VINEGAR, EGG YOLKS, CONTAINS LESS THAN 2% OF SALT, INVERT SUGAR, NATURAL FLAVORS, SPICES, GARLIC*, ONION*, XANTHAN GUM, SODIUM BENZOATE AND POTASSIUM SORBATE (AS PRESERVATIVES), CALCIUM DISODIUM EDTA ADDED TO PROTECT FLAVOR. *DEHYDRATED CONTAINS: EGG." — all-caps as displayed.
  - "Brioche Bun: Unbleached Enriched Flour (Wheat Flour, Malted Barley Flour, Niacin, Iron, Thiamin Mononitrate, Riboflavin, Folic Acid), Water, Yeast, Sugar, High Fructose Corn Syrup, Wheat Gluten, Soybean Oil, Palm Oil, Contains 2% or less of the following: Oat Flour, Potato Flakes, Salt, Eggs, Wheat Protein Isolate, Wheat Starch, Sodium Alginate, Sunflower Lecithin, Natural & Artificial Flavors, Calcium Propionate (Preservative), Corn Flour, Spices (Turmeric and Paprika), Mono- & diglycerides, Potassium Sorbate (Preservative), Sunflower and/or Canola Oil, Pea Protein, Potato Protein, Fava Bean Protein, Dextrose, Maltodextrins, Corn Starch, Ascorbic Acid, Enzymes." — **headed "Brioche Bun" although What's On It says "Potato Bun" (§9.2).**
  - "Grilled Filet:Boneless Skinless Chicken Breast Without Rib meat Containing Up To 15% of Solution Of: Water, Seasoning [Salt, Maltodextrin, Dehydrated Red Bell Pepper, Dextrose, Garlic Powder, Onion Powder, Yeast Extract, Spice Extractives (Including Extractives Of Celery Seed), Dehydrated Green Onion, Soybean Oil (Processing Aid), Modified Corn Starch, Spice, Not More Than 2% Silicon Dioxide Added To Prevent Caking], Modified Corn Starch, and Sodium Phosphates."
  - "Bun Oil: Liquid and hydrogenated soybean oil, soy lecithin, natural & artificial flavor, TBHQ added to protect flavor, beta carotene (color), dimethylpolysiloxane, an anti-foaming agent added."
  - "Tomato: U.S. No. 1 tomatoes coated with vegetable-, petroleum-, beeswax-, and/or shellack-based wax or resin."
  - "Greenleaf Lettuce."
- **Cross-contact warning:** as standing observations.

## 3. Spicy Chicken Sandwich — VERIFIED

- **Category tile:** "#12 Spicy Chicken Sandwich" — price not displayed · calories not displayed.
- **Item page heading:** "Spicy Chicken Sandwich"
- **Item page price/calories:** **$6.19 | 545 Cal**
- **Meal dialog:** appeared; "Spicy Chicken Sandwich Only" chosen.
- **What's On It:** Potato Bun, Spicy Chicken Filet (1), Tomato (Regular), Leaf Lettuce (Regular), Pickles (Regular), Mayonnaise (Regular). "Your Item includes: You can choose a side and drink later." — base sauce here is **Mayonnaise**, unlike the Grilled sandwich's WhataSauce®; pickles are in this build but not the Grilled's.
- **Customization headings:** BREAD: · CHICKEN (EXTRA ADD $): · CHEESE (ADD $): · POPULAR ADD-ONS (ADD $): · TOPPINGS: · SIGNATURE SAUCES (CURRENTLY AVAILABLE):
- **Nutrition — summary:** Total Calories 545 · Total Fat (g) 23 · Total Carbs (g) 55
- **Nutrition — detail:** Weight (g) **143** · Calories 545 · Calories from Fat 200 · Saturated Fat (g) 4 · Trans Fat (g) 0 · **Cholesterol (g) 70** · Sodium (mg) 1490 · Dietary Fiber (g) 3 · Protein (g) 31 · Sugars (g) 11
- **Allergens:** Soy, Wheat, Egg, Milk
- **Ingredients (verbatim):**
  - "Small White Bun: Unbleached enriched flour (wheat flour, malted barley flour, niacin, reduced iron, thiamin mononitrate, riboflavin, folic acid), water, high fructose corn syrup, soybean oil, contains 2% or less of each of the following: yeast, wheat gluten, salt, dough conditioners (contains one or more of the following: sodium stearoyl lactylate, calcium stearoyl lactylate, monoglycerides, mono- and diglycerides, distilled monoglycerides, calcium peroxide, calcium iodate, datem, ethoxylated mono- and diglycerides, enzymes, ascorbic acid), calcium sulfate, calcium carbonate, ammonium sulfate, sorbic acid, soy flour, monocalcium phosphate, soy lecithin, and calcium propionate (to retard spoilage). May also contain grain vinegar, cornstarch, citric acid, and potassium iodate, and calcium phosphate. Contains: Wheat, Soy." — **headed "Small White Bun" although What's On It says "Potato Bun" (§9.3).**
  - "Spicy Whatachick'n Filet: Uncooked, boneless, skinless breaded chicken breast without rib meat filets containing up to 24% solution of: Water, seasoning [Flavor (salt, spices, spice extractives, sodium bicarbonate), flavoring (flavor, yeast, sugar), modified food starch, sodium phosphate, oleoresin paprika, lemon powder (maltodextrin, lemon puree, citric acid, sugar and lemon juice), modified corn starch, salt, flavoring, breaded, battered & predusted with: wheat flour, water, modified corn starch, nonfat dry milk, salt, leavening [(sodium aluminum phosphate, acidic), sodium bicarbonate], citric acid, onion powder, garlic powder, spice, soybean oil (processing aid). Breading set in vegetable oil."
  - "Bun Oil: Liquid and hydrogenated soybean oil, soy lecithin, natural & artificial flavor, TBHQ added to protect flavor, beta carotene (color), dimethylpolysiloxane, an anti-foaming agent added."
  - "Pickles: Sliced cucumbers, water, vinegar, salt, alum, calcium chloride, natural flavoring, sodium benzoate and potassium sorbate (preservatives), oleoresin turmeric & yellow #5 (colors), polysorbate 80 (emulsifier)."
  - "Tomato: U.S. No. 1 tomatoes coated with vegetable-, petroleum-, beeswax-, and/or shellack-based wax or resin."
  - "Greenleaf Lettuce."
  - **No Mayonnaise ingredient entry appears**, although Mayonnaise (Regular) is in the base build (§9.3).
- **Cross-contact warning:** as standing observations.
- **⚠️ Serving weight flagged:** Weight (g) **143** is recorded exactly as displayed but is suspicious — the comparable Grilled Chicken Sandwich reads 243 g, and 143 g is implausibly light for a 545 Cal sandwich build. Kept as displayed, marked suspicious, excluded from any public claim pending a freshness re-read.

## 4. Whatachick'n Strips 3 pcs — VERIFIED

- **Category tile:** "#13 Whatachick'n® Strips 3 pcs" — price not displayed · calories not displayed.
- **Item page heading:** "Whatachick'n® Strips 3 pcs" (sub-line "Whatachick'n® Strips 3 piece" — dialog wording "3 piece" vs tile "3 pcs", as displayed)
- **Item page price/calories:** **$5.99 | 550 Cal**
- **Meal dialog:** appeared; "Whatachick'n® Strips 3 piece" chosen (Whatameal option: "Comes with Medium Fries and a Medium Drink").
- **What's On It:** Gravy (1) — the default dipping sauce is part of the displayed base configuration. "Your Item includes: You can choose a side and drink later."
- **Customization headings:** BREAD: · POPULAR ADD-ONS (ADD $): · DIPPING SAUCE (EXTRAS ON NEXT SCREEN): — default dip "Gravy — No extra charge, 60 Cal" (checked).
- **Nutrition — summary:** Total Calories 550 · Total Fat (g) 32 · Total Carbs (g) 40
- **Nutrition — detail:** Weight (g) 232 · Calories 550 · Calories from Fat 290 · Saturated Fat (g) 7 · Trans Fat (g) 0 · **Cholesterol (g) 60** · Sodium (mg) 1370 · Dietary Fiber (g) 3 · Protein (g) 25 · Sugars (g) 2
- **Allergens:** Wheat, Soy, Gluten, Milk
- **Ingredients (verbatim):**
  - "Whatachick'n® Chicken Strips:Southern Style Chicken Breast Fritter Strips. Containing Up To 12% Of A Solution Of: Water, Isolated Soy Protein, Salt, Sodium Phosphates. Predusted And Breaded With: Bleached Wheat Flour, Salt, Leavening (Sodium Bicarbonate, Sodium Aluminum Phosphate, Monocalcium Phosphate), Spices, Soybean Oil, Garlic Powder, Onion Powder, Extractive Of Black Pepper. Battered With: Water, Bleached Wheat Flour, Salt, Leavening (Sodium Bicarbonate, Sodium Aluminum Phosphate, Monocalcium Phosphate), Spices, Soybean Oil, Garlic Powder, Onion Powder, Extractive Of Black Pepper. Breading Set In Vegetable Oil. Contains: Wheat, Soy (Note: Menu items that are deep-fried may come in contact with other products that contain gluten, wheat, dairy, egg, soybean, fish, or animal products.)"
  - "Cream Gravy: Enriched bleached flour (wheat flour, niacin, reduced iron, thiamin mononitrate, riboflavin, folic acid), palm oil, corn syrup solids, food starch-modified, salt, contains less than 2% of: black pepper, sodium caseinate, color added, dipotassium phosphate, monoglycerides, soy lecithin. (Note: Reconstituted with water)."
- **Cross-contact warning:** as standing observations.
- **Flag:** the DIPPING SAUCE group shows "No Dipping Sauce — No extra charge, **200 Cal**" — choosing no sauce displays 200 Cal against the Gravy's 60 Cal; reproduced exactly as shown (§9.4).

## 5. WhataWings 9 Piece — VERIFIED

- **Category tile:** "#14 WhataWings® 9 Piece" — price not displayed · calories not displayed.
- **Item page heading:** "WhataWings® 9 Piece"
- **Item page price/calories:** **$9.19 | 810 Cal** — for the **default build: Buffalo flavour + Ranch Dressing dip** (see below; other flavours change the calories).
- **Meal dialog:** appeared; "WhataWings® 9 Piece Only" chosen. (Verification required three click-through attempts — two page loads hung on the loading spinner; the third, via a fresh tab through the category, completed. No recipe URL was ever deep-linked or reloaded.)
- **Base flavour (FLAVOR (CHOOSE): group, as displayed):** "Wings - Buffalo" checked — $9.19, 570 Cal. Other options, all $9.19: Honey BBQ 630 Cal · Honey Butter 760 Cal · Sweet & Spicy 640 Cal · Plain 540 Cal. The item total 810 Cal = 570 Cal Buffalo wings + 240 Cal Ranch Dressing dip, per the displayed option values.
- **What's On It:** 9 Buffalo Wings, Ranch Dressing (1). "Your Item includes: You can choose a side and drink later."
- **Customization headings:** FLAVOR (CHOOSE): · INCLUDED DIPPING SAUCE (EXTRAS ON NEXT SCREEN): — default dip "Ranch Dressing — No extra charge, 240 Cal" (checked).
- **Nutrition — summary:** Total Calories 810 · Total Fat (g) 54 · Total Carbs (g) 41
- **Nutrition — detail:** Weight (g) 365 · Calories 810 · Calories from Fat 510 · Saturated Fat (g) 9 · Trans Fat (g) 0 · **Cholesterol (g) 110** · Sodium (mg) **3190** · Dietary Fiber (g) 5 · Protein (g) 47 · Sugars (g) 4
- **Allergens:** Egg, Milk, Wheat, Soy, Gluten
- **Ingredients (verbatim):**
  - "Whatachick'n® Chicken Bites: Breaded boneless skinless chicken tender chunks containing up to 15% of a solution of water, seasoning [salt, modified corn starch, garlic powder, onion powder, disodium inosinate and disodium guanylate, spice extractives (including extractives of celery seed), silicon dioxide], modified corn starch, whey protein concentrate and sodium phosphates. Breaded and predusted with: wheat flour, modified corn starch, nonfat dry milk, salt, leavening [(sodium aluminum phosphate, acidic), sodium bicarbonate], citric acid, onion powder, garlic powder, spice, soybean oil. Battered with: water, wheat flour, modified corn starch, nonfat dry milk, salt, leavening [(sodium aluminum phosphate, acidic), sodium bicarbonate], citric acid, onion powder, garlic powder, spice, soybean oil. Breading set in vegetable oil. (Note: Menu items that are deep-fried may come in contact with other products that contain gluten, wheat, dairy, egg, soybean, fish, or animal products.)" — **the wings' chicken entry is headed "Chicken Bites" and describes boneless tender chunks; there is no separate wings entry (§9.5).**
  - "Buffalo Sauce: Water, Aged Red Cayenne Pepper, Distilled Vinegar, Salt, Soybean Oil, Contains Less Than 2% Of Food Starch-Modified, Garlic*, Xanthan Gum, Paprika, Sodium Benzoate And Potassium Sorbate (As Preservatives), Natural & Artificial Flavor (Includes Milk), Calcium Disodium EDTA added to protect flavor. *Dehydrated"
  - "Sweet & Spicy Pepper Sauce: Sugar, Water, Cider Vinegar, Corn Syrup, Green Jalapeño Pepper, Apple Juice Concentrate, Tomato Paste, Contains Less Than 2% of Food Starch-Modified, Salt, Red Bell Pepper*, Acetic Acid, Spice, Sodium Benzoate and Potassium Sorbate (As Preservatives), Konjac Gum, Xanthan Gum. *Dehydrated."
  - "Honey BBQ Sauce: Water, High Fructose Corn Syrup, Tomato Paste, Distilled Vinegar, Molasses, Sugar, Honey, Salt, Food Starch-Modified, Natural Smoke Flavor, Potassium Sorbate and Sodium Benzoate (Preservatives), Caramel Color, Spices, Garlic Powder, Onion Powder, Natural Flavor, Chili Pepper."
  - "Sweet & Spicy Pepper Sauce: [the identical text repeated a second time]" — **listed twice in the source (§9.5).**
  - **No Ranch Dressing ingredient entry appears**, although Ranch Dressing (1) is the included dip in the base build (§9.5).
- **Cross-contact warning:** as standing observations.
- **Flags:** Sodium 3190 mg is the highest sodium value seen in any batch so far (recorded as displayed). "No Dipping Sauce — No extra charge, **260 Cal**" appears in the dip group (cf. §9.4).

## 6. Whatachick'n Bites 6 pcs — VERIFIED

- **Category tile:** "Whatachick'n® Bites 6 pcs" — price not displayed · calories not displayed.
- **Item page heading:** "Whatachick'n® Bites 6 pcs"
- **Item page price/calories:** **$6.19 | 420 Cal**
- **Meal dialog:** appeared; "Whatachick'n® Bites 6 pcs Only" chosen.
- **What's On It:** Gravy (1) — default dip included in the displayed base configuration. "Your Item includes: You can choose a side and drink later."
- **Customization headings:** BREAD: · DIPPING SAUCE (EXTRAS ON NEXT SCREEN): — default dip "Gravy — No extra charge, 60 Cal" (checked).
- **Nutrition — summary:** Total Calories 420 · Total Fat (g) 21 · Total Carbs (g) 32
- **Nutrition — detail:** Weight (g) 253 · Calories 420 · Calories from Fat 210 · Saturated Fat (g) 5 · Trans Fat (g) 0 · **Cholesterol (g) 60** · Sodium (mg) 1190 · Dietary Fiber (g) 2 · Protein (g) 30 · Sugars (g) 2
- **Allergens:** Egg, Milk, Wheat, Soy, Gluten
- **Ingredients (verbatim):**
  - "Whatachick'n® Chicken Bites:Breaded boneless skinless chicken tender chunks containing up to 15% of a solution of water, seasoning [salt, modified corn starch, garlic powder, onion powder, disodium inosinate and disodium guanylate, spice extractives (including extractives of celery seed), silicon dioxide], modified corn starch, whey protein concentrate and sodium phosphates. Breaded and predusted with: wheat flour, modified corn starch, nonfat dry milk, salt, leavening [(sodium aluminum phosphate, acidic), sodium bicarbonate], citric acid, onion powder, garlic powder, spice, soybean oil. Battered with: water, wheat flour, modified corn starch, nonfat dry milk, salt, leavening [(sodium aluminum phosphate, acidic), sodium bicarbonate], citric acid, onion powder, garlic powder, spice, soybean oil. Breading set in vegetable oil. (Note: Menu items that are deep-fried may come in contact with other products that contain gluten, wheat, dairy, egg, soybean, fish, or animal products.)" — **identical to the WhataWings chicken entry (§5), confirming both items share one product entry.**
  - "Cream Gravy: Enriched bleached flour (wheat flour, niacin, reduced iron, thiamin mononitrate, riboflavin, folic acid), palm oil, corn syrup solids, food starch-modified, salt, contains less than 2% of: black pepper, sodium caseinate, color added, dipotassium phosphate, monoglycerides, soy lecithin. (Note: Reconstituted with water)."
- **Cross-contact warning:** as standing observations.
- **Flag:** "No Dipping Sauce — No extra charge, **200 Cal**" in the dip group, as with the Strips (§9.4).

## 7. Re-verification summary — Bacon Blaze Whatachick'n

| Field | 2026-10-21 (official app) | 2026-11-22 (official website, this phase) | Result |
|---|---|---|---|
| Availability at #111 | Listed (LTO) | Listed (LTO label on tile), page loads | Confirmed still available |
| Price | $7.99 | $7.99 | **Identical** |
| Calories | 765 | 765 | **Identical** |
| Protein / sodium / allergens / ingredients | Never captured | Captured in full (§1) | Gap closed |

The record's verification date is now 2026-11-22; the 30-day LTO freshness clock restarts from this date.

## 8. Historical cross-reference — 2021 official PDF (supplementary, historical only)

PDF column order: Calories · Fat Cal · Fat · Sat · Trans · Chol (mg) · Sodium · Carbs · Fiber · Sugar · Protein. Historical values are never current.

| Item | PDF entry | Comparison |
|---|---|---|
| Bacon Blaze Whatachick'n | **No entry** (2026 LTO) | Not present — no historical comparison possible. Its prior record is the 2026-10-21 app read (§7). |
| Grilled Chicken Sandwich (440, chol 85) | "#11 with Whatasauce™" — 430 · 130 · 14 · 3.5 · 0 · **85** · 1030 · 44 · 4 · 10 · 32 | **Historical difference (6 fields):** calories 430→440; total fat 14→15; sat fat 3.5→4; sodium 1030→1020; fiber 4→3; sugar 10→11. **Identical (5):** fat cal 130; trans 0; cholesterol 85; carbs 44; protein 32. The PDF's second row ("with Mayonnaise" — 470 Cal, chol 90) is **not comparable**: today's base build uses WhataSauce®, mayo is only an option. |
| Spicy Chicken Sandwich (545, chol 70) | "#12 Spicy Chicken Sandwich" — 550 · 230 · 26 · 5 · 0 · **70** · 1490 · 50 · 4 · 9 · 31 | **Historical difference (7 fields):** calories 550→545; fat cal 230→200; total fat 26→23; sat fat 5→4; carbs 50→55; fiber 4→3; sugar 9→11. **Identical (4):** trans 0; cholesterol 70; sodium 1490; protein 31. |
| Whatachick'n Strips 3 pcs (550, chol 60) | "#13 Whatachick'n® Strips (3)" — 460 · 240 · 27 · 4 · 0 · **60** · 1020 · 30 · 1 · 1 · 24 | **Historical difference (9 fields), with a configuration caveat:** calories 460→550; fat cal 240→290; fat 27→32; sat 4→7; sodium 1020→1370; carbs 30→40; fiber 1→3; sugar 1→2; protein 24→25. **Identical (2):** trans 0; cholesterol 60. Caveat: today's displayed base configuration includes the default Gravy dip (60 Cal per the option values), while the PDF row appears to be the strips alone — and 460 + 60 = 520 ≠ 550, so the dip does not fully explain the gap. Both observations preserved; no reconciliation forced. |
| WhataWings 9 Piece (810, chol 110) | **No entry** | Item not present in the 2021 PDF (in 2021 the #14 slot was Whatachick'n Bites (6)) — consistent with a post-2021 product. No historical comparison possible. |
| Whatachick'n Bites 6 pcs (420, chol 60) | "#14 Whatachick'n® Bites (6)" — 390 · 170 · 19 · 2.5 · 0 · **75** · 780 · 25 · 2 · 1 · 30 | **Historical difference (8 fields), with the same configuration caveat:** calories 390→420; fat cal 170→210; fat 19→21; sat 2.5→5; cholesterol 75→60; sodium 780→1190; carbs 25→32; sugar 1→2. **Identical (3):** trans 0; fiber 2; protein 30. Caveat: today's base includes the default Gravy dip; 390 + 60 = 450 ≠ 420, so the dip does not explain the difference either. **Note: this is the first item in any batch whose cholesterol value differs from the PDF's** (75 → 60) — all 19 previously reconciled comparable items matched. Recorded as a genuine historical difference, not an error claim. |

**Cholesterol pattern:** "(g)" label on all six again. Values match the PDF exactly for Grilled (85), Spicy (70), and Strips (60); differ for Bites (75→60); no PDF basis for Bacon Blaze or WhataWings. The label conflict remains unresolved at source (Phase 3E §4.1); nothing converted or corrected.

## 9. Source anomalies and conflicts (summary)

1. **Bacon Blaze — garbled fillet paragraph (§1).** The chicken-fillet ingredient text is scrambled out of order with broken punctuation ("Ingredients:Extractives of turmeric…", "sodium, bicarbonate", "sodiumphosphates.", an unbalanced "contains: wheat)"), and the potato-bun entry drops spaces ("Mononitrate,Riboflavin"). The worst-formed ingredient text seen so far; preserved verbatim. Also: its allergen list omits Gluten although the bun is wheat (most items list both) — recorded as displayed, not "fixed".
2. **"Potato Bun" build vs differently-named bun entries (§2, §3).** Both sandwiches' What's On It says "Potato Bun", but the Grilled's bun ingredient entry is headed "Brioche Bun" and the Spicy's is headed "Small White Bun". The build list and the ingredient list disagree about the bun on both items.
3. **Spicy Chicken Sandwich — suspicious weight + missing mayo entry (§3).** Serving weight 143 g as displayed is implausible beside the Grilled's 243 g for a comparable 545 Cal build — flagged suspicious, held out of public claims. Separately, Mayonnaise is in the base build but has **no ingredient entry** — the mirror image of the Breakfast on a Bun's Creamy Pepper problem (3D/3E), where an entry existed without a build component.
4. **"No Dipping Sauce" calorie paradox (§4, §5, §6).** On Strips and Bites the "No Dipping Sauce" option displays **200 Cal**, and on WhataWings **260 Cal** — in each case more than the included dip it replaces (Gravy 60 Cal; Ranch 240 Cal on Wings is the exception in size only — 260 still exceeds it). Reproduced exactly as shown on all three items. This is recorded as an **observed interface inconsistency**: the option list displays a higher calorie figure for removing the dip than for keeping it. Whether the inconsistency lies only in the interface display or in the underlying nutrition data cannot be determined from the accessible source, so it is **not** recorded as a proven nutrition-data defect. The base-item nutrition values in §4–§6 are the dialog totals as displayed, recorded separately from these option-list figures, and are unaffected by this observation.
5. **WhataWings — shared Bites entry, duplicated sauce, missing Ranch entry (§5).** The wings' chicken is documented under the "Whatachick'n® Chicken Bites" entry (boneless tender chunks — the same product text as the Bites, verbatim); "Sweet & Spicy Pepper Sauce" appears twice; and Ranch Dressing — the included dip in the base build — has no ingredient entry, while two non-default flavour sauces do.
6. **Cholesterol "(g)" label (all six).** As all previous phases; see §8 for the value pattern, including the first genuine cholesterol value difference (Bites 75→60).
7. **Workflow note:** WhataWings needed three click-through attempts (two spinner hangs) — the known site behaviour; resolved by fresh-tab click-through, never by deep-linking.

## 10. Files changed in this phase

- **Created:** `docs/verification/phase-3g-chicken-batch-1.md` (this file).
- **Nothing else.** No changes to `lib/menu-data.ts`, application code, pages, components, public content, earlier verification reports, or v2. No menu data was published anywhere.

**Chicken Batch 1 complete: 6 of 6 items verified at Store #111 on the official US site, including the refreshed Bacon Blaze LTO record. Awaiting review before Batch 2.**
