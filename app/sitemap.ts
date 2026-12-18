import type { MetadataRoute } from "next";
import { SITE_URL, CATEGORIES } from "../lib/site";
import { ELIGIBLE_PRODUCTS, productPagePath } from "../lib/menu/product-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  // lastModified reflects when each tier's content last changed:
  // the site-wide foundation was rebuilt 2026-11-22; the product pages
  // were built 2026-11-23 (Phase 6B-2C).
  const lastModified = new Date("2026-11-22");
  const productModified = new Date("2026-11-23");
  const contentModified = new Date("2026-12-19");
  const revisedPages = new Set(["", "/menu", "/menu-prices", "/deals", "/nutrition"]);
  const revisedCategories = new Set(["breakfast", "kids"]);
  const staticPages = ["", "/menu", "/locations", "/menu-prices", "/deals", "/nutrition", "/allergens", "/about", "/sources-and-methodology", "/contact", "/privacy", "/disclaimer"];
  return [
    ...staticPages.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: revisedPages.has(p) ? contentModified : lastModified, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 })),
    ...CATEGORIES.map((c) => ({ url: `${SITE_URL}/menu/${c.slug}`, lastModified: revisedCategories.has(c.slug) ? contentModified : lastModified, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...ELIGIBLE_PRODUCTS.map((p) => ({ url: `${SITE_URL}${productPagePath(p)}`, lastModified: productModified, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
