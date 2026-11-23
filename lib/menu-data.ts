import type { CategorySlug } from "./site";
import {
  ACTIVE_PRODUCTS,
  allConfigurations,
  defaultConfiguration,
  isNutritionPublishable,
  isPricePublishable,
} from "./menu/index";
import { isEligibleForProductPage, productPagePath } from "./menu/product-pages";
import type { Product } from "./menu/index";

/**
 * Compatibility projection (Phase 6A).
 *
 * The canonical data now lives in `lib/menu/` with field-specific
 * verification. This module projects it into the flat shape the existing
 * UI components were built against, under strict rules:
 * - Only active products (listingStatus "current" or "unverified") appear.
 *   Historical and excluded records never reach listings.
 * - Numeric fields are projected ONLY from a dialog-verified default
 *   configuration. Header-level ("partial") values are never projected,
 *   so the UI can never present them as verified facts.
 * - Family products project no single numeric values: one flavour's
 *   figures do not represent a family.
 */
export type VerificationStatus = "verified" | "awaiting-verification";

export interface MenuItem {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  description: string;
  imageNote: string;
  calories: number | null;
  proteinGrams: number | null;
  sodiumMg: number | null;
  priceUsd: number | null;
  priceNote: string;
  availability: string;
  allergens: string | null;
  allergenSource: string | null;
  sourceUrl: string;
  lastChecked: string;
  verificationStatus: VerificationStatus;
  limitedTime?: boolean;
  featured?: boolean;
  /** "family" products (Soft Drink, Tea, Shakes) have per-variant values, never one panel. */
  kind?: "standalone" | "family";
  /** Family-specific nutrition line for cards, built from real field statuses. */
  nutritionNote?: string;
  /** Canonical product-page URL when the product earned one (Phase 6B-2C). */
  pageHref?: string;
}

const FALLBACK_SOURCE = "https://whataburger.com/locations/111/menu";
const GENERIC_PRICE_NOTE =
  "Prices vary by location — check the official app or in-store menu.";

function project(product: Product): MenuItem {
  const config = product.kind === "standalone" ? defaultConfiguration(product) : null;
  const priceOk = config !== null && isPricePublishable(config);
  const nutritionOk = config !== null && isNutritionPublishable(config);
  const panel = nutritionOk ? config.nutrition : null;
  const verifiedOn = product.evidence.verifiedOn;

  // Families: verified size prices are real data — summarise their range
  // with full store/date context instead of one meaningless single price,
  // and word the nutrition line from the family's actual field statuses.
  let familyPriceNote: string | null = null;
  let familyNutritionNote: string | undefined;
  if (product.kind === "family") {
    const verifiedPrices = allConfigurations(product)
      .filter((c) => isPricePublishable(c))
      .map((c) => c.priceUsd as number);
    if (verifiedPrices.length > 0) {
      familyPriceNote = `Verified at Whataburger #111, Corpus Christi, TX on ${verifiedOn} — sizes range $${Math.min(...verifiedPrices).toFixed(2)}–$${Math.max(...verifiedPrices).toFixed(2)}; prices vary by location, not nationwide.`;
    }
    const variantList = product.variants ?? [];
    const variantsWithPanel = variantList.filter((v) =>
      v.configurations.some((c) => isNutritionPublishable(c))
    ).length;
    if (variantList.length > 0 && variantsWithPanel === variantList.length) {
      familyNutritionNote = `Nutrition: verified per flavour and size at Whataburger #111 (${verifiedOn}) — values differ by variant, so no single panel appears on this card.`;
    } else if (variantsWithPanel > 0) {
      familyNutritionNote = `Nutrition: verified for ${variantsWithPanel} of ${variantList.length} variants so far; the remaining variants' panels are still being verified, and nothing unpublished is shown as fact.`;
    } else {
      familyNutritionNote = "Nutrition: per-variant panels are still being verified — nothing is published until it has been read from the official source.";
    }
  }

  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    category: product.category,
    description: product.description,
    imageNote: "Illustration tile — not a photograph of the item.",
    calories: panel ? panel.calories : null,
    proteinGrams: panel ? panel.proteinGrams : null,
    sodiumMg: panel ? panel.sodiumMg : null,
    priceUsd: priceOk ? config.priceUsd : null,
    priceNote: familyPriceNote ?? (priceOk
      ? `Price verified at Whataburger #111, Corpus Christi, TX on ${verifiedOn} — prices vary by location, not nationwide.`
      : GENERIC_PRICE_NOTE),
    availability: product.availabilityNote,
    allergens:
      config && config.allergensStatus === "verified" && config.allergensListed !== null
        ? config.allergensListed.length > 0
          ? config.allergensListed.join(", ")
          : "None listed in the official nutrition information for this item."
        : null,
    allergenSource:
      config && config.allergensStatus === "verified"
        ? `Official Whataburger nutrition dialog, Whataburger #111, checked ${verifiedOn}.`
        : null,
    sourceUrl: product.evidence.sourceUrl ?? FALLBACK_SOURCE,
    lastChecked: verifiedOn ?? "2026-10-17",
    verificationStatus: priceOk && nutritionOk ? "verified" : "awaiting-verification",
    limitedTime: product.limitedTime,
    featured: product.featured,
    kind: product.kind,
    nutritionNote: familyNutritionNote,
    pageHref: isEligibleForProductPage(product) ? productPagePath(product) : undefined,
  };
}

export const MENU_ITEMS: MenuItem[] = ACTIVE_PRODUCTS.map(project);

export const itemsByCategory = (slug: CategorySlug) =>
  MENU_ITEMS.filter((i) => i.category === slug);

export const searchItems = (query: string) => {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return MENU_ITEMS.filter(
    (i) =>
      i.name.toLowerCase().includes(q) ||
      i.description.toLowerCase().includes(q) ||
      i.category.includes(q)
  );
};

// Re-exported so existing imports of the canonical model have one home.
export { ACTIVE_PRODUCTS, allConfigurations };
export type { Product };
