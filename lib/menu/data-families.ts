/**
 * Drink FAMILIES — Soft Drink, Tea, Shakes (Phase 6A transcription).
 *
 * Evidence: Phase 4I (Soft Drink + Tea dialog panels), Phase 4E (Shakes
 * family structure and header values), Phase 4F (WCR variant dialogs on
 * the Shakes family page). All observations at Whataburger #111,
 * 2026-11-22. Values are preserved exactly as displayed; missing values
 * stay null and are never converted to zero.
 */

import type { Configuration, NutritionPanel, Product } from "./types";
import {
  dialogEvidence,
  pageEvidence,
  OFFICIAL_DRINKS_CATEGORY_URL,
} from "./evidence";

const AVAILABILITY = "All-day menu at the reference store.";

const EMPTY_ALLERGENS_NOTE =
  "The official dialog's allergen list was empty as displayed — not proof the drink is allergen-free.";

/**
 * Soft Drink / Tea panels: at source, every field except weight, calories,
 * sodium, carbs and sugars is a displayed zero (Phase 4I §2 preamble).
 * Cholesterol is a displayed 0 under the source's "(g)" label.
 */
function fountainPanel(
  servingWeightGrams: number,
  calories: number,
  sodiumMg: number,
  carbohydratesGrams: number,
  sugarsGrams: number,
): NutritionPanel {
  return {
    servingWeightGrams,
    calories,
    caloriesFromFat: 0,
    totalFatGrams: 0,
    saturatedFatGrams: 0,
    transFatGrams: 0,
    cholesterolValue: 0,
    cholesterolUnitAsDisplayed: "g",
    sodiumMg,
    carbohydratesGrams,
    fiberGrams: 0,
    sugarsGrams,
    proteinGrams: 0,
  };
}

function softDrinkConfig(
  id: string,
  label: string,
  priceUsd: number,
  nutrition: NutritionPanel,
  flags?: string[],
): Configuration {
  return {
    id,
    label,
    priceUsd,
    priceStatus: "verified",
    nutrition,
    nutritionStatus: "verified",
    allergensListed: [],
    allergensStatus: "verified",
    allergensNote: EMPTY_ALLERGENS_NOTE,
    ingredients: null,
    ingredientsStatus: "none-at-source",
    ingredientsNote: "No Ingredients section exists in any Soft Drink dialog.",
    ...(flags ? { flags } : {}),
  };
}

function teaConfig(
  id: string,
  label: string,
  priceUsd: number,
  nutrition: NutritionPanel,
  flags?: string[],
): Configuration {
  return {
    id,
    label,
    priceUsd,
    priceStatus: "verified",
    nutrition,
    nutritionStatus: "verified",
    allergensListed: [],
    allergensStatus: "verified",
    allergensNote: EMPTY_ALLERGENS_NOTE,
    ingredients: ["Iced Tea: Water, orange pekoe and pekoe cut black tea."],
    ingredientsStatus: "verified",
    ingredientsNote:
      "Single static entry shown for all flavours and sizes; it does not track the selected flavour (no lemonade or sugar entry for the blends).",
    ...(flags ? { flags } : {}),
  };
}

/** Header-level (Phase 4E) panel: only the displayed calories were captured. */
function caloriesOnlyPanel(calories: number): NutritionPanel {
  return {
    servingWeightGrams: null,
    calories,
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
  };
}

