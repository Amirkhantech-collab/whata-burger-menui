import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { eligibleProductBySlug } from "./lib/menu/product-pages";
import { categoryBySlug } from "./lib/site";

/**
 * Genuine 404s for invalid menu URLs (Phase 6B-2C review correction).
 *
 * Under Cache Components, the root shell is prerendered and streamed
 * with HTTP 200 before a dynamic page's notFound() can run, so invalid
 * /menu/<category> and /menu/<category>/<item> URLs answered 200 with a
 * streamed not-found screen. This proxy validates those two path shapes
 * against the same source of truth the pages use (the category list and
 * the computed product-page eligibility) BEFORE rendering, and rewrites
 * anything invalid to a path no route matches — for which the framework
 * serves its real 404 response. Valid paths pass through untouched, so
 * prerendering, caching, and prefetch behaviour are unchanged.
 */
export function proxy(request: NextRequest) {
  const parts = request.nextUrl.pathname.split("/").filter(Boolean);
  const category = parts[1];
  const item = parts[2];

  const valid =
    category !== undefined &&
    categoryBySlug(category) !== undefined &&
    (item === undefined || eligibleProductBySlug(category, item) !== null);

  if (valid) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = "/__not-found";
  url.search = "";
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/menu/:category", "/menu/:category/:item"],
};
