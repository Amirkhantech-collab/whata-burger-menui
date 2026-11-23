import { ACTIVE_PRODUCTS, allConfigurations, isPricePublishable } from "./index";
import { isEligibleForProductPage, productPagePath } from "./product-pages";
import { REFERENCE_STORE } from "./evidence";
import { CATEGORIES } from "../site";
import type { CategorySlug } from "../site";

/**
 * Price-table rows for /menu-prices/, built on the server from the
 * canonical data. A row exists ONLY for a configuration whose price is
 * field-verified as current:
 * - historical and excluded products never appear (ACTIVE_PRODUCTS only);
 * - unverified prices never appear — a missing price is not a row, and is
 *   never rendered as $0;
 * - a genuinely displayed $0.00 (Water) IS a verified price and is kept;
 * - configurable products contribute one row per verified configuration —
 *   no single "representative" price is ever invented for them.
 */
export interface PriceRow {
  key: string;
  productId: string;
  productName: string;
  /** Family variant (flavour) name, or null for standalone products. */
  variantName: string | null;
  /** Size / build / type label of this exact configuration. */
  configurationLabel: string;
  priceUsd: number;
  category: CategorySlug;
  categoryLabel: string;
  limitedTime: boolean;
  store: string;
  verifiedOn: string;
  href: string;
  /** Lowercase search haystack: names + approved aliases + category. */
  terms: string;
}

const catLabel = (slug: CategorySlug) => CATEGORIES.find((c) => c.slug === slug)?.label ?? slug;

export function buildPriceRows(): PriceRow[] {
  const rows: PriceRow[] = [];
  for (const p of ACTIVE_PRODUCTS) {
    // A verified price always carries dated evidence (the data validator
    // enforces this); without a date there is nothing honest to display.
    const verifiedOn = p.evidence.verifiedOn;
    if (!verifiedOn) continue;
    const base = {
      productId: p.id,
      category: p.category,
      categoryLabel: catLabel(p.category),
      limitedTime: p.limitedTime ?? false,
      store: REFERENCE_STORE,
      verifiedOn,
      // Eligible standalone products link to their product page; families
      // and everything else link to the category experience (6B-2C).
      href: isEligibleForProductPage(p) ? productPagePath(p) : `/menu/${p.category}`,
    };
    if (p.kind === "family") {
      for (const v of p.variants ?? []) {
        for (const c of v.configurations) {
          if (!isPricePublishable(c)) continue;
          rows.push({
            ...base,
            key: `${p.id}:${v.id}:${c.id}`,
            productName: p.name,
            variantName: v.name,
            configurationLabel: c.label,
            priceUsd: c.priceUsd as number,
            terms: [p.name, v.name, ...(p.aliases ?? []), ...(v.aliases ?? []), base.categoryLabel].join(" ").toLowerCase(),
          });
        }
      }
    } else {
      for (const c of allConfigurations(p)) {
        if (!isPricePublishable(c)) continue;
        rows.push({
          ...base,
          key: `${p.id}:${c.id}`,
          productName: p.name,
          variantName: null,
          configurationLabel: c.label,
          priceUsd: c.priceUsd as number,
          terms: [p.name, ...(p.aliases ?? []), base.categoryLabel].join(" ").toLowerCase(),
        });
      }
    }
  }
  return rows;
}
