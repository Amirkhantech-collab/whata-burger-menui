# Phase 3E — Official Source Reconciliation: 15 Verified Items

- **Phase:** 3E — Official Source Reconciliation (documentation-only research)
- **Date:** November 22, 2026
- **Scope:** The 15 items verified in Phases 3A–3D, reconciled against the historical official Whataburger nutrition PDF. No application code, menu data, or public page was changed. Earlier verification reports were not edited; where this phase's evidence changes the interpretation of an earlier flag, the change is recorded **here** (see §4.2).
- **Rule applied throughout:** the historical PDF is **historical evidence only** — never current, never location-specific. Current values remain exactly as read on 2026-11-22; nothing was converted, corrected, or overwritten.

## 1. Inventory of the 15 verified items

All 15: Store **Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412** · verified **2026-11-22** · source = official website item page + "Nutrition & Allergen Information" dialog · cholesterol unit **as displayed: "(g)"** in every dialog.

| # | Item (item-page heading) | Phase | Price (item page) | Cal | Chol (as displayed) | Sodium | Protein | Suspicious values / inconsistencies |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Whataburger® (#1) | 3A | $5.59 | 590 | 45 "(g)" | 1220 mg | 29 g | Cholesterol unit label only. |
| 2 | Double Meat Whataburger® | 3B | $7.19 | 835 | 85 "(g)" | 1470 mg | 47 g | Tile conflict ($7.49/830). Unit label. |
| 3 | Triple Meat Whataburger® | 3B | $9.19 | 1075 | 130 "(g)" | 1720 mg | 65 g | Tile conflict ($8.89/1090). No Bun Oil in ingredient list. Unit label. |
| 4 | Jalapeño & Cheese Whataburger® | 3B | $6.79 | 680 | 65 "(g)" | 1800 mg | 34 g | Tile price conflict ($6.49). Unit label. |
| 5 | Bacon & Cheese Whataburger® | 3B | $7.69 | 750 | 80 "(g)" | 1910 mg | 39 g | Tile price conflict ($7.49). Unit label. |
| 6 | Whataburger® Patty Melt | 3B | $8.79 | 950 | 125 "(g)" | 1760 mg | 49 g | Large tile conflict ($7.39/760); default build = 2 patties despite "single" slug. Unit label. |
| 7 | Whataburger Jr.® | 3C | $3.99 | 310 | 20 "(g)" | 580 mg | 14 g | Tile spells "Junior." Unit label. |
| 8 | Double Meat Whataburger Jr.® | 3C | $4.99 | 420 | 40 "(g)" | 700 mg | 23 g | Tile spells "Junior." Unit label. |
| 9 | Avocado Bacon Burger | 3C | $8.49 | 815 | 85 "(g)" | 1510 mg | 37 g | "Acetic Acid,," double comma in cheese ingredients. Unit label. |
| 10 | Sweet & Spicy Bacon Burger | 3C | $8.99 | 1095 | 140 "(g)" | 2310 mg | 60 g | Default build = 2 patties; Bun Oil + Mustard texts differ from other items; allergen order differs. Unit label. |
| 11 | Breakfast On A Bun® | 3D | $3.99 | 525 | 250 "(g)" | 1190 mg | 26 g | "Hash Brown" ingredient entry contains bun-oil text; Creamy Pepper Sauce in ingredients but not in base build. Unit label. |
| 12 | Honey Butter Chicken Biscuit | 3D | $3.49 | 570 | 25 "(g)" | 1000 mg | 15 g | Unit label only. |
| 13 | Taquito with Cheese | 3D | $3.79 | 435 | **345** "(g)" | 1050 mg | 19 g | Cholesterol value flagged in 3D; see §4.3. Unit label. |
| 14 | Cinnamon Roll | 3D | $3.29 | 570 | 15 "(g)" | 1290 mg | 10 g | Ingredient-paragraph punctuation defects. Unit label. |
| 15 | Breakfast Platter | 3D | $4.99 | 655 | **655** "(g)" | 1220 mg | 29 g | Cholesterol value flagged in 3D; see §4.2. Unit label. |

Allergen/ingredient inconsistencies across the 15 are detailed in §5. No value in this table was copied between products; each row comes from its own phase report.

## 2. The historical official nutrition PDF — inspected directly

