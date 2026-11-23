/**
 * Burgers — transcribed from the Phase 3A pilot and Phase 3B/3C verification
 * reports (docs/verification/), dialog-verified 2026-11-22 at Store #111.
 *
 * Values are exactly as displayed at the source. Cholesterol keeps its
 * displayed unit "g" (unresolved conflict with the 2021 PDF's mg — never
 * converted). Tile-vs-page disagreements and wording defects recorded in
 * the reports are preserved in `flags`.
 */

import type { Product } from "./types";
import { dialogEvidence, appEvidence2026_10_21 } from "./evidence";

/* ---- Shared ingredient entries, transcribed verbatim from the reports ---- */

const LARGE_WHITE_BUN =
  "Large White Bun: Unbleached enriched flour (wheat flour, malted barley flour, niacin, reduced iron, thiamin mononitrate, riboflavin, folic acid), water, high fructose corn syrup, yeast, soybean oil, contains 2% or less of each of the following: wheat gluten, salt, dough conditioners (contains one or more of the following: sodium stearoyl lactylate, calcium stearoyl lactylate, monoglycerides, mono- and diglycerides, distilled monoglycerides, calcium peroxide, calcium iodate, datem, ethoxylated mono- and diglycerides, enzymes, ascorbic acid), monocalcium phosphate, sesame flour, soy lecithin, calcium propionate (to retard spoilage) — Contains: wheat, soy, sesame — Contains a bioengineered food ingredient";

const SMALL_WHITE_BUN =
  "Small White Bun: Unbleached enriched flour (wheat flour, malted barley flour, niacin, reduced iron, thiamin mononitrate, riboflavin, folic acid), water, high fructose corn syrup, yeast, soybean oil, contains 2% or less of each of the following: wheat gluten, salt, dough conditioners (contains one or more of the following: sodium stearoyl lactylate, calcium stearoyl lactylate, monoglycerides, mono- and diglycerides, distilled monoglycerides, calcium peroxide, calcium iodate, datem, ethoxylated mono- and diglycerides, enzymes, ascorbic acid), monocalcium phosphate, sesame flour, soy lecithin, calcium propionate (to retard spoilage) — Contains: wheat, soy, sesame — Contains a bioengineered food ingredient";

const BEEF_PATTY = "Beef Patty: USDA inspected 100% ground beef.";

const BUN_OIL =
  "Bun Oil: Liquid and hydrogenated soybean oil, soy lecithin, natural & artificial flavor, beta-carotene (color), TBHQ and citric acid added to protect flavor, dimethylpolysiloxane, an anti-foaming agent added.";

const MUSTARD =
  "Mustard: Water, vinegar, mustard seed, salt, turmeric, garlic, oleoresin paprika (color).";

const ICEBERG_LETTUCE = "Iceberg Lettuce: U.S. No. 1 crisphead (Iceberg) lettuce.";

const TOMATO =
  "Tomato: U.S. No. 1 tomatoes coated with vegetable-, petroleum-, beeswax-, and/or shellack-based wax or resin.";

const PICKLES =
  "Pickles: Sliced cucumbers, water, vinegar, salt, alum, calcium chloride, natural flavoring, sodium benzoate and potassium sorbate (preservatives), oleoresin turmeric & yellow #5 (colors), polysorbate 80 (emulsifier).";

const DICED_ONIONS = "Diced Onions: Diced, U.S. jumbo yellow onions.";

const SPECIAL_SEASONING = "Special Seasoning: Salt (yellow prussiate of soda added) and pepper.";

const SLICED_AMERICAN_CHEESE =
  "Sliced American Cheese: Cultured milk and skim milk, cream, sodium citrate, salt, sodium phosphate, sorbic acid (preservative), lactic acid, enzymes, artificial color, soy lecithin.";

const BACON =
  "Bacon: Bacon cured with Water, Salt, Sugar, Natural Smoke Flavor, Sodium Phosphates, Sodium Erythorbate, Sodium Nitrite.";

const TEXAS_TOAST =
  "Texas Toast: Unbleached enriched flour (wheat flour, malted barley flour, niacin, reduced iron, thiamin mononitrate, riboflavin, folic acid), water, high fructose corn syrup, contains 2% or less of each of the following: yeast, salt, soybean oil, wheat gluten, dough conditioners (contains one or more of the following: sodium stearoyl lactylate, calcium stearoyl lactylate, monoglycerides and/or diglycerides, calcium peroxide, calcium iodate, datem, ethoxylated, mono- and diglycerides, enzymes), soy flour, yeast food (ammonium sulfate), monocalcium phosphate, calcium sulfate, soy lecithin, calcium propionate (to retard spoilage). Can also contain: citric acid, potassium iodate, cornstarch, and calcium phosphate. Note: Toasted using bun oil. Manufactured in a facility that uses wheat, milk, eggs, soy and tree nuts.";

