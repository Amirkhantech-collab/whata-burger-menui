/**
 * Menu data model v2 (Phase 6A).
 *
 * Design rules (binding):
 * - Verification is FIELD-SPECIFIC. There is no item-level "verified" flag:
 *   price, nutrition, allergens and ingredients each carry their own status
 *   on every configuration.
 * - Values are preserved exactly as displayed at the source. Cholesterol
 *   keeps its displayed unit ("g" in the current official dialogs — an
 *   unresolved conflict with the 2021 PDF's mg; never converted).
 * - Missing values stay `null`. A missing value is never a zero. An empty
 *   allergen list at source is recorded as `[]` with a note — it is NOT
 *   evidence that a product is allergen-free.
 * - Historical observations live in `historicalNotes` / separate records
 *   with listingStatus "historical" and never overwrite current fields.
 */

import type { CategorySlug } from "../site";

export type { CategorySlug };

/** Status of one field group on one configuration. */
export type FieldStatus =
  | "verified" // read directly from the official source for this configuration
  | "partial" // some values captured, others missing or header-level only
  | "unverified" // not captured; no public factual claim may be made
  | "conflicting"; // sources disagree; preserved, never silently resolved

/** Status of an ingredients observation. */
export type IngredientsStatus =
  | "verified" // a product-specific ingredient list was read for this configuration
  | "none-at-source" // the official dialog has no Ingredients section for this product
  | "shared-list" // the dialog shows a list shared across products/variants — not product-specific evidence
  | "unverified"; // not captured

/** Whether a product may appear in active menu listings. */
export type ListingStatus =
  | "current" // listed at the reference store with current evidence
  | "unverified" // listed in project data; existence/values not yet verified — no figures published
  | "historical" // supported only by older sources; NOT shown in active listings
  | "excluded"; // unsuitable for the fixed-record model or for launch

export type SourceType =
  | "official-site-dialog" // official item page + "Show Nutrition" dialog, restaurant selected
  | "official-site-page" // official item/category page, header level (no dialog)
  | "official-app" // official Whataburger app
  | "official-pdf-2021"; // official nutrition PDF dated March 29, 2021 — historical only

export interface Evidence {
  sourceType: SourceType;
  /** Navigation path or document description, exactly as recorded in the verification reports. */
  sourceDetail: string;
  /** Exact source URL where one is established; null marks the URL as missing rather than fabricated. */
  sourceUrl: string | null;
  /** Reference store for location-scoped values; null for non-location sources. */
  store: string | null;
  /** ISO verification date; null when not applicable. */
  verifiedOn: string | null;
}

/**
 * One nutrition panel, exactly as displayed. Every field is nullable:
 * null means "not captured / not displayed", never zero.
 * Total fat and total carbs appear only in dialog summary headers at
 * source; they are recorded here as displayed for the configuration.
 */
export interface NutritionPanel {
  servingWeightGrams: number | null;
  calories: number | null;
  caloriesFromFat: number | null;
  totalFatGrams: number | null;
  saturatedFatGrams: number | null;
  transFatGrams: number | null;
  /** Cholesterol value exactly as displayed. */
  cholesterolValue: number | null;
  /**
   * Cholesterol unit exactly as displayed at source: "g" in every current
   * official dialog (unresolved conflict with the 2021 PDF's "mg").
   * Never convert between the two.
   */
  cholesterolUnitAsDisplayed: string | null;
  sodiumMg: number | null;
  carbohydratesGrams: number | null;
  fiberGrams: number | null;
  sugarsGrams: number | null;
  proteinGrams: number | null;
}

/** One purchasable configuration of a product or variant (a size, a default build, a type). */
export interface Configuration {
  id: string;
  /** Display label, e.g. "Medium - 32 oz", "Default build (Grilled Chicken)", "1% Chocolate". */
  label: string;
  /** Price in USD as displayed for this configuration; null when not displayed/captured. */
  priceUsd: number | null;
  priceStatus: FieldStatus;
  /** Full panel where captured; null when the panel was not opened or is withheld. */
  nutrition: NutritionPanel | null;
  nutritionStatus: FieldStatus;
  /**
   * Allergens exactly as listed in the dialog. null = not captured.
   * [] = the dialog's allergen list was empty (as displayed — NOT proof of absence).
   */
  allergensListed: string[] | null;
  allergensStatus: FieldStatus;
  allergensNote?: string;
  /** Product-specific ingredient entries; null when no product-specific list is available. */
  ingredients: string[] | null;
  ingredientsStatus: IngredientsStatus;
  ingredientsNote?: string;
  /** "What's On It" components as displayed, where recorded. */
  build?: string[];
  /** Documented anomalies/caveats that must travel with this configuration's data. */
  flags?: string[];
}

/** A variant inside a product family (a flavour, a shake/malt variant). */
export interface ProductVariant {
  id: string;
  name: string;
  aliases?: string[];
  configurations: Configuration[];
  flags?: string[];
}

export interface Product {
  id: string;
  slug: string;
  /** Exact official name as displayed (current), or the project name for unverified/historical records. */
  name: string;
  /** Former/project names kept for alias resolution; aliases never create duplicate active listings. */
  aliases?: string[];
  category: CategorySlug;
  kind: "standalone" | "family";
  listingStatus: ListingStatus;
  limitedTime?: boolean;
  featured?: boolean;
  /** This site's own description (never copied from official or competitor text). */
  description: string;
  availabilityNote: string;
  /** Primary evidence for the product's existence and default configuration. */
  evidence: Evidence;
  /** Standalone products: their configurations. Family products: omitted. */
  configurations?: Configuration[];
  /** Family products: their variants. Standalone products: omitted. */
  variants?: ProductVariant[];
  /** Historical observations, kept separate from current fields. */
  historicalNotes?: string[];
  flags?: string[];
}

/** Every configuration of a product, flattened across variants. */
export function allConfigurations(product: Product): Configuration[] {
  if (product.configurations) return product.configurations;
  return (product.variants ?? []).flatMap((v) => v.configurations);
}

/** The first configuration — by convention the verified default configuration. */
export function defaultConfiguration(product: Product): Configuration | null {
  return allConfigurations(product)[0] ?? null;
}

/**
 * Publication eligibility for a single configuration's nutrition panel:
 * only dialog-verified panels may be published as facts. Header-level,
 * partial, conflicting and uncaptured panels may not.
 */
export function isNutritionPublishable(config: Configuration): boolean {
  return config.nutrition !== null && config.nutritionStatus === "verified";
}

/** Publication eligibility for a configuration's price (store + date context is rendered separately). */
export function isPricePublishable(config: Configuration): boolean {
  return config.priceUsd !== null && config.priceStatus === "verified";
}