- **URL (as supplied):** `https://wbimageserver.whataburger.com/Nutrition.pdf` — **accessible**; downloaded and read in full for this phase (2 pages, PDF 1.4). This is a direct inspection of the document itself, not search snippets.
- **Date:** the document states **"©2021 Whatabrands LLC — Nutritional information as of March 29, 2021"**. File metadata: created February 2, 2021 (Adobe InDesign 16.0). This confirms, from the document itself, the March 29, 2021 dating that Phase 2B could only report second-hand.
- **Coverage:** a full-menu nutrition table — Burgers, Chicken, All-Time Favorites & Seasonal, Junior variants, For the Kids, Breakfast, Breakfast A La Carte, dipping sauces & dressings, and more. Columns: Calories · Fat Calories · Total Fat (g) · Sat Fat (g) · Trans Fat (g) · **Cholesterol (mg)** · Sodium (mg) · Total Carbs (g) · Dietary Fiber (g) · Sugar (g) · Protein (g).
- **What the PDF does NOT contain:** no prices, no serving weights, no allergens, no ingredients. It can only reconcile the 11 nutrition columns above.
- **Cholesterol unit in the PDF: (mg)** — confirmed from the column header.
- Historical footnote of interest: in the 2021 PDF, Sweet & Spicy Bacon Burger and Green Chile Double carry an asterisk whose footnote reads "*Limited Market Only" — i.e., in 2021 the Sweet & Spicy was a limited-market item, though it is a regular listing at Store #111 in 2026. Historical context only.

## 3. Historical (2021 PDF) vs current (2026-11-22 dialog) comparisons

Classification key: **Match** = all comparable fields equal · **Difference** = same configuration, one or more fields differ · **Not comparable** = product configuration differs · **Not present** = no matching PDF entry. Prices and serving weights are **not comparable** (absent from the PDF) for all items.

| Item | PDF entry used | Classification | Detail (PDF → current) |
|---|---|---|---|
| Whataburger #1 | #1 Whataburger® | **Historical match** | Every comparable field identical: 590 Cal, 230 fat cal, 25 fat, 8 sat, 1 trans, chol 45, sodium 1220, carbs 62, fiber 4, sugar 12, protein 29. |
| Double Meat | #2 | **Historical difference** (2 fields) | Calories 830 → 835; trans fat 1.5 → 2. All other fields identical (incl. chol 85, sodium 1470, protein 47). Note: the Phase 3B category tile (830) equals the 2021 figure. |
| Triple Meat | #3 | **Historical difference** (3 fields) | Calories 1070 → 1075; sat fat 21 → 20; trans 2.5 → 3. Chol 130, sodium 1720, protein 65 identical. |
| Jalapeño & Cheese | #4 | **Historical match** | All fields identical (680, chol 65, sodium 1800, protein 34…). |
| Bacon & Cheese | #5 | **Historical difference** (1 field) | Sat fat 13 → 14. All else identical (750, chol 80, sodium 1910, protein 39). |
| Avocado Bacon Burger | #6 | **Historical difference** (6 fields) | Calories 820 → 815; fat cal 460 → 440; total fat 52 → 49; sat fat 15 → 16; sodium 1600 → 1510; carbs 52 → 51. Chol 85, fiber 4, sugar 7, protein 37 identical. |
| Whataburger Jr. | #7 | **Historical difference** (2 fields) | Sodium 750 → 580; carbs 37 → 36. All else identical (310, chol 20, protein 14). |
| Double Meat Jr. | #8 | **Historical difference** (3 fields) | Trans 0.5 → 1; sodium 870 → 700; carbs 37 → 36. All else identical (420, chol 40, protein 23). |
| Patty Melt | Whataburger® Patty Melt | **Historical difference** (2 fields) | Calories 940 → 950; trans 1.5 → 2. All else identical (chol 125, sodium 1760, carbs 45, protein 49). **Additionally:** the PDF lists a separate "Jr. Whataburger® Patty Melt (Single Patty)" at 640 Cal — confirming the standard Patty Melt in official data is the larger build, consistent with the item page's 2-patty default found in 3B. The 3B tile figure (760 Cal) matches **neither** PDF row. |
| Sweet & Spicy Bacon Burger | Sweet & Spicy Bacon Burger* | **Historical difference** (2 fields) | Calories 1080 → 1095; trans 1.5 → 2. All else identical (chol 140, sodium 2310, carbs 69, sugar 18, protein 60). |
| Breakfast on a Bun | #21 with Bacon / with Sausage | **Not comparable — configuration differs** | The PDF lists only Bacon (360 Cal, chol 230, sodium 940) and Sausage (510 Cal, chol 265, sodium 1190) variants **without** the egg + cheese build the current base item includes (525 Cal, chol 250, sodium 1190, protein 26). No PDF row matches the current configuration, so no field-level verdict is given. Closest row (Sausage) shares sodium 1190, fiber 1, sugar 5 — recorded as observation only. |
| Honey Butter Chicken Biscuit | #25 | **Historical difference** (4 fields) | Calories 580 → 570; sodium 990 → 1000; carbs 52 → 50; protein 13 → 15. Chol 25, fat 36, sat 12 identical. |
| Taquito with Cheese | #20 with Cheese & Sausage | **Historical difference** (2 fields) | Calories 420 → 435; sat fat 10 → 12. **Chol 345, sodium 1050, carbs 28, fiber 1, sugar 1, protein 19, fat cal 240, fat 26 all identical.** (The current base build as displayed is the sausage variant; the PDF's other #20 variants — Bacon 345 chol, Chorizo 305, Potato 330 — are different configurations and were not used.) |
| Cinnamon Roll | Cinnamon Roll (single) | **Historical difference** (10 of 11 fields) | Calories 580 → 570; fat cal 140 → 160; fat 16 → 17; sat 9 → 11; chol 10 → 15; sodium 1330 → 1290; carbs 103 → 94; fiber 2 → 7; sugar 59 → 38; protein 8 → 10. Only trans fat (0) matches. The current product's profile differs substantially from 2021 — consistent with a recipe/formula change over five years; **no cause is asserted** beyond the numbers. |
| Breakfast Platter | #24 with Bacon | **Historical difference** (7 fields) | Calories 600 → 655; fat cal 340 → 380; fat 38 → 43; sat 16 → 15; sodium 1120 → 1220; carbs 39 → 38; protein 28 → 29. **Cholesterol 655 identical** (see §4.2); trans fat (0), fiber (1), and sugar (5) also identical. |

