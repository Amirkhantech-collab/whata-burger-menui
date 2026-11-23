import { ACTIVE_PRODUCTS, isNutritionPublishable, isPricePublishable } from "./index";
import { isEligibleForProductPage, productPagePath } from "./product-pages";
import type { Configuration, NutritionPanel, Product } from "./types";

/**
 * View model for the Drinks & Shakes category experience (Phase 6B-2B).
 * Built on the server from the canonical model — no second copy of the
 * data exists. Publication rules enforced here, before anything renders:
 * - a full nutrition panel is exposed ONLY when dialog-verified;
 * - headline calories are exposed for verified AND partial panels, with
 *   `headlineOnly` marking the partial ones so the UI can label them;
 * - a price is exposed only when field-verified (a missing price stays
 *   null — never 0; Water's genuine $0.00 passes because it IS verified);
 * - allergens/ingredients are exposed only with their recorded status;
 * - serving weights are withheld for the Soft Drink and Tea families and
 *   for Craft Lemonade (Phase 4I recommendation; flagged inconsistencies
 *   in the source's displayed weights);
 * - internal bookkeeping flags (file paths, project-history notes) are
 *   filtered out of the visitor-facing notes.
 */
export interface ConfigView {
  id: string;
  label: string;
  priceUsd: number | null;
  calories: number | null;
  headlineOnly: boolean;
  panel: NutritionPanel | null;
  allergensListed: string[] | null;
  allergensNote: string | null;
  ingredients: string[] | null;
  ingredientsStatus: Configuration["ingredientsStatus"];
  ingredientsNote: string | null;
}

export interface VariantView {
  id: string;
  name: string;
  configs: ConfigView[];
}

export interface ProductView {
  id: string;
  name: string;
  aliases: string[];
  description: string;
  limitedTime: boolean;
  verifiedOn: string;
  variants: VariantView[];
  configs: ConfigView[];
  notes: string[];
  /** Canonical product page (Phase 6B-2C) when this product earned one. */
  pageHref: string | null;
}

const WEIGHT_WITHHELD = new Set(["soft-drink", "tea", "craft-lemonade"]);

function toConfigView(product: Product, c: Configuration): ConfigView {
  const panelVerified = isNutritionPublishable(c);
  let panel = panelVerified ? c.nutrition : null;
  if (panel && WEIGHT_WITHHELD.has(product.id)) {
    panel = { ...panel, servingWeightGrams: null };
  }
  return {
    id: c.id,
    label: c.label,
    priceUsd: isPricePublishable(c) ? c.priceUsd : null,
    calories: c.nutrition ? c.nutrition.calories : null,
    headlineOnly: c.nutritionStatus === "partial",
    panel,
    allergensListed: c.allergensStatus === "verified" ? c.allergensListed : null,
    allergensNote: c.allergensNote ?? null,
    ingredients: c.ingredientsStatus === "verified" || c.ingredientsStatus === "shared-list" ? c.ingredients : null,
    ingredientsStatus: c.ingredientsStatus,
    ingredientsNote: c.ingredientsNote ?? null,
  };
}

function toProductView(p: Product): ProductView {
  return {
    id: p.id,
    name: p.name,
    aliases: p.aliases ?? [],
    description: p.description,
    limitedTime: p.limitedTime ?? false,
    // Every drinks product in the active set carries dated evidence; the
    // fallback wording keeps the type honest if that ever changes.
    verifiedOn: p.evidence.verifiedOn ?? "date not recorded",
    variants: (p.variants ?? []).map((v) => ({
      id: v.id,
      name: v.name,
      configs: v.configurations.map((c) => toConfigView(p, c)),
    })),
    configs: (p.configurations ?? []).map((c) => toConfigView(p, c)),
    notes: (p.flags ?? []).filter((f) => !f.includes("lib/menu") && !f.includes("project entry") && !f.includes("project data")),
    pageHref: isEligibleForProductPage(p) ? productPagePath(p) : null,
  };
}

export interface DrinksView {
  families: ProductView[];
  standalones: ProductView[];
}

/**
 * Products kept out of the public Drinks experience by decision, with
 * their canonical records fully preserved in the data model:
 * - family-size-drink — nutrition verification DEFERRED (Phase 5 / 6A
 *   decision 6; only prices and headline totals were ever read), and it
 *   was not in the Phase 6B-2B standalone scope. Removed from the public
 *   experience in the 6B-2B review corrections.
 * - white-chocolate-raspberry-shake (standalone record) — the product's
 *   one visitor-facing representation is its Shakes-family variant
 *   (6B-2B review corrections). Its product-specific ingredient evidence
 *   is merged into that variant below, so no evidence is lost publicly.
 */
const NOT_IN_DRINKS_EXPERIENCE = new Set(["family-size-drink", "white-chocolate-raspberry-shake"]);

export function buildDrinksView(): DrinksView {
  const drinks = ACTIVE_PRODUCTS.filter((p) => p.category === "drinks-shakes");
  const order = ["soft-drink", "tea", "shakes"];
  const families = drinks
    .filter((p) => p.kind === "family")
    .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
    .map(toProductView);

  // Merge the standalone WCR Shake record's product-specific ingredients
  // into its single visitor-facing representation (the family variant).
  const standaloneWcr = drinks.find((p) => p.id === "white-chocolate-raspberry-shake");
  const shakesView = families.find((f) => f.id === "shakes");
  if (standaloneWcr && shakesView) {
    const source = (standaloneWcr.configurations ?? []).find(
      (c) => c.ingredientsStatus === "verified" && c.ingredients && c.ingredients.length > 0
    );
    const variant = shakesView.variants.find((v) => v.name === standaloneWcr.name);
    if (source && variant) {
      for (const c of variant.configs) {
        c.ingredients = source.ingredients;
        c.ingredientsStatus = "verified";
        c.ingredientsNote =
          "From this flavour's own listing on the official menu, which gives a product-specific ingredient list; the family listing itself shows a shared list.";
      }
    }
  }

  const standalones = drinks
    .filter((p) => p.kind === "standalone" && !NOT_IN_DRINKS_EXPERIENCE.has(p.id))
    .map(toProductView);
  return { families, standalones };
}
