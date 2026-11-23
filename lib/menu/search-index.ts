import { ACTIVE_PRODUCTS } from "./index";
import { isEligibleForProductPage, productPagePath } from "./product-pages";
import { CATEGORIES } from "../site";

/**
 * A minimal, serialisable search index built from the canonical data on the
 * server. Only names, aliases, variant names and category labels are indexed
 * — never nutrition values or historical records (ACTIVE_PRODUCTS only).
 * The full data files are never shipped to the browser; this index is
 * passed to the search component as a prop.
 */
export interface SearchEntry {
  key: string;
  /** What the visitor sees as the result title. */
  label: string;
  /** Secondary line: the category, or the family a flavour belongs to. */
  detail: string;
  href: string;
  /** Lowercase haystack: name + aliases + category + variant names. */
  terms: string;
}

export function buildSearchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [];
  const catLabel = (slug: string) => CATEGORIES.find((c) => c.slug === slug)?.label ?? slug;

  for (const p of ACTIVE_PRODUCTS) {
    // Phase 6B-2B review decisions: Family-Size Drink is deferred and has
    // no public representation to land on; the standalone WCR Shake record
    // is represented solely by its Shakes-family variant (indexed below
    // as a variant entry), so neither gets a duplicate product entry.
    if (p.id === "family-size-drink" || p.id === "white-chocolate-raspberry-shake") continue;
    // Eligible products resolve to their canonical product page (Phase
    // 6B-2C); everything else resolves to its category experience.
    const href = isEligibleForProductPage(p) ? productPagePath(p) : `/menu/${p.category}`;
    entries.push({
      key: p.id,
      label: p.name,
      detail: catLabel(p.category),
      href,
      terms: [p.name, ...(p.aliases ?? []), catLabel(p.category), p.category].join(" ").toLowerCase(),
    });
    // Flavours/variants inside a family are searchable by their own names.
    for (const v of p.variants ?? []) {
      entries.push({
        key: `${p.id}:${v.id}`,
        label: v.name,
        detail: `In the ${p.name} family · ${catLabel(p.category)}`,
        href,
        terms: [v.name, ...(v.aliases ?? []), p.name, catLabel(p.category)].join(" ").toLowerCase(),
      });
    }
  }
  return entries;
}