**Summary:** 2 full matches · 12 historical differences (mostly small; Cinnamon Roll is the outlier) · 1 not comparable (configuration) · 0 items absent from the PDF. All 15 items have a matching or near-matching 2021 entry.

## 4. Cholesterol investigation

### 4.1 The "(g)" unit label
- **Current official dialogs (2026-11-22): all 15 items label the row "Cholesterol (g)".**
- **Historical official PDF (2021): the column is "Cholesterol (mg)".**
- **Values:** the current numeric values equal the PDF's (mg) values in **13 of 15** items exactly (exceptions: Cinnamon Roll 10 → 15, a genuine value difference; Breakfast on a Bun — not comparable by configuration, its 250 sits between the PDF's bacon 230 and sausage 265 rows).
- **Finding:** the evidence strongly indicates the current website's "(g)" is a **unit-labelling error on the official site**, and the numbers themselves are the long-standing milligram figures. **Classification: unresolved at the source.** Per policy, no value has been converted or corrected; the label is preserved as displayed in all records, and cholesterol must not be published from the current dialogs without an explicit as-displayed caveat.

### 4.2 Breakfast Platter cholesterol 655 — earlier suspicion superseded by evidence
- Phase 3D flagged that the Platter's cholesterol (655) exactly equals its current calories (655), suggesting the calorie value might have been copied into the cholesterol field.
- **The 2021 PDF lists Breakfast Platter with Bacon cholesterol as 655 (mg) — while its 2021 calories were 600.** The cholesterol figure therefore predates the current calorie value by over five years; the present-day equality is a **coincidence produced by the calorie figure changing (600 → 655), not by a copy error**.
- The Phase 3D suspicion is therefore **not supported** and is superseded by this finding. (The 3D report itself is preserved unedited, per instructions; this section is the correction of record.) The value 655 remains flagged only for the "(g)" label issue in §4.1.

### 4.3 Taquito with Cheese cholesterol 345
- The PDF's "#20 Taquito with Cheese & Sausage" row lists cholesterol **345 (mg)** — identical to the current dialog's 345. The Bacon variant also lists 345.
- **Finding:** 345 is the long-standing official figure for this item family, not a 2026 anomaly. It is high relative to other items but is corroborated by the historical official document. Flag retained only for the "(g)" label (§4.1).

### 4.4 Standing conclusion on cholesterol
Current cholesterol **values** are corroborated by the historical official PDF in every comparable case; the current **unit label** conflicts with the historical document. Both observations are preserved. The conflict is **unresolved** (only Whataburger can fix its label) and cholesterol stays out of public claims unless presented with the as-displayed caveat and the PDF corroboration noted.

## 5. Ingredient anomaly findings

All wording below is the official source's own, preserved verbatim in the phase reports; nothing was rewritten.

