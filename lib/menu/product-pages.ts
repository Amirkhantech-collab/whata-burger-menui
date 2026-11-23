import { ACTIVE_PRODUCTS, allConfigurations, isNutritionPublishable, isPricePublishable } from "./index";
import type { Configuration, NutritionPanel, Product } from "./types";

/**
 * Individual product page eligibility (Phase 6B-2C), computed from the
 * canonical data — never hand-listed. A product earns its own page only
 * when ALL of the following hold:
 * - it is a standalone product (families and their variants stay inside
 *   the family/category experience — flavours and sizes never get URLs);
 * - its listing status is current (historical and unverified products
 *   never get pages);
 * - EVERY configuration has a field-verified price AND a dialog-verified
 *   nutrition panel (a page must not mix verified and guessed figures);
 * - it is not explicitly excluded below.
 */
const EXPLICIT_EXCLUSIONS = new Set([
  // One visitor-facing representation only: its Shakes-family variant.
  "white-chocolate-raspberry-shake",
]);

export function isEligibleForProductPage(p: Product): boolean {
  if (p.kind !== "standalone" || p.listingStatus !== "current") return false;
  if (EXPLICIT_EXCLUSIONS.has(p.id)) return false;
  const configs = allConfigurations(p);
  return (
    configs.length > 0 &&
    configs.every((c) => isPricePublishable(c) && isNutritionPublishable(c))
  );
}

export const ELIGIBLE_PRODUCTS: Product[] = ACTIVE_PRODUCTS.filter(isEligibleForProductPage);

export function productPagePath(p: Product): string {
  return `/menu/${p.category}/${p.slug}`;
}

export function eligibleProductBySlug(category: string, slug: string): Product | null {
  return ELIGIBLE_PRODUCTS.find((p) => p.category === category && p.slug === slug) ?? null;
}

/** Same-category eligible products, featured first, then A–Z. */
export function relatedProducts(p: Product, count = 4): Product[] {
  return ELIGIBLE_PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id)
    .sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false) || a.name.localeCompare(b.name))
    .slice(0, count);
}

/**
 * The panel as it may be displayed: identical to the recorded panel,
 * except that a serving weight the source data itself flags as held out
 * of public claims (implausible displayed values) is withheld — the
 * recorded value stays untouched in the canonical data.
 */
export function displayPanel(config: Configuration): NutritionPanel | null {
  if (!isNutritionPublishable(config) || !config.nutrition) return null;
  const held = (config.flags ?? []).some((f) => /held out of public/i.test(f));
  return held ? { ...config.nutrition, servingWeightGrams: null } : config.nutrition;
}