const CREAMY_PEPPER_SAUCE =
  "Creamy Pepper Sauce: Soybean oil, water, distilled vinegar, high fructose corn syrup, egg yolk, buttermilk powder, salt, spices, modified food starch, dehydrated onion, dehydrated garlic, chipotle peppers, monosodium glutamate, phosphoric acid, xanthan gum, lemon juice concentrate, natural flavors, sodium benzoate and potassium sorbate as preservatives, calcium disodium EDTA to protect flavor. Contains: Soy, Egg, Milk, Monosodium Glutamate.";

const MONTEREY_JACK_CHEESE =
  "Monterey Jack Cheese: Cultured milk and skim milk, water, cream, sodium citrate, salt, sodium phosphate, sorbic acid (preservative), lactic acid, enzymes, artificial color, soy lecithin.";

const CHOLESTEROL_UNIT_FLAG =
  "Cholesterol is labelled \"Cholesterol (g)\" in the official dialog — recorded exactly as displayed; the unit conflicts with the 2021 official PDF's mg and is unresolved (never converted).";

const SUMMARY_HEADER_FLAG =
  "Total fat and total carbohydrates appear only in the dialog's summary header at source; there are no detail rows for them.";

const BURGERS_PATH =
  "whataburger.com/locations/111/menu → Burgers category (/locations/111/menu/categories/burgers-1) → item → \"Choose Your Meal\" dialog → burger-only option → item page → \"Show Nutrition\" → \"Nutrition & Allergen Information\" dialog";