1. **Breakfast on a Bun — "Hash Brown" entry (Phase 3D).** The ingredient list contains an entry labelled "Hash Brown" whose contents are the **bun-oil text** (soybean oil, soy lecithin, natural & artificial flavor, TBHQ, beta carotene, dimethylpolysiloxane — "Contains: soybean"). The label and contents do not match, and no actual hash-brown ingredient text appears. **Questionable because:** a reader relying on it would learn nothing about the hash brown component, and the base build's "What's On It" does not list a hash brown at all. Classification: source data-entry error, unresolved at source.
2. **Breakfast on a Bun — Creamy Pepper Sauce entry (Phase 3D).** A full Creamy Pepper Sauce ingredient entry appears in the item's ingredient list although Creamy Pepper is **not** in the base build's "What's On It" (bun, sausage, egg, cheese). **Questionable because:** the ingredient list overstates the base build's contents (it may be inherited from a shared template that also serves the Ranchero variant — recorded as a possibility, not asserted as fact).
3. **Sweet & Spicy Bacon Burger — Bun Oil and Mustard wording (Phase 3C).** Its Bun Oil text ("Soybean oil, soy lecithin, natural and artificial flavor, TBHQ added to protect flavor, beta carotene (color), dimethylpolysiloxane, an antifoaming agent added") omits "Liquid and hydrogenated" and reorders additives versus the same component on the other items; its Mustard text adds "spices, garlic powder, and natural flavors" not present in the Mustard text elsewhere. **Questionable because:** identical named components carry different ingredient statements across items on the same official system; at most one wording can be the current formulation, and the source does not say which.
4. **Avocado Bacon Burger — double comma (Phase 3C).** The American Cheese entry reads "…Citric Acid, Artificial Color, **Acetic Acid,,** Enzymes, Lecithin." — a literal double comma, and this item's cheese entry also differs in form ("American Cheese" with capitalised ingredient style) from the "Sliced American Cheese" entry on other items. A typographical defect, preserved as displayed.
5. **Other discrepancies across the 15 reports (for completeness):**
   - Triple Meat's ingredient list omits the Bun Oil entry present for the other bun burgers (3B).
   - Cinnamon Roll's single-paragraph ingredient text contains an unclosed parenthesis and "powdered sugar (sugar cornstarch)" without a comma (3D).
   - Breakfast on a Bun's bun text has spacing defects ("folic acid),water,") (3D).
   - Category tiles spell "Whataburger Junior." where item pages use "Whataburger Jr.®" (3C); tile price/calorie lines disagreed with item pages on all five 3B items and are layout-dependent (3B/3C/3D).
   - Patty Melt recipe slug says "single" while the default build and the historical PDF both describe the larger build (3B, §3 above).
   - Sweet & Spicy's allergen list is displayed in a different order (Soy first) than the other items' (3C) — order only; the set is consistent with its ingredients.
   - Several items show a "Your Item includes: Ice (Regular)" line that appears to be a page artifact rather than product information (3A–3C).
   - Allergen sets themselves were internally consistent with each item's ingredients in all 15 records (e.g., Milk appears exactly where cheese is in the build; Egg where egg/sauce components require it) — no allergen-set contradiction was found.

## 6. Permanent source policy (established by this phase)

**Source hierarchy:**
1. **Current official individual item page and its nutrition dialog, with the restaurant selected** (reference store #111) — the primary evidence for item existence, price, nutrition, allergens, ingredients.
2. **Official location pages** — store identity, addresses, and per-service hours.
3. **Official Whataburger announcements** (Stories, press) — limited-time offers and official promotions.
4. **Official nutrition PDFs** — historical or supplementary evidence, weighted by their date (the current known PDF is dated March 29, 2021 and is historical).
5. **Competitor websites** — competitor research only; never evidence for our figures.

**Conflict rules:**
- When official sources conflict, **preserve both observations** with source and date for each.
- **Never silently choose or correct a value.** (Worked example: cholesterol "(g)" vs "(mg)" — §4.1.)
- Mark suspicious values clearly in the record.
- Keep unresolved values out of public claims, or publish only with the conflict stated.
- A category tile is discovery evidence only; the item page + dialog is the verification source.
- Historical values are never presented as current or location-specific.

**Standardized research viewport: 1920 × 1000 CSS pixels** (the 1440 × 900 requested in Phase 3D was unavailable in the research browser; 1920 × 1000 was the actual, consistent viewport in Phases 3C–3D and is adopted as the documented standard for this tooling).

## 7. Files created or modified in this phase

- **Created:** `docs/verification/phase-3e-source-reconciliation.md` (this file).
- **Modified:** `docs/data-sources.md` — appended the permanent source hierarchy, conflict rules, and viewport standard (§6), plus a dated note recording the direct inspection of the official nutrition PDF (accessible; dated March 29, 2021; cholesterol in mg) and the §4.2 correction of record.
- **No other file was changed.** No application code, no `lib/menu-data.ts`, no pages or components. Earlier verification reports are unedited.

## 8. Conclusion

The 15 current verification records hold up well against the historical official document: 2 items match the 2021 PDF on every comparable field, 12 differ in a handful of fields (the expected drift over five years, plus one substantial recipe-era change — the Cinnamon Roll), and 1 cannot be compared by configuration. The two scariest-looking current values (cholesterol 655 and 345) turn out to be the official figures since 2021; the one genuine unresolved defect is the current website's "(g)" cholesterol label, which conflicts with the PDF's "(mg)" and remains flagged, uncorrected, and excluded from public claims. The reconciliation also corrected one of our own earlier suspicions with evidence (§4.2) — which is what this process is for.

**Reconciliation complete. Awaiting approval before any further phase.**