export const FAMILY_PRODUCTS: Product[] = [
  // ------------------------------------------------------------------
  // SOFT DRINK — 16 flavours (Phase 4I). Medium is the default size;
  // configurations are ordered Medium, Kids, Small (Coke only), Large.
  // ------------------------------------------------------------------
  {
    id: "soft-drink",
    slug: "soft-drink",
    name: "Soft Drink",
    category: "drinks-shakes",
    kind: "family",
    listingStatus: "current",
    description:
      "Fountain soft drinks in 16 flavours and up to four sizes, served over ice.",
    availabilityNote: AVAILABILITY,
    evidence: dialogEvidence(
      "whataburger.com/locations/111/menu → Drinks & Shakes category → Soft Drink page → \"Show Nutrition\" → \"Nutrition & Allergen Information\" (Phase 4I)",
      OFFICIAL_DRINKS_CATEGORY_URL,
    ),
    flags: [
      "Serving weights across this family contain multiple internal inconsistencies (Phase 4I §2.4) and are recommended withheld from publication.",
      "No Ingredients section exists in any Soft Drink dialog; no ingredient claims can be made for any flavour.",
      "Small - 20 oz panels were captured only for Coca-Cola® Classic; Small configurations for the other flavours were not captured in Phase 4I and are not recorded.",
    ],
    variants: [
      {
        id: "coca-cola-classic",
        name: "Coca-Cola® Classic",
        configurations: [
          softDrinkConfig("coca-cola-classic-medium", "Medium - 32 oz", 2.69, fountainPanel(907, 390, 105, 107, 107)),
          softDrinkConfig("coca-cola-classic-kids", "Kids - 16 oz", 1.99, fountainPanel(454, 200, 50, 53, 53)),
          softDrinkConfig("coca-cola-classic-small", "Small - 20 oz", 2.39, fountainPanel(591, 250, 70, 70, 70)),
          softDrinkConfig("coca-cola-classic-large", "Large - 44 oz", 2.99, fountainPanel(1247, 540, 140, 147, 147)),
        ],
      },
      {
        id: "diet-coke",
        name: "Diet Coke®",
        configurations: [
          softDrinkConfig("diet-coke-medium", "Medium - 32 oz", 2.69, fountainPanel(907, 0, 130, 1, 0)),
          softDrinkConfig("diet-coke-kids", "Kids - 16 oz", 1.99, fountainPanel(336, 0, 50, 0, 0)),
          softDrinkConfig("diet-coke-large", "Large - 44 oz", 2.99, fountainPanel(905, 0, 130, 1, 0), [
            "Serving weight 905 g is less than this flavour's Medium weight (907 g) as displayed — an inconsistency preserved from the source.",
          ]),
        ],
      },
      {
        id: "coke-zero-sugar",
        name: "Coke® Zero Sugar",
        flags: [
          "Build lines render this flavour as \"Coke® Zero\" rather than the option label \"Coke® Zero Sugar\".",
        ],
        configurations: [
          softDrinkConfig("coke-zero-sugar-medium", "Medium - 32 oz", 2.69, fountainPanel(907, 0, 105, 0, 0)),
          softDrinkConfig("coke-zero-sugar-kids", "Kids - 16 oz", 1.99, fountainPanel(454, 0, 50, 0, 0)),
          softDrinkConfig("coke-zero-sugar-large", "Large - 44 oz", 2.99, fountainPanel(1247, 0, 140, 0, 0)),
        ],
      },
      {
        id: "sprite",
        name: "Sprite®",
        configurations: [
          softDrinkConfig("sprite-medium", "Medium - 32 oz", 2.69, fountainPanel(907, 370, 190, 101, 99)),
          softDrinkConfig("sprite-kids", "Kids - 16 oz", 1.99, fountainPanel(430, 180, 90, 48, 47)),
          softDrinkConfig("sprite-large", "Large - 44 oz", 2.99, fountainPanel(1247, 510, 260, 139, 136)),
        ],
      },
      {
        id: "minute-maid-zero-sugar-lemonade",
        name: "Minute Maid® Zero Sugar Lemonade",
        flags: [
          "Build lines render this flavour as \"Minute Maid® Light Lemonade\" — the legacy name also used in the 2021 official PDF — rather than the current option label \"Minute Maid® Zero Sugar Lemonade\".",
        ],
        configurations: [
          softDrinkConfig("minute-maid-zero-sugar-lemonade-medium", "Medium - 32 oz", 2.69, fountainPanel(907, 15, 115, 5, 0)),
          softDrinkConfig("minute-maid-zero-sugar-lemonade-kids", "Kids - 16 oz", 1.99, fountainPanel(672, 10, 85, 4, 0)),
          softDrinkConfig("minute-maid-zero-sugar-lemonade-large", "Large - 44 oz", 2.99, fountainPanel(1511, 25, 190, 8, 1), [
            "Serving weight 1511 g is far above every other flavour's Large weight (905–1304 g) as displayed — preserved from the source.",
            "Sugars 1 g at Large versus 0 g at Kids and Medium, as displayed.",
          ]),
        ],
      },
      {
        id: "dr-pepper",
        name: "Dr Pepper®",
        flags: [
          "The radio's accessible name reads \"Doctor Pepper\" against the visible label \"Dr Pepper®\".",
        ],
        configurations: [
          softDrinkConfig("dr-pepper-medium", "Medium - 32 oz", 2.69, fountainPanel(907, 380, 40, 104, 102)),
          softDrinkConfig("dr-pepper-kids", "Kids - 16 oz", 1.99, fountainPanel(456, 190, 20, 52, 51)),
          softDrinkConfig("dr-pepper-large", "Large - 44 oz", 2.99, fountainPanel(1271, 530, 55, 146, 143)),
        ],
      },
      {
        id: "diet-dr-pepper",
        name: "Diet Dr Pepper®",
        flags: [
          "The radio's accessible name reads \"Diet Doctor Pepper\" against the visible label \"Diet Dr Pepper®\".",
          "This flavour's size slider label at Medium reads \"Medium\" without the \"- 32 oz\" suffix shown for other flavours.",
        ],
        configurations: [
          softDrinkConfig("diet-dr-pepper-medium", "Medium - 32 oz", 2.69, fountainPanel(907, 0, 110, 1, 0)),
          softDrinkConfig("diet-dr-pepper-kids", "Kids - 16 oz", 1.99, fountainPanel(336, 0, 40, 0, 0)),
          softDrinkConfig("diet-dr-pepper-large", "Large - 44 oz", 2.99, fountainPanel(1248, 5, 150, 1, 0), [
            "Large shows 5 Cal while Kids and Medium show 0 Cal — the only diet flavour with non-zero calories at any size, as displayed.",
          ]),
        ],
      },
      {
        id: "barqs-root-beer",
        name: "Barq's Root Beer",
        configurations: [
          softDrinkConfig("barqs-root-beer-medium", "Medium - 32 oz", 2.69, fountainPanel(907, 430, 140, 116, 116)),
          softDrinkConfig("barqs-root-beer-kids", "Kids - 16 oz", 1.99, fountainPanel(433, 210, 65, 55, 55)),
          softDrinkConfig("barqs-root-beer-large", "Large - 44 oz", 2.99, fountainPanel(1247, 590, 190, 160, 160)),
        ],
      },
      {
        id: "fanta-strawberry",
        name: "Fanta® Strawberry",
        configurations: [
          softDrinkConfig("fanta-strawberry-medium", "Medium - 32 oz", 2.69, fountainPanel(907, 430, 110, 118, 117)),
          softDrinkConfig("fanta-strawberry-kids", "Kids - 16 oz", 1.99, fountainPanel(454, 220, 55, 59, 58)),
          softDrinkConfig("fanta-strawberry-large", "Large - 44 oz", 2.99, fountainPanel(1267, 600, 150, 165, 163)),
        ],
      },
      {
        id: "powerade-fruit-punch",
        name: "Powerade® Fruit Punch",
        configurations: [
          softDrinkConfig("powerade-fruit-punch-medium", "Medium - 32 oz", 2.69, fountainPanel(907, 220, 310, 59, 57)),
          softDrinkConfig("powerade-fruit-punch-kids", "Kids - 16 oz", 1.99, fountainPanel(462, 110, 160, 30, 29)),
          softDrinkConfig("powerade-fruit-punch-large", "Large - 44 oz", 2.99, fountainPanel(1247, 300, 430, 81, 78), [
            "Sodium 430 mg at Large is the highest sodium value recorded in the Soft Drink family (Phase 4I).",
          ]),
        ],
      },
      {
        id: "soft-drink-unsweet-tea",
        name: "Unsweet Tea",
        configurations: [
          softDrinkConfig("soft-drink-unsweet-tea-medium", "Medium - 32 oz", 2.69, fountainPanel(948, 10, 30, 3, 0)),
          softDrinkConfig("soft-drink-unsweet-tea-kids", "Kids - 16 oz", 1.99, fountainPanel(593, 5, 20, 2, 0)),
          softDrinkConfig("soft-drink-unsweet-tea-large", "Large - 44 oz", 2.99, fountainPanel(1304, 15, 40, 4, 0)),
        ],
      },
      {
        id: "soft-drink-sweet-tea",
        name: "Sweet Tea",
        configurations: [
          softDrinkConfig("soft-drink-sweet-tea-medium", "Medium - 32 oz", 2.69, fountainPanel(948, 440, 25, 82, 78)),
          softDrinkConfig("soft-drink-sweet-tea-kids", "Kids - 16 oz", 1.99, fountainPanel(474, 220, 10, 41, 39)),
          softDrinkConfig("soft-drink-sweet-tea-large", "Large - 44 oz", 2.99, fountainPanel(1304, 610, 35, 112, 108)),
        ],
      },
      {
        id: "soft-drink-half-sweet-half-unsweet",
        name: "Half Sweet Tea & Half Unsweet Tea",
        flags: [
          "The build line doubles the size word as displayed: \"Medium Sweet Tea & Half Unsweet Tea Medium\".",
        ],
        configurations: [
          softDrinkConfig("soft-drink-half-sweet-half-unsweet-medium", "Medium - 32 oz", 2.69, fountainPanel(948, 220, 25, 42, 39)),
          softDrinkConfig("soft-drink-half-sweet-half-unsweet-kids", "Kids - 16 oz", 1.99, fountainPanel(474, 110, 15, 21, 20)),
          softDrinkConfig("soft-drink-half-sweet-half-unsweet-large", "Large - 44 oz", 2.99, fountainPanel(1304, 315, 35, 58, 54)),
        ],
      },
      {
        id: "soft-drink-half-unsweet-lemonade",
        name: "Half Unsweet Tea & Half Lemonade",
        configurations: [
          softDrinkConfig("soft-drink-half-unsweet-lemonade-medium", "Medium - 32 oz", 2.69, fountainPanel(928, 10, 70, 3, 0)),
          softDrinkConfig("soft-drink-half-unsweet-lemonade-kids", "Kids - 16 oz", 1.99, fountainPanel(464, 0, 35, 2, 0)),
          softDrinkConfig("soft-drink-half-unsweet-lemonade-large", "Large - 44 oz", 2.99, fountainPanel(1276, 15, 100, 5, 0)),
        ],
      },
      {
        id: "soft-drink-half-sweet-lemonade",
        name: "Half Sweet Tea & Half Lemonade",
        configurations: [
          softDrinkConfig("soft-drink-half-sweet-lemonade-medium", "Medium - 32 oz", 2.69, fountainPanel(928, 230, 70, 43, 39)),
          softDrinkConfig("soft-drink-half-sweet-lemonade-kids", "Kids - 16 oz", 1.99, fountainPanel(464, 110, 35, 21, 20)),
          softDrinkConfig("soft-drink-half-sweet-lemonade-large", "Large - 44 oz", 2.99, fountainPanel(1276, 320, 95, 59, 54)),
        ],
      },
      {
        id: "water",
        name: "Water",
        flags: [
          "The flavour option list displays no price line and no calorie line for Water; the $0.00 price and 0 Cal appear in the page header only when Water is selected (Phase 4I §2.2).",
          "Water's size slider stops at Medium — no Large configuration exists, and none is recorded.",
          "The dialog shows real displayed zeros in every field; the option list's missing price/calorie line is a separate display fact and was not converted into a value.",
        ],
        configurations: [
          softDrinkConfig("water-medium", "Medium - 32 oz", 0, fountainPanel(907, 0, 0, 0, 0)),
          softDrinkConfig("water-kids", "Kids - 16 oz", 0, fountainPanel(454, 0, 0, 0, 0)),
        ],
      },
    ],
  },
  // ------------------------------------------------------------------
  // TEA — 5 flavours (Phase 4I). New family product. Medium panels are
  // numerically identical to the Soft Drink counterparts (§3.1), but
  // only the Tea dialogs carry the ingredient entry.
  // ------------------------------------------------------------------
  {
    id: "tea",
    slug: "tea",
    name: "Tea",
    category: "drinks-shakes",
    kind: "family",
    listingStatus: "current",
    description:
      "Iced teas in five flavours, from unsweet to sweet and tea-and-lemonade blends.",
    availabilityNote: AVAILABILITY,
    evidence: dialogEvidence(
      "whataburger.com/locations/111/menu → Drinks & Shakes category → Tea page → \"Show Nutrition\" → \"Nutrition & Allergen Information\" (Phase 4I)",
      OFFICIAL_DRINKS_CATEGORY_URL,
    ),
    flags: [
      "Medium panels are numerically identical to the same flavours inside the Soft Drink family, but only the Tea page dialogs carry an Ingredients section; the Soft Drink dialogs have none.",
      "Non-Medium sizes were captured only for Unsweet Tea; the other flavours' Kids, Small and Large panels were not captured in Phase 4I and are not recorded.",
    ],
    variants: [
      {
        id: "tea-unsweet-tea",
        name: "Unsweet Tea",
        flags: [
          "The Kids and Small panels are identical in every field as displayed (both 5 Cal, 593 g, sodium 20 mg, carbs 2 g), although the sizes and prices differ.",
        ],
        configurations: [
          teaConfig("tea-unsweet-tea-medium", "Medium - 32 oz", 2.69, fountainPanel(948, 10, 30, 3, 0)),
          teaConfig("tea-unsweet-tea-kids", "Kids - 16 oz", 1.99, fountainPanel(593, 5, 20, 2, 0)),
          teaConfig("tea-unsweet-tea-small", "Small - 20 oz", 2.39, fountainPanel(593, 5, 20, 2, 0)),
          teaConfig("tea-unsweet-tea-large", "Large - 44 oz", 2.99, fountainPanel(1304, 15, 40, 4, 0)),
        ],
      },
      {
        id: "tea-sweet-tea",
        name: "Sweet Tea",
        configurations: [
          teaConfig("tea-sweet-tea-medium", "Medium - 32 oz", 2.69, fountainPanel(948, 440, 25, 82, 78)),
        ],
      },
      {
        id: "tea-half-sweet-half-unsweet",
        name: "Half Sweet Tea & Half Unsweet Tea",
        flags: [
          "The build line doubles the size word as displayed: \"Medium Sweet Tea & Half Unsweet Tea Medium\" (same wording as on the Soft Drink page).",
        ],
        configurations: [
          teaConfig("tea-half-sweet-half-unsweet-medium", "Medium - 32 oz", 2.69, fountainPanel(948, 220, 25, 42, 39)),
        ],
      },
      {
        id: "tea-half-unsweet-lemonade",
        name: "Half Unsweet Tea & Half Lemonade",
        configurations: [
          teaConfig("tea-half-unsweet-lemonade-medium", "Medium - 32 oz", 2.69, fountainPanel(928, 10, 70, 3, 0)),
        ],
      },
      {
        id: "tea-half-sweet-lemonade",
        name: "Half Sweet Tea & Half Lemonade",
        configurations: [
          teaConfig("tea-half-sweet-lemonade-medium", "Medium - 32 oz", 2.69, fountainPanel(928, 230, 70, 43, 39)),
        ],
      },
    ],
  },
  // ------------------------------------------------------------------
  // SHAKES — 8 variants (Phases 4E + 4F). Configurations ordered
  // Medium, Small, Large. Core six variants: header price + calories
  // only (Phase 4E); their nutrition dialogs were never opened and
  // verification is deferred — no full panel may be published.
  // ------------------------------------------------------------------
  {
    id: "shakes",
    slug: "shakes",
    name: "Shakes",
    aliases: ["Chocolate Shake", "Vanilla Shake", "Strawberry Shake", "Malt"],
    category: "drinks-shakes",
    kind: "family",
    listingStatus: "current",
    description:
      "Shakes and malts in eight variants, each offered in three sizes.",
    availabilityNote: AVAILABILITY,
    evidence: pageEvidence(
      "whataburger.com/locations/111/menu → Drinks & Shakes category → Shakes page, header level (Phase 4E); White Chocolate Raspberry variant dialogs read on the family page in Phase 4F",
      OFFICIAL_DRINKS_CATEGORY_URL,
    ),
    flags: [
      "Nutrition dialogs for the core shake and malt flavours were not opened; their verification is deferred (Phase 6A decision). Only header prices and calories are recorded for them, and no full nutrition panel may be published for those variants.",
      "For the five non-default core variants, only the Small configuration's header price and calories were captured in Phase 4E; their Medium and Large header values were not recorded and are left unverified rather than inferred from the default variant.",
    ],
    variants: [
      {
        id: "vanilla-shake",
        name: "Vanilla Shake",
        configurations: [
          {
            id: "vanilla-shake-medium",
            label: "Medium - 20 oz",
            priceUsd: 4.79,
            priceStatus: "verified",
            nutrition: caloriesOnlyPanel(500),
            nutritionStatus: "partial",
            allergensListed: null,
            allergensStatus: "unverified",
            ingredients: null,
            ingredientsStatus: "unverified",
          },
          {
            id: "vanilla-shake-small",
            label: "Small - 16 oz",
            priceUsd: 3.99,
            priceStatus: "verified",
            nutrition: caloriesOnlyPanel(400),
            nutritionStatus: "partial",
            allergensListed: null,
            allergensStatus: "unverified",
            ingredients: null,
            ingredientsStatus: "unverified",
          },
          {
            id: "vanilla-shake-large",
            label: "Large - 32 oz",
            priceUsd: 5.49,
            priceStatus: "verified",
            nutrition: caloriesOnlyPanel(800),
            nutritionStatus: "partial",
            allergensListed: null,
            allergensStatus: "unverified",
            ingredients: null,
            ingredientsStatus: "unverified",
          },
        ],
      },
      {
        id: "chocolate-shake",
        name: "Chocolate Shake",
        flags: [
          "Only the Small configuration's header values were captured (Phase 4E); Medium and Large were not recorded.",
        ],
        configurations: [
          {
            id: "chocolate-shake-medium",
            label: "Medium - 20 oz",
            priceUsd: null,
            priceStatus: "unverified",
            nutrition: null,
            nutritionStatus: "unverified",
            allergensListed: null,
            allergensStatus: "unverified",
            ingredients: null,
            ingredientsStatus: "unverified",
          },
          {
            id: "chocolate-shake-small",
            label: "Small - 16 oz",
            priceUsd: 3.99,
            priceStatus: "verified",
            nutrition: caloriesOnlyPanel(430),
            nutritionStatus: "partial",
            allergensListed: null,
            allergensStatus: "unverified",
            ingredients: null,
            ingredientsStatus: "unverified",
          },
          {
            id: "chocolate-shake-large",
            label: "Large - 32 oz",
            priceUsd: null,
            priceStatus: "unverified",
            nutrition: null,
            nutritionStatus: "unverified",
            allergensListed: null,
            allergensStatus: "unverified",
            ingredients: null,
            ingredientsStatus: "unverified",
          },
        ],
      },
      {
        id: "strawberry-shake",
        name: "Strawberry Shake",
        flags: [
          "Only the Small configuration's header values were captured (Phase 4E); Medium and Large were not recorded.",
        ],
        configurations: [
          {
            id: "strawberry-shake-medium",
            label: "Medium - 20 oz",
            priceUsd: null,
            priceStatus: "unverified",
            nutrition: null,
            nutritionStatus: "unverified",
            allergensListed: null,
            allergensStatus: "unverified",
            ingredients: null,
            ingredientsStatus: "unverified",
          },
          {
            id: "strawberry-shake-small",
            label: "Small - 16 oz",
            priceUsd: 3.99,
            priceStatus: "verified",
            nutrition: caloriesOnlyPanel(430),
            nutritionStatus: "partial",
            allergensListed: null,
            allergensStatus: "unverified",
            ingredients: null,
            ingredientsStatus: "unverified",
          },
          {
            id: "strawberry-shake-large",
            label: "Large - 32 oz",
            priceUsd: null,
            priceStatus: "unverified",
            nutrition: null,
            nutritionStatus: "unverified",
            allergensListed: null,
            allergensStatus: "unverified",
            ingredients: null,
            ingredientsStatus: "unverified",
          },
        ],
      },
      {
        id: "vanilla-malt",
        name: "Vanilla Malt",
        flags: [
          "Only the Small configuration's header values were captured (Phase 4E); Medium and Large were not recorded.",
        ],
        configurations: [
          {
            id: "vanilla-malt-medium",
            label: "Medium - 20 oz",
            priceUsd: null,
            priceStatus: "unverified",
            nutrition: null,
            nutritionStatus: "unverified",
            allergensListed: null,
            allergensStatus: "unverified",
            ingredients: null,
            ingredientsStatus: "unverified",
          },
          {
            id: "vanilla-malt-small",
            label: "Small - 16 oz",
            priceUsd: 3.99,
            priceStatus: "verified",
            nutrition: caloriesOnlyPanel(415),
            nutritionStatus: "partial",
            allergensListed: null,
            allergensStatus: "unverified",
            ingredients: null,
            ingredientsStatus: "unverified",
          },
          {
            id: "vanilla-malt-large",
            label: "Large - 32 oz",
            priceUsd: null,
            priceStatus: "unverified",
            nutrition: null,
            nutritionStatus: "unverified",
            allergensListed: null,
            allergensStatus: "unverified",
            ingredients: null,
            ingredientsStatus: "unverified",
          },
        ],
      },
      {
        id: "chocolate-malt",
        name: "Chocolate Malt",
        flags: [
          "Only the Small configuration's header values were captured (Phase 4E); Medium and Large were not recorded.",
        ],
        configurations: [
          {
            id: "chocolate-malt-medium",
            label: "Medium - 20 oz",
            priceUsd: null,
            priceStatus: "unverified",
            nutrition: null,
            nutritionStatus: "unverified",
            allergensListed: null,
            allergensStatus: "unverified",
            ingredients: null,
            ingredientsStatus: "unverified",
          },
          {
            id: "chocolate-malt-small",
            label: "Small - 16 oz",
            priceUsd: 3.99,
            priceStatus: "verified",
            nutrition: caloriesOnlyPanel(455),
            nutritionStatus: "partial",
            allergensListed: null,
            allergensStatus: "unverified",
            ingredients: null,
            ingredientsStatus: "unverified",
          },
          {
            id: "chocolate-malt-large",
            label: "Large - 32 oz",
            priceUsd: null,
            priceStatus: "unverified",
            nutrition: null,
            nutritionStatus: "unverified",
            allergensListed: null,
            allergensStatus: "unverified",
            ingredients: null,
            ingredientsStatus: "unverified",
          },
        ],
      },
      {
        id: "strawberry-malt",
        name: "Strawberry Malt",
        flags: [
          "Only the Small configuration's header values were captured (Phase 4E); Medium and Large were not recorded.",
        ],
        configurations: [
          {
            id: "strawberry-malt-medium",
            label: "Medium - 20 oz",
            priceUsd: null,
            priceStatus: "unverified",
            nutrition: null,
            nutritionStatus: "unverified",
            allergensListed: null,
            allergensStatus: "unverified",
            ingredients: null,
            ingredientsStatus: "unverified",
          },
          {
            id: "strawberry-malt-small",
            label: "Small - 16 oz",
            priceUsd: 3.99,
            priceStatus: "verified",
            nutrition: caloriesOnlyPanel(455),
            nutritionStatus: "partial",
            allergensListed: null,
            allergensStatus: "unverified",
            ingredients: null,
            ingredientsStatus: "unverified",
          },
          {
            id: "strawberry-malt-large",
            label: "Large - 32 oz",
            priceUsd: null,
            priceStatus: "unverified",
            nutrition: null,
            nutritionStatus: "unverified",
            allergensListed: null,
            allergensStatus: "unverified",
            ingredients: null,
            ingredientsStatus: "unverified",
          },
        ],
      },
      {
        id: "white-chocolate-raspberry-shake",
        name: "White Chocolate Raspberry Shake",
        flags: [
          "Limited-time variant: it carries the \"Limited Time Offer\" ribbon on its standalone tile; no LTO label appears inside the Shakes family page (Phase 4F).",
          "The family-page Medium panel below is numerically identical to the standalone product page's panel; the ingredient presentations differ completely (Phase 4F §1.2).",
        ],
        configurations: [
          {
            id: "white-chocolate-raspberry-shake-medium",
            label: "Medium - 20 oz",
            priceUsd: 4.79,
            priceStatus: "verified",
            nutrition: {
              servingWeightGrams: 429,
              calories: 560,
              caloriesFromFat: 120,
              totalFatGrams: 14,
              saturatedFatGrams: 8,
              transFatGrams: 0,
              cholesterolValue: 40,
              cholesterolUnitAsDisplayed: "g",
              sodiumMg: 450,
              carbohydratesGrams: 101,
              fiberGrams: 0,
              sugarsGrams: 100,
              proteinGrams: 12,
            },
            nutritionStatus: "verified",
            allergensListed: ["Milk"],
            allergensStatus: "verified",
            ingredients: null,
            ingredientsStatus: "shared-list",
            ingredientsNote:
              "The family-page dialog shows a shared four-entry list for the whole Shakes page (vanilla shake mix, a shared-processing-line note, chocolate syrup, strawberry syrup) with no raspberry-specific entry — not product-specific evidence. The standalone product page carries the product-specific ingredient list.",
          },
          {
            id: "white-chocolate-raspberry-shake-small",
            label: "Small - 16 oz",
            priceUsd: 3.99,
            priceStatus: "verified",
            nutrition: caloriesOnlyPanel(450),
            nutritionStatus: "partial",
            allergensListed: null,
            allergensStatus: "unverified",
            ingredients: null,
            ingredientsStatus: "shared-list",
            ingredientsNote:
              "The family-page dialog shows a shared four-entry list for the whole Shakes page with no raspberry-specific entry — not product-specific evidence. Only the Medium dialog was opened on the family page (Phase 4F).",
          },
          {
            id: "white-chocolate-raspberry-shake-large",
            label: "Large - 32 oz",
            priceUsd: 5.49,
            priceStatus: "verified",
            nutrition: caloriesOnlyPanel(900),
            nutritionStatus: "partial",
            allergensListed: null,
            allergensStatus: "unverified",
            ingredients: null,
            ingredientsStatus: "shared-list",
            ingredientsNote:
              "The family-page dialog shows a shared four-entry list for the whole Shakes page with no raspberry-specific entry — not product-specific evidence. Only the Medium dialog was opened on the family page (Phase 4F).",
          },
        ],
      },
      {
        id: "white-chocolate-raspberry-malt",
        name: "White Chocolate Raspberry Malt",
        flags: [
          "Limited-time variant: it belongs to the White Chocolate Raspberry limited-time listing; no LTO label appears inside the Shakes family page (Phase 4F).",
          "No malt-specific ingredient entry exists anywhere in the source.",
          "Small configuration: sugars 86 g equal total carbs 86 g, as displayed (Phase 4F §3.2).",
        ],
        configurations: [
          {
            id: "white-chocolate-raspberry-malt-medium",
            label: "Medium - 20 oz",
            priceUsd: 4.79,
            priceStatus: "verified",
            nutrition: {
              servingWeightGrams: 429,
              calories: 570,
              caloriesFromFat: 100,
              totalFatGrams: 11,
              saturatedFatGrams: 6,
              transFatGrams: 0,
              cholesterolValue: 40,
              cholesterolUnitAsDisplayed: "g",
              sodiumMg: 450,
              carbohydratesGrams: 108,
              fiberGrams: 0,
              sugarsGrams: 107,
              proteinGrams: 9,
            },
            nutritionStatus: "verified",
            allergensListed: ["Milk"],
            allergensStatus: "verified",
            ingredients: null,
            ingredientsStatus: "shared-list",
            ingredientsNote:
              "The family-page dialog shows the same shared four-entry list as every other Shakes variant; no malt-specific ingredient entry exists anywhere in the source.",
          },
          {
            id: "white-chocolate-raspberry-malt-small",
            label: "Small - 16 oz",
            priceUsd: 3.99,
            priceStatus: "verified",
            nutrition: {
              servingWeightGrams: 343,
              calories: 460,
              caloriesFromFat: 80,
              totalFatGrams: 9,
              saturatedFatGrams: 5,
              transFatGrams: 0,
              cholesterolValue: 30,
              cholesterolUnitAsDisplayed: "g",
              sodiumMg: 360,
              carbohydratesGrams: 86,
              fiberGrams: 0,
              sugarsGrams: 86,
              proteinGrams: 7,
            },
            nutritionStatus: "verified",
            allergensListed: ["Milk"],
            allergensStatus: "verified",
            ingredients: null,
            ingredientsStatus: "shared-list",
            ingredientsNote:
              "The family-page dialog shows the same shared four-entry list as every other Shakes variant; no malt-specific ingredient entry exists anywhere in the source.",
          },
          {
            id: "white-chocolate-raspberry-malt-large",
            label: "Large - 32 oz",
            priceUsd: 5.49,
            priceStatus: "verified",
            nutrition: {
              servingWeightGrams: 686,
              calories: 910,
              caloriesFromFat: 160,
              totalFatGrams: 18,
              saturatedFatGrams: 10,
              transFatGrams: 0,
              cholesterolValue: 65,
              cholesterolUnitAsDisplayed: "g",
              sodiumMg: 720,
              carbohydratesGrams: 173,
              fiberGrams: 0,
              sugarsGrams: 171,
              proteinGrams: 14,
            },
            nutritionStatus: "verified",
            allergensListed: ["Milk"],
            allergensStatus: "verified",
            ingredients: null,
            ingredientsStatus: "shared-list",
            ingredientsNote:
              "The family-page dialog shows the same shared four-entry list as every other Shakes variant; no malt-specific ingredient entry exists anywhere in the source.",
          },
        ],
      },
    ],
  },
];