export const BURGER_PRODUCTS: Product[] = [
  {
    id: "whataburger",
    slug: "whataburger",
    name: "Whataburger®",
    aliases: ["Whataburger #1"],
    category: "burgers",
    kind: "standalone",
    listingStatus: "current",
    featured: true,
    description:
      "The classic single-patty burger on a large bun with mustard, lettuce, tomato, pickles, and diced onions.",
    availabilityNote: "All-day menu at the reference store.",
    evidence: dialogEvidence(
      `${BURGERS_PATH} (Phase 3A pilot; values are for the "Whataburger® Only" base item — Whatameal variant not read)`
    ),
    configurations: [
      {
        id: "default",
        label: "Default build",
        priceUsd: 5.59,
        priceStatus: "verified",
        nutrition: {
          servingWeightGrams: 316,
          calories: 590,
          caloriesFromFat: 230,
          totalFatGrams: 25,
          saturatedFatGrams: 8,
          transFatGrams: 1,
          cholesterolValue: 45,
          cholesterolUnitAsDisplayed: "g",
          sodiumMg: 1220,
          carbohydratesGrams: 62,
          fiberGrams: 4,
          sugarsGrams: 12,
          proteinGrams: 29,
        },
        nutritionStatus: "verified",
        allergensListed: ["Wheat", "Soy", "Gluten", "Sesame"],
        allergensStatus: "verified",
        ingredients: [
          LARGE_WHITE_BUN,
          BEEF_PATTY,
          BUN_OIL,
          MUSTARD,
          ICEBERG_LETTUCE,
          TOMATO,
          PICKLES,
          DICED_ONIONS,
          SPECIAL_SEASONING,
        ],
        ingredientsStatus: "verified",
        build: [
          "Large Bun (5\")",
          "Large Beef Patty (5\") (1)",
          "Tomato (Regular)",
          "Lettuce (Regular)",
          "Pickles (Regular)",
          "Diced Onions (Regular)",
          "Mustard (Regular)",
        ],
        flags: [
          CHOLESTEROL_UNIT_FLAG,
          SUMMARY_HEADER_FLAG,
          "The item page also showed a line \"Your Item includes: Ice (Regular)\" — recorded in the pilot report as displayed; it appears to be a page artifact for the burger-only option and is not interpreted as product information.",
          "No official description is shown on the item page; the description here is this site's own copy.",
        ],
      },
    ],
    historicalNotes: [
      "2026-10-18 observation at Store #111: $5.59 / 590 Cal — confirmed exactly by the 2026-11-22 pilot read (price and calories match); retained as a historical observation.",
    ],
  },
  {
    id: "double-meat",
    slug: "double-meat-whataburger",
    name: "Double Meat Whataburger®",
    category: "burgers",
    kind: "standalone",
    listingStatus: "current",
    featured: true,
    description:
      "The classic burger build with two large beef patties, mustard, lettuce, tomato, pickles, and diced onions.",
    availabilityNote: "All-day menu at the reference store.",
    evidence: dialogEvidence(`${BURGERS_PATH} (Phase 3B)`),
    configurations: [
      {
        id: "default",
        label: "Default build",
        priceUsd: 7.19,
        priceStatus: "verified",
        nutrition: {
          servingWeightGrams: 400,
          calories: 835,
          caloriesFromFat: 400,
          totalFatGrams: 44,
          saturatedFatGrams: 14,
          transFatGrams: 2,
          cholesterolValue: 85,
          cholesterolUnitAsDisplayed: "g",
          sodiumMg: 1470,
          carbohydratesGrams: 62,
          fiberGrams: 4,
          sugarsGrams: 12,
          proteinGrams: 47,
        },
        nutritionStatus: "verified",
        allergensListed: ["Wheat", "Soy", "Gluten", "Sesame"],
        allergensStatus: "verified",
        ingredients: [
          LARGE_WHITE_BUN,
          BEEF_PATTY,
          BUN_OIL,
          MUSTARD,
          ICEBERG_LETTUCE,
          TOMATO,
          PICKLES,
          DICED_ONIONS,
          SPECIAL_SEASONING,
        ],
        ingredientsStatus: "verified",
        build: [
          "Large Bun (5\")",
          "Large Beef Patty (5\") (2)",
          "Tomato (Regular)",
          "Lettuce (Regular)",
          "Pickles (Regular)",
          "Diced Onions (Regular)",
          "Mustard (Regular)",
        ],
        flags: [
          CHOLESTEROL_UNIT_FLAG,
          SUMMARY_HEADER_FLAG,
          "Category tile displayed $7.49 | 830 Cal, conflicting with the item page's $7.19 | 835 Cal (Phase 3B §5). Both values are preserved in the report; the item-page value is the record used here.",
        ],
      },
    ],
  },
  {
    id: "triple-meat",
    slug: "triple-meat-whataburger",
    name: "Triple Meat Whataburger®",
    category: "burgers",
    kind: "standalone",
    listingStatus: "current",
    description:
      "The classic burger build with three large beef patties — the largest standard burger in the lineup.",
    availabilityNote: "All-day menu at the reference store.",
    evidence: dialogEvidence(`${BURGERS_PATH} (Phase 3B)`),
    configurations: [
      {
        id: "default",
        label: "Default build",
        priceUsd: 9.19,
        priceStatus: "verified",
        nutrition: {
          servingWeightGrams: 484,
          calories: 1075,
          caloriesFromFat: 570,
          totalFatGrams: 63,
          saturatedFatGrams: 20,
          transFatGrams: 3,
          cholesterolValue: 130,
          cholesterolUnitAsDisplayed: "g",
          sodiumMg: 1720,
          carbohydratesGrams: 62,
          fiberGrams: 4,
          sugarsGrams: 12,
          proteinGrams: 65,
        },
        nutritionStatus: "verified",
        allergensListed: ["Wheat", "Soy", "Gluten", "Sesame"],
        allergensStatus: "verified",
        ingredients: [
          "Beef Patty, Large: USDA inspected 100% ground beef.",
          LARGE_WHITE_BUN,
          MUSTARD,
          ICEBERG_LETTUCE,
          TOMATO,
          PICKLES,
          DICED_ONIONS,
          SPECIAL_SEASONING,
        ],
        ingredientsStatus: "verified",
        build: [
          "Large Bun (5\")",
          "Large Beef Patty (5\") (3)",
          "Tomato (Regular)",
          "Lettuce (Regular)",
          "Pickles (Regular)",
          "Diced Onions (Regular)",
          "Mustard (Regular)",
        ],
        flags: [
          CHOLESTEROL_UNIT_FLAG,
          SUMMARY_HEADER_FLAG,
          "Category tile displayed $8.89 | 1090 Cal, conflicting with the item page's $9.19 | 1075 Cal (Phase 3B §5). Both values are preserved in the report; the item-page value is the record used here.",
          "As displayed, this item's ingredient list contains no \"Bun Oil\" entry, unlike the other bun-based burgers (Phase 3B §3.2). Recorded as shown; not interpreted.",
        ],
      },
    ],
  },
  {
    id: "jalapeno-cheese",
    slug: "jalapeno-cheese-whataburger",
    name: "Jalapeño & Cheese Whataburger®",
    category: "burgers",
    kind: "standalone",
    listingStatus: "current",
    description:
      "The classic burger build with American cheese and jalapeños added for heat.",
    availabilityNote: "All-day menu at the reference store.",
    evidence: dialogEvidence(`${BURGERS_PATH} (Phase 3B)`),
    configurations: [
      {
        id: "default",
        label: "Default build",
        priceUsd: 6.79,
        priceStatus: "verified",
        nutrition: {
          servingWeightGrams: 352,
          calories: 680,
          caloriesFromFat: 290,
          totalFatGrams: 32,
          saturatedFatGrams: 12,
          transFatGrams: 1,
          cholesterolValue: 65,
          cholesterolUnitAsDisplayed: "g",
          sodiumMg: 1800,
          carbohydratesGrams: 63,
          fiberGrams: 4,
          sugarsGrams: 12,
          proteinGrams: 34,
        },
        nutritionStatus: "verified",
        allergensListed: ["Wheat", "Soy", "Gluten", "Sesame", "Milk"],
        allergensStatus: "verified",
        ingredients: [
          LARGE_WHITE_BUN,
          BEEF_PATTY,
          BUN_OIL,
          SLICED_AMERICAN_CHEESE,
          "Jalapenos: Whole and sliced Jalapeno Peppers, water, vinegar, salt, calcium chloride, sodium benzoate and potassium sorbate (preservatives), calcium disodium EDTA (to preserve color).",
          MUSTARD,
          ICEBERG_LETTUCE,
          TOMATO,
          PICKLES,
          DICED_ONIONS,
          SPECIAL_SEASONING,
        ],
        ingredientsStatus: "verified",
        build: [
          "Large Bun (5\")",
          "Large Beef Patty (5\") (1)",
          "American Cheese (1 Slice)",
          "Jalapenos (1)",
          "Tomato (Regular)",
          "Lettuce (Regular)",
          "Pickles (Regular)",
          "Diced Onions (Regular)",
          "Mustard (Regular)",
        ],
        flags: [
          CHOLESTEROL_UNIT_FLAG,
          SUMMARY_HEADER_FLAG,
          "Category tile displayed $6.49 | 680 Cal — the price conflicts with the item page's $6.79 while the calories agree (Phase 3B §5). Both values are preserved in the report; the item-page value is the record used here.",
        ],
      },
    ],
  },
  {
    id: "bacon-cheese",
    slug: "bacon-cheese-whataburger",
    name: "Bacon & Cheese Whataburger®",
    category: "burgers",
    kind: "standalone",
    listingStatus: "current",
    description:
      "The classic burger build with American cheese and three bacon slices.",
    availabilityNote: "All-day menu at the reference store.",
    evidence: dialogEvidence(`${BURGERS_PATH} (Phase 3B)`),
    configurations: [
      {
        id: "default",
        label: "Default build",
        priceUsd: 7.69,
        priceStatus: "verified",
        nutrition: {
          servingWeightGrams: 354,
          calories: 750,
          caloriesFromFat: 330,
          totalFatGrams: 37,
          saturatedFatGrams: 14,
          transFatGrams: 1,
          cholesterolValue: 80,
          cholesterolUnitAsDisplayed: "g",
          sodiumMg: 1910,
          carbohydratesGrams: 62,
          fiberGrams: 4,
          sugarsGrams: 12,
          proteinGrams: 39,
        },
        nutritionStatus: "verified",
        allergensListed: ["Wheat", "Soy", "Gluten", "Sesame", "Milk"],
        allergensStatus: "verified",
        ingredients: [
          LARGE_WHITE_BUN,
          BEEF_PATTY,
          BUN_OIL,
          SLICED_AMERICAN_CHEESE,
          BACON,
          MUSTARD,
          ICEBERG_LETTUCE,
          TOMATO,
          PICKLES,
          DICED_ONIONS,
          SPECIAL_SEASONING,
        ],
        ingredientsStatus: "verified",
        build: [
          "Large Bun (5\")",
          "Large Beef Patty (5\") (1)",
          "American Cheese (1 Slice)",
          "Bacon Slices (3)",
          "Tomato (Regular)",
          "Lettuce (Regular)",
          "Pickles (Regular)",
          "Diced Onions (Regular)",
          "Mustard (Regular)",
        ],
        flags: [
          CHOLESTEROL_UNIT_FLAG,
          SUMMARY_HEADER_FLAG,
          "Category tile displayed $7.49 | 750 Cal — the price conflicts with the item page's $7.69 while the calories agree (Phase 3B §5). Both values are preserved in the report; the item-page value is the record used here.",
        ],
      },
    ],
  },
  {
    id: "patty-melt",
    slug: "whataburger-patty-melt",
    name: "Whataburger® Patty Melt",
    category: "burgers",
    kind: "standalone",
    listingStatus: "current",
    featured: true,
    description:
      "Beef patties with Monterey Jack cheese and grilled onions on Texas toast with creamy pepper sauce.",
    availabilityNote: "All-day menu at the reference store.",
    evidence: dialogEvidence(`${BURGERS_PATH} (Phase 3B)`),
    configurations: [
      {
        id: "default",
        label: "Default build",
        priceUsd: 8.79,
        priceStatus: "verified",
        nutrition: {
          servingWeightGrams: 331,
          calories: 950,
          caloriesFromFat: 550,
          totalFatGrams: 61,
          saturatedFatGrams: 21,
          transFatGrams: 2,
          cholesterolValue: 125,
          cholesterolUnitAsDisplayed: "g",
          sodiumMg: 1760,
          carbohydratesGrams: 45,
          fiberGrams: 1,
          sugarsGrams: 6,
          proteinGrams: 49,
        },
        nutritionStatus: "verified",
        allergensListed: ["Wheat", "Soy", "Gluten", "Milk", "Egg"],
        allergensStatus: "verified",
        ingredients: [
          BEEF_PATTY,
          TEXAS_TOAST,
          BUN_OIL,
          CREAMY_PEPPER_SAUCE,
          DICED_ONIONS,
          MONTEREY_JACK_CHEESE,
        ],
        ingredientsStatus: "verified",
        build: [
          "Texas Toast",
          "Large Beef Patty (5\") (2)",
          "Monterey Jack Cheese (2 Slices)",
          "Grilled Onions (Regular)",
          "Creamy Pepper (Regular)",
        ],
        flags: [
          CHOLESTEROL_UNIT_FLAG,
          SUMMARY_HEADER_FLAG,
          "Category tile displayed $7.39 | 760 Cal, conflicting with the item page's $8.79 | 950 Cal — the largest tile/page gap in Phase 3B (§5). Both values are preserved in the report; the item-page value is the record used here.",
          "The item page's default build contains TWO patties (and 2 cheese slices) although its recipe slug reads \"patty-melt-single-145\" — the price and nutrition here describe the default two-patty build as displayed (Phase 3B §3.5).",
          "The category label for this item (\"Whataburger Patty Melt\") carries no ® and no number badge, unlike the other Phase 3B items.",
          "No Sesame is listed in this item's allergen list, unlike the other Phase 3B burgers — recorded as displayed.",
        ],
      },
    ],
  },
  {
    id: "jr",
    slug: "whataburger-jr",
    name: "Whataburger Jr.®",
    category: "burgers",
    kind: "standalone",
    listingStatus: "current",
    description:
      "A smaller version of the classic burger, with one small patty on a small bun and the standard toppings.",
    availabilityNote: "All-day menu at the reference store.",
    evidence: dialogEvidence(`${BURGERS_PATH} (Phase 3C)`),
    configurations: [
      {
        id: "default",
        label: "Default build",
        priceUsd: 3.99,
        priceStatus: "verified",
        nutrition: {
          servingWeightGrams: 158,
          calories: 310,
          caloriesFromFat: 100,
          totalFatGrams: 11,
          saturatedFatGrams: 3,
          transFatGrams: 0,
          cholesterolValue: 20,
          cholesterolUnitAsDisplayed: "g",
          sodiumMg: 580,
          carbohydratesGrams: 36,
          fiberGrams: 2,
          sugarsGrams: 6,
          proteinGrams: 14,
        },
        nutritionStatus: "verified",
        allergensListed: ["Wheat", "Soy", "Gluten", "Sesame"],
        allergensStatus: "verified",
        ingredients: [
          "Beef Patty, Small: USDA inspected 100% ground beef.",
          SMALL_WHITE_BUN,
          "Bun Oil for Small White Bun: Liquid and hydrogenated soybean oil, soy lecithin, natural & artificial flavor, beta-carotene (color), TBHQ and citric acid added to protect flavor, dimethylpolysiloxane, an anti-foaming agent added.",
          MUSTARD,
          ICEBERG_LETTUCE,
          TOMATO,
          PICKLES,
          DICED_ONIONS,
          SPECIAL_SEASONING,
        ],
        ingredientsStatus: "verified",
        build: [
          "Small Bun (4\")",
          "Small Beef Patty (4\") (1)",
          "Tomato (Regular)",
          "Lettuce (Regular)",
          "Pickles (Regular)",
          "Diced Onions (Regular)",
          "Mustard (Regular)",
        ],
        flags: [
          CHOLESTEROL_UNIT_FLAG,
          SUMMARY_HEADER_FLAG,
          "The category tile spells the name \"Whataburger Junior.\" while the item page uses \"Whataburger Jr.®\" — name-form difference recorded in Phase 3C §7.",
          "Tile price/calories were not displayed in the Phase 3C session's (wide) layout, so no tile-vs-page comparison was possible for this item; tile display is layout-dependent (Phase 3C §4).",
        ],
      },
    ],
  },
  {
    id: "double-jr",
    slug: "double-meat-whataburger-jr",
    name: "Double Meat Whataburger Jr.®",
    category: "burgers",
    kind: "standalone",
    listingStatus: "current",
    description:
      "The Jr. burger build with two small beef patties on a small bun and the standard toppings.",
    availabilityNote: "All-day menu at the reference store.",
    evidence: dialogEvidence(`${BURGERS_PATH} (Phase 3C)`),
    configurations: [
      {
        id: "default",
        label: "Default build",
        priceUsd: 4.99,
        priceStatus: "verified",
        nutrition: {
          servingWeightGrams: 198,
          calories: 420,
          caloriesFromFat: 180,
          totalFatGrams: 20,
          saturatedFatGrams: 6,
          transFatGrams: 1,
          cholesterolValue: 40,
          cholesterolUnitAsDisplayed: "g",
          sodiumMg: 700,
          carbohydratesGrams: 36,
          fiberGrams: 2,
          sugarsGrams: 6,
          proteinGrams: 23,
        },
        nutritionStatus: "verified",
        allergensListed: ["Wheat", "Soy", "Gluten", "Sesame"],
        allergensStatus: "verified",
        ingredients: [
          "Beef Patty, Small: USDA inspected 100% ground beef.",
          SMALL_WHITE_BUN,
          "Bun Oil for Small White Bun: Liquid and hydrogenated soybean oil, soy lecithin, natural & artificial flavor, beta-carotene (color), TBHQ and citric acid added to protect flavor, dimethylpolysiloxane, an anti-foaming agent added.",
          MUSTARD,
          ICEBERG_LETTUCE,
          TOMATO,
          PICKLES,
          DICED_ONIONS,
          SPECIAL_SEASONING,
        ],
        ingredientsStatus: "verified",
        ingredientsNote:
          "The Phase 3C report records this item's ingredient component set and texts as identical to the Whataburger Jr. (§3.1 of that report) and reproduces them there to avoid divergence between two copies of the same evidence.",
        build: [
          "Small Bun (4\")",
          "Small Beef Patty (4\") (2)",
          "Tomato (Regular)",
          "Lettuce (Regular)",
          "Pickles (Regular)",
          "Diced Onions (Regular)",
          "Mustard (Regular)",
        ],
        flags: [
          CHOLESTEROL_UNIT_FLAG,
          SUMMARY_HEADER_FLAG,
          "The category tile spells the name \"Double Meat Whataburger Junior.\" while the item page uses \"Double Meat Whataburger Jr.®\" — name-form difference recorded in Phase 3C §7.",
          "Tile price/calories were not displayed in the Phase 3C session's (wide) layout, so no tile-vs-page comparison was possible for this item; tile display is layout-dependent (Phase 3C §4).",
        ],
      },
    ],
  },
  {
    id: "avocado-bacon",
    slug: "avocado-bacon-burger",
    name: "Avocado Bacon Burger",
    category: "burgers",
    kind: "standalone",
    listingStatus: "current",
    description:
      "A beef patty on Texas toast with American cheese, bacon, avocado, tomato, onions, and creamy pepper sauce.",
    availabilityNote: "All-day menu at the reference store.",
    evidence: dialogEvidence(`${BURGERS_PATH} (Phase 3C)`),
    configurations: [
      {
        id: "default",
        label: "Default build",
        priceUsd: 8.49,
        priceStatus: "verified",
        nutrition: {
          servingWeightGrams: 327,
          calories: 815,
          caloriesFromFat: 440,
          totalFatGrams: 49,
          saturatedFatGrams: 16,
          transFatGrams: 1,
          cholesterolValue: 85,
          cholesterolUnitAsDisplayed: "g",
          sodiumMg: 1510,
          carbohydratesGrams: 51,
          fiberGrams: 4,
          sugarsGrams: 7,
          proteinGrams: 37,
        },
        nutritionStatus: "verified",
        allergensListed: ["Wheat", "Soy", "Gluten", "Milk", "Egg"],
        allergensStatus: "verified",
        ingredients: [
          BEEF_PATTY,
          TEXAS_TOAST,
          BUN_OIL,
          "American Cheese: Cultured Milk and Skim Milk, Water, Cream, Sodium Citrate, Salt, Sodium Phosphate, Sorbic Acid (Preservative), Citric Acid, Artificial Color, Acetic Acid,, Enzymes, Lecithin.",
          BACON,
          CREAMY_PEPPER_SAUCE,
          TOMATO,
          DICED_ONIONS,
          "Avocado: Avocado, Citric Acid, Ascorbic Acid (to maintain color).",
        ],
        ingredientsStatus: "verified",
        build: [
          "Texas Toast",
          "Large Beef Patty (5\") (1)",
          "American Cheese (1 Slice)",
          "Bacon Slices (3)",
          "Avocado (1)",
          "Tomato (Regular)",
          "Diced Onions (Regular)",
          "Creamy Pepper (Regular)",
        ],
        flags: [
          CHOLESTEROL_UNIT_FLAG,
          SUMMARY_HEADER_FLAG,
          "The American Cheese ingredient text contains a literal double comma — \"Acetic Acid,,\" — reproduced exactly as displayed (Phase 3C §7).",
          "No lettuce appears in this item's displayed build (Phase 3C §3.3).",
          "No Sesame is listed in this item's allergen list — recorded as displayed.",
          "Tile price/calories were not displayed in the Phase 3C session's (wide) layout, so no tile-vs-page comparison was possible for this item; tile display is layout-dependent (Phase 3C §4).",
        ],
      },
    ],
  },
  {
    id: "sweet-spicy",
    slug: "sweet-spicy-bacon-burger",
    name: "Sweet & Spicy Bacon Burger",
    category: "burgers",
    kind: "standalone",
    listingStatus: "current",
    description:
      "Two beef patties with two cheeses, bacon, grilled onions, and a sweet-and-spicy pepper sauce.",
    availabilityNote: "All-day menu at the reference store.",
    evidence: dialogEvidence(`${BURGERS_PATH} (Phase 3C)`),
    configurations: [
      {
        id: "default",
        label: "Default build",
        priceUsd: 8.99,
        priceStatus: "verified",
        nutrition: {
          servingWeightGrams: 392,
          calories: 1095,
          caloriesFromFat: 560,
          totalFatGrams: 62,
          saturatedFatGrams: 23,
          transFatGrams: 2,
          cholesterolValue: 140,
          cholesterolUnitAsDisplayed: "g",
          sodiumMg: 2310,
          carbohydratesGrams: 69,
          fiberGrams: 3,
          sugarsGrams: 18,
          proteinGrams: 60,
        },
        nutritionStatus: "verified",
        allergensListed: ["Soy", "Wheat", "Gluten", "Sesame", "Milk"],
        allergensStatus: "verified",
        allergensNote:
          "Allergen order preserved as displayed at source (Soy first), which differs from the order used for the other burgers.",
        ingredients: [
          "Bun: Unbleached enriched flour (wheat flour, malted barley flour, niacin, reduced iron, thiamin mononitrate, riboflavin, folic acid), water, high fructose corn syrup, yeast, soybean oil, contains 2% or less of each of the following: wheat gluten, salt, dough conditioners (contains one or more of the following: sodium stearoyl lactylate, calcium stearoyl lactylate, monoglycerides, mono- and diglycerides, distilled monoglycerides, calcium peroxide, calcium iodate, datem, ethoxylated mono- and diglycerides, enzymes, ascorbic acid), monocalcium phosphate, sesame flour, soy lecithin, calcium propionate (to retard spoilage) — Contains: wheat, soy, sesame — Contains a bioengineered food ingredient",
          "Bun Oil: Soybean oil, soy lecithin, natural and artificial flavor, TBHQ added to protect flavor, beta carotene (color), dimethylpolysiloxane, an antifoaming agent added.",
          "Sweet and Spicy Pepper Sauce: Sugar, water, cider vinegar, corn syrup, green jalapeno pepper, apple juice concentrate, tomato paste, contains less than 2% of: food starch modified, salt, red bell pepper*, acetic acid, spice, sodium benzoate and potassium sorbate (as preservatives), konjac gum, xanthan gum. *Dehydrated.",
          BACON,
          "Onion: Diced yellow onions.",
          "Beef: 100% USDA-inspected pure beef. Special Seasoning: Salt (yellow prussiate of soda added) and pepper.",
          "Small American Cheese: Cultured milk and skim milk, water, cream, sodium citrate, salt, sodium phosphate, sorbic acid (preservative), citric acid, artificial color, acetic acid, enzymes, soy lecithin.",
          MONTEREY_JACK_CHEESE,
          "Mustard: Water, vinegar, mustard seed, salt, turmeric, spices, garlic powder, and natural flavors.",
        ],
        ingredientsStatus: "verified",
        build: [
          "Large Bun (5\")",
          "Large Beef Patty (5\") (2)",
          "American Cheese and Monterey Jack Cheese (1)",
          "Bacon Slices (3)",
          "Grilled Onions (Regular)",
          "Sweet & Spicy (Regular)",
          "Mustard (Regular)",
        ],
        flags: [
          CHOLESTEROL_UNIT_FLAG,
          SUMMARY_HEADER_FLAG,
          "The default base build contains TWO patties — the price and nutrition here describe that default build as displayed (Phase 3C §3.4).",
          "This item's Bun Oil ingredient text is worded differently from the same component on the other burgers (no \"liquid and hydrogenated\", different additive order), and its Mustard text adds \"spices, garlic powder, and natural flavors\" — the official source is inconsistent across items; both texts are recorded as displayed (Phase 3C §7).",
          "Sodium 2310 mg is the highest sodium value of any item verified in Phases 3A–3C, and cholesterol 140 the highest cholesterol value in those batches (Phase 3C §3.4/§7).",
          "Tile price/calories were not displayed in the Phase 3C session's (wide) layout, so no tile-vs-page comparison was possible for this item; tile display is layout-dependent (Phase 3C §4).",
        ],
      },
    ],
  },
  {
    id: "green-chile-double",
    slug: "green-chile-double",
    name: "Green Chile Double",
    category: "burgers",
    kind: "standalone",
    listingStatus: "unverified",
    description: "Double-patty burger with green chiles and cheese.",
    availabilityNote:
      "Availability may vary by location and season — not verified at the reference store.",
    evidence: {
      sourceType: "official-site-page",
      sourceDetail: "Listed in project data; not verified at the reference store.",
      sourceUrl: null,
      store: null,
      verifiedOn: null,
    },
    configurations: [
      {
        id: "default",
        label: "Default build",
        priceUsd: null,
        priceStatus: "unverified",
        nutrition: null,
        nutritionStatus: "unverified",
        allergensListed: null,
        allergensStatus: "unverified",
        ingredients: null,
        ingredientsStatus: "unverified",
        flags: [
          "Seasonal availability was flagged in this item's project data note (\"Availability may vary by location and season\"); it was excluded from the Phase 3B and Phase 3C core batches for that reason and has never been verified at the reference store. No figures may be published for it.",
        ],
      },
    ],
  },
  {
    id: "bacon-blaze-jalapeno-double",
    slug: "bacon-blaze-jalapeno-double",
    name: "Bacon Blaze Jalapeño Double",
    category: "burgers",
    kind: "standalone",
    listingStatus: "historical",
    limitedTime: true,
    description:
      "Limited-time double burger with bacon, jalapeños, and cheddar (2026 holiday lineup).",
    availabilityNote:
      "Limited time — read in the official app at the reference store on 2026-10-21; current availability is not verified.",
    evidence: appEvidence2026_10_21(
      "Official Whataburger app, Whataburger #111 (1521 Airline Rd, Corpus Christi, TX), read 2026-10-21 — price and calories only; the nutrition dialog was never opened."
    ),
    configurations: [
      {
        id: "default",
        label: "Default build",
        priceUsd: 10.29,
        priceStatus: "verified",
        nutrition: {
          servingWeightGrams: null,
          calories: 1080,
          caloriesFromFat: null,
          totalFatGrams: null,
          saturatedFatGrams: null,
          transFatGrams: null,
          cholesterolValue: null,
          cholesterolUnitAsDisplayed: null,
          sodiumMg: null,
          carbohydratesGrams: null,
          fiberGrams: null,
          sugarsGrams: null,
          proteinGrams: null,
        },
        nutritionStatus: "partial",
        allergensListed: null,
        allergensStatus: "unverified",
        ingredients: null,
        ingredientsStatus: "unverified",
        flags: [
          "Only price and calories were captured (official app, 2026-10-21); the nutrition panel is partial — every field other than calories is missing, not zero.",
        ],
      },
    ],
    flags: [
      "Price and calories only, read in the official app on 2026-10-21; the nutrition dialog was never opened, so no other nutrition field, allergen, or ingredient is verified.",
      "Stale under the 30-day limited-time-offer freshness rule and excluded from launch listings; re-verification is required before any republication.",
    ],
  },
  {
    id: "bacon-blaze-jalapeno-double-jr",
    slug: "bacon-blaze-jalapeno-double-jr",
    name: "Bacon Blaze Jalapeño Double Jr.",
    category: "burgers",
    kind: "standalone",
    listingStatus: "historical",
    limitedTime: true,
    description:
      "A smaller Jr.-size build of the limited-time Bacon Blaze Jalapeño Double (2026 holiday lineup).",
    availabilityNote:
      "Limited time — listed under Jr. Meals in the official app at the reference store on 2026-10-21; current availability is not verified.",
    evidence: appEvidence2026_10_21(
      "Official Whataburger app, Whataburger #111 (1521 Airline Rd, Corpus Christi, TX), read 2026-10-21 (listed under Jr. Meals) — price and calories only; the nutrition dialog was never opened."
    ),
    configurations: [
      {
        id: "default",
        label: "Default build",
        priceUsd: 7.99,
        priceStatus: "verified",
        nutrition: {
          servingWeightGrams: null,
          calories: 640,
          caloriesFromFat: null,
          totalFatGrams: null,
          saturatedFatGrams: null,
          transFatGrams: null,
          cholesterolValue: null,
          cholesterolUnitAsDisplayed: null,
          sodiumMg: null,
          carbohydratesGrams: null,
          fiberGrams: null,
          sugarsGrams: null,
          proteinGrams: null,
        },
        nutritionStatus: "partial",
        allergensListed: null,
        allergensStatus: "unverified",
        ingredients: null,
        ingredientsStatus: "unverified",
        flags: [
          "Only price and calories were captured (official app, 2026-10-21); the nutrition panel is partial — every field other than calories is missing, not zero.",
        ],
      },
    ],
    flags: [
      "Price and calories only, read in the official app on 2026-10-21; the nutrition dialog was never opened, so no other nutrition field, allergen, or ingredient is verified.",
      "Stale under the 30-day limited-time-offer freshness rule and excluded from launch listings; re-verification is required before any republication.",
    ],
  },
];
