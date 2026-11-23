import type { Product } from "./types";
import { BURGER_PRODUCTS } from "./data-burgers";
import { BREAKFAST_PRODUCTS } from "./data-breakfast";
import { CHICKEN_PRODUCTS } from "./data-chicken";
import { SIDES_SALADS_PRODUCTS } from "./data-sides-salads";
import { DRINK_PRODUCTS } from "./data-drinks";
import { FAMILY_PRODUCTS } from "./data-families";

export * from "./types";
export * from "./evidence";

/**
 * Every product record in the project, including historical and excluded
 * records (retained as internal evidence). Use `ACTIVE_PRODUCTS` for
 * anything reader-facing.
 */
export const ALL_PRODUCTS: Product[] = [
  ...BURGER_PRODUCTS,
  ...BREAKFAST_PRODUCTS,
  ...CHICKEN_PRODUCTS,
  ...SIDES_SALADS_PRODUCTS,
  ...DRINK_PRODUCTS,
  ...FAMILY_PRODUCTS,
];

/** Products that may appear in active menu listings (current + unverified-with-no-figures). */
export const ACTIVE_PRODUCTS: Product[] = ALL_PRODUCTS.filter(
  (p) => p.listingStatus === "current" || p.listingStatus === "unverified"
);

/** Records retained as evidence only — never shown in active listings. */
export const HISTORICAL_PRODUCTS: Product[] = ALL_PRODUCTS.filter(
  (p) => p.listingStatus === "historical" || p.listingStatus === "excluded"
);

export function productBySlug(slug: string): Product | undefined {
  return (
    ALL_PRODUCTS.find((p) => p.slug === slug) ??
    ALL_PRODUCTS.find((p) => (p.aliases ?? []).includes(slug))
  );
}
