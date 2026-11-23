# Monday Verification Sprint — Capture Template

30 minutes. Verify via the official menu's per-item nutrition view in a live browser.
Checked 2026-10-18: https://whataburger.com/menu?unitNum=83 does NOT render a menu
directly — it redirects to a "Find Your Menu" location picker (no unit #83 appeared
in a Corpus Christi search). Start at https://whataburger.com/ , pick a restaurant,
then navigate the menu in-app. Deep-linking to an item's recipe URL hung on a
loading spinner — use in-app navigation only.
Path that works (verified 2026-10-18 in a logged-out browser): pick location →
category page (e.g. Burgers) → "View [item]" → "Choose Your Meal" dialog (pick
e.g. "[item] Only") → item page shows price, calories, "What's On It", and
customization groups → click "Show Nutrition" directly under the price/calorie
line → "Nutrition & Allergen Information" dialog with nutrition facts, allergens
(with a cross-contact disclaimer), and expandable full ingredients per component.
For French Fries: note whether you opened it via a meal combo or as a side-only
item, and record the exact size the view shows.
Do NOT copy figures from third-party menu sites. If two official views conflict,
log the conflict in `docs/data-sources.md` and publish neither.

## Item 1 — Whataburger

- Exact official name: ______________________________
- Source URL + date checked (2026-10-__) + location context: ______________________________
- Price shown (this location only): ______________________________
- Calories / protein / sodium / fat / carbs: ______________________________
- Allergens flagged + ingredients listed? ______________________________
- Limited-time note: ______________________________

## Item 2 — Honey Butter Chicken Biscuit

- Exact official name: ______________________________
- Source URL + date checked (2026-10-__) + location context: ______________________________
- Price shown (this location only): ______________________________
- Calories / protein / sodium / fat / carbs: ______________________________
- Allergens flagged + ingredients listed? ______________________________
- Limited-time note: ______________________________

## Item 3 — French Fries (record the size)

- Exact official name + size (e.g. Medium): ______________________________
- Source URL + date checked (2026-10-__) + location context: ______________________________
- Price shown (this location only): ______________________________
- Calories / protein / sodium / fat / carbs: ______________________________
- Allergens flagged + ingredients listed? ______________________________
- Limited-time note: ______________________________

## After the sprint

For each verified item, in `lib/menu-data.ts` set the value, `sourceUrl`,
`lastChecked`, and `verificationStatus: "verified"`. Only then does the
`/nutrition` compare tool have anything to compare.
