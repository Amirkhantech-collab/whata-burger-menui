import { ACTIVE_PRODUCTS, allConfigurations, isNutritionPublishable, isPricePublishable, type Configuration } from "./index";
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
  calories: number | null;
  protein: number | null;
  carbs: number | null;
  fat: number | null;
  sodium: number | null;
  category: CategorySlug;
  categoryLabel: string;
  limitedTime: boolean;
  store: string;
  verifiedOn: string;
  href: string;
  /** Lowercase search haystack: names + approved aliases + category. */
  terms: string;
}

function facts(config: Configuration) {
  const panel = isNutritionPublishable(config) ? config.nutrition : null;
  return {
    calories: panel?.calories ?? null,
    protein: panel?.proteinGrams ?? null,
    carbs: panel?.carbohydratesGrams ?? null,
    fat: panel?.totalFatGrams ?? null,
    sodium: panel?.sodiumMg ?? null,
  };
}

const catLabel = (slug: CategorySlug) => CATEGORIES.find((c) => c.slug === slug)?.label ?? slug;

export function buildPriceRows(): PriceRow[] {
  const rows: PriceRow[] = [];
  for (const p of ACTIVE_PRODUCTS) {
    // Apply the same publication gate as search and the category pages.
    if (p.listingStatus !== "current" || (p.kind !== "family" && !isEligibleForProductPage(p))) continue;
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
            ...facts(c),
            limitedTime: base.limitedTime || v.id.startsWith("white-chocolate-raspberry-"),
            href: "/menu/" + p.category + "#" + p.id + "-" + v.id,
            key: `${p.id}:${v.id}:${c.id}`,
            productName: p.name,
            variantName: v.name,
            configurationLabel: c.label,
            priceUsd: c.priceUsd as number,
            terms: [p.name, v.name, ...(v.aliases ?? []), base.categoryLabel, c.label].join(" ").toLowerCase(),
          });
        }
      }
    } else {
      for (const c of allConfigurations(p)) {
        if (!isPricePublishable(c)) continue;
        rows.push({
          ...base,
          ...facts(c),
          key: `${p.id}:${c.id}`,
          productName: p.name,
          variantName: null,
          configurationLabel: c.label,
          priceUsd: c.priceUsd as number,
          terms: [p.name, ...(p.aliases ?? []), base.categoryLabel, c.label].join(" ").toLowerCase(),
        });
      }
    }
  }
  // Tea is also offered through the Soft Drink picker. Keep every distinct
  // size and every difference in price, nutrition or date.
  const teaOptions = new Set<string>();
  const distinct = rows.filter(r => {
    if (r.productId !== "tea" && r.productId !== "soft-drink") return true;
    const id = [r.variantName, r.configurationLabel, r.priceUsd, r.calories, r.protein, r.carbs, r.fat, r.sodium, r.verifiedOn].join("|");
    if (teaOptions.has(id)) return false;
    teaOptions.add(id);
    return true;
  });
  // Sort once on the server so visitors with a different locale hydrate the same rows.
  const byName = new Intl.Collator("en-US");
  const label = (r: PriceRow) => r.productName + (r.variantName ?? "") + r.configurationLabel;
  return distinct.sort((a, b) => CATEGORIES.findIndex(c => c.slug === a.category) -
    CATEGORIES.findIndex(c => c.slug === b.category) || byName.compare(label(a), label(b)));
}
