import type { MetadataRoute } from "next";
import { canonical, CATEGORIES } from "../lib/site";
import { ELIGIBLE_PRODUCTS, productPagePath } from "../lib/menu/product-pages";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // lastModified reflects when each tier's content last changed:
  // the site-wide foundation was rebuilt 2026-11-22; the product pages
  // were built 2026-11-23 (Phase 6B-2C).
  const lastModified = new Date("2026-11-22");
  const productModified = new Date("2026-11-23");
  const contentModified = new Date("2026-12-26");
  const revisedPages = new Set(["", "/menu", "/menu-prices", "/nutrition", "/contact", "/locations", "/sources-and-methodology", "/allergens"]);
  const toolPages = new Set(["", "/menu", "/menu-prices", "/meal-calculator", "/nutrition", "/locations", "/deals", "/privacy", "/sources-and-methodology"]);
  const toolModified = new Date("2026-12-27");
  const guideModified = new Date("2026-12-28");
  const guidePages = ["", "/menu", "/menu-prices", "/group-ordering", "/sauces", "/whatameals", "/lunch-dinner", "/gift-cards", "/lighter-options", "/deals", "/nutrition",
    "/secret-menu", "/happy-hour", "/kids-whatameal-2026", "/bacon-wrangler", "/first-order", "/shakes-and-malts", "/about"];
  const staticPages = [...guidePages, "/locations", "/meal-calculator", "/allergens", "/sources-and-methodology", "/contact", "/privacy", "/disclaimer"];
  return [
    ...staticPages.map((p) => ({ url: canonical(p || "/"), lastModified: guidePages.includes(p) ? guideModified : toolPages.has(p) ? toolModified : revisedPages.has(p) ? contentModified : lastModified, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 })),
    ...CATEGORIES.map((c) => ({ url: canonical(`/menu/${c.slug}`), lastModified: ["kids", "drinks-shakes"].includes(c.slug) ? guideModified : c.slug === "desserts" ? toolModified : contentModified, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...ELIGIBLE_PRODUCTS.map((p) => ({ url: canonical(productPagePath(p)), lastModified: productModified, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
