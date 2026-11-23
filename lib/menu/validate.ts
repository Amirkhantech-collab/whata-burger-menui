import { ALL_PRODUCTS, allConfigurations } from "./index";
import type { Configuration, Product } from "./types";

export interface ValidationIssue {
  productId: string;
  rule: string;
  message: string;
}

function configIssues(product: Product, config: Configuration): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const at = `${product.id}/${config.id}`;
  const push = (rule: string, message: string) => issues.push({ productId: product.id, rule, message });

  if (config.priceStatus === "verified" && config.priceUsd === null)
    push("price-verified-needs-value", `${at}: priceStatus is "verified" but priceUsd is null.`);
  if (config.priceUsd !== null && config.priceStatus === "unverified")
    push("price-value-needs-status", `${at}: priceUsd is set but priceStatus is "unverified" — a value must not masquerade as unverified or vice versa.`);
  if (config.nutritionStatus === "verified") {
    if (config.nutrition === null)
      push("nutrition-verified-needs-panel", `${at}: nutritionStatus is "verified" but the panel is null.`);
    else if (config.nutrition.calories === null)
      push("nutrition-verified-needs-calories", `${at}: verified panel has null calories.`);
  }
  if (config.nutrition !== null) {
    const n = config.nutrition;
    if (n.cholesterolValue !== null && n.cholesterolUnitAsDisplayed === null)
      push("cholesterol-needs-unit", `${at}: cholesterol value present without its as-displayed unit.`);
    if (n.cholesterolUnitAsDisplayed !== null && n.cholesterolUnitAsDisplayed !== "g" && n.cholesterolUnitAsDisplayed !== "mg")
      push("cholesterol-unit-preserved", `${at}: cholesterol unit "${n.cholesterolUnitAsDisplayed}" is neither the dialog's "g" nor the 2021 PDF's "mg" — units must be preserved, never converted or invented.`);
  }
  if (config.allergensStatus === "verified" && config.allergensListed === null)
    push("allergens-verified-needs-list", `${at}: allergensStatus is "verified" but allergensListed is null (use [] for an empty as-displayed list).`);
  if (config.ingredientsStatus === "verified" && (config.ingredients === null || config.ingredients.length === 0))
    push("ingredients-verified-needs-entries", `${at}: ingredientsStatus is "verified" but no entries are recorded.`);
  if (config.ingredientsStatus === "none-at-source" && config.ingredients !== null)
    push("ingredients-none-at-source", `${at}: ingredientsStatus is "none-at-source" but entries are present.`);
  return issues;
}

/**
 * Structural and evidence validation for the whole dataset.
 * Returns an empty array when the data satisfies every rule.
 */
export function validateMenuData(products: Product[] = ALL_PRODUCTS): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const ids = new Set<string>();
  const slugs = new Set<string>();

  for (const p of products) {
    if (!p.id || !p.slug || !p.name)
      issues.push({ productId: p.id ?? "(missing id)", rule: "identity", message: "Every product needs an id, slug and name." });
    if (ids.has(p.id)) issues.push({ productId: p.id, rule: "duplicate-id", message: `Duplicate product id "${p.id}".` });
    ids.add(p.id);
    if (slugs.has(p.slug)) issues.push({ productId: p.id, rule: "duplicate-slug", message: `Duplicate product slug "${p.slug}".` });
    slugs.add(p.slug);

    if (p.kind === "family" && (!p.variants || p.variants.length === 0))
      issues.push({ productId: p.id, rule: "family-needs-variants", message: "A family product must have variants." });
    if (p.kind === "standalone" && (!p.configurations || p.configurations.length === 0))
      issues.push({ productId: p.id, rule: "standalone-needs-configurations", message: "A standalone product must have configurations." });

    const configs = allConfigurations(p);
    if (configs.length === 0)
      issues.push({ productId: p.id, rule: "no-configurations", message: "Product has no configurations at all." });
    for (const c of configs) issues.push(...configIssues(p, c));

    // Historical/excluded records must not carry current dialog-verified nutrition:
    // their evidence is older sources, and their figures are not current claims.
    if (p.listingStatus === "historical" || p.listingStatus === "excluded") {
      for (const c of configs) {
        if (c.nutritionStatus === "verified")
          issues.push({ productId: p.id, rule: "historical-not-current-verified", message: `${p.id}/${c.id}: a historical/excluded record must not carry "verified" current nutrition.` });
      }
    }
    // Verified field groups require dated evidence on the product record.
    const hasVerified = configs.some(
      (c) => c.priceStatus === "verified" || c.nutritionStatus === "verified" || c.allergensStatus === "verified"
    );
    if (hasVerified && (!p.evidence.verifiedOn || !p.evidence.sourceType))
      issues.push({ productId: p.id, rule: "verified-needs-evidence", message: "A product with verified fields needs dated, typed evidence." });
  }

  // Aliases must not collide with another product's slug or name (no duplicate active listings).
  for (const p of products) {
    for (const alias of p.aliases ?? []) {
      const clash = products.find((q) => q.id !== p.id && (q.slug === alias || q.name === alias));
      if (clash)
        issues.push({ productId: p.id, rule: "alias-collision", message: `Alias "${alias}" on ${p.id} collides with product ${clash.id}.` });
    }
  }
  return issues;
}
