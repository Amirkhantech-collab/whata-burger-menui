"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import type { SearchEntry } from "../lib/menu/search-index";
import { CATEGORIES } from "../lib/site";

/**
 * Client-side menu search over a server-built index of ACTIVE products.
 * Matches product names, approved aliases, family variant (flavour) names
 * and categories. Historical-only products are not in the index and can
 * never appear as current results.
 */
export default function SearchBox({ index }: { index: SearchEntry[] }) {
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();
  const results = useMemo(() => {
    if (query.length < 2) return [];
    return index.filter((e) => e.terms.includes(query)).slice(0, 8);
  }, [index, query]);
  const matchingCats = useMemo(() => {
    if (query.length < 2) return [];
    return CATEGORIES.filter((c) => c.label.toLowerCase().includes(query) || c.blurb.toLowerCase().includes(query));
  }, [query]);

  return (
    <div className="w-full max-w-2xl">
      <label htmlFor="menu-search" className="sr-only">Search the menu</label>
      <input
        id="menu-search"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search the menu — try “Sprite”, “Patty Melt”, or “taquito”…"
        autoComplete="off"
        className="w-full rounded-full border border-orange-200 bg-white px-5 py-3 text-base text-charcoal shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
      />
      {query.length >= 2 && (
        <div className="mt-2 rounded-2xl border border-orange-100 bg-white p-4 text-left shadow-md">
          {results.length === 0 && matchingCats.length === 0 ? (
            <p className="text-sm text-stone-600">
              No items matched “{q}”. Try a menu item name like “Patty Melt”, a flavour like “Sprite”, or browse a category below.
            </p>
          ) : (
            <>
              {matchingCats.length > 0 && (
                <div className="mb-3">
                  <p className="text-xs font-bold uppercase tracking-wide text-stone-500">Categories</p>
                  <ul className="mt-1 space-y-1">
                    {matchingCats.map((c) => (
                      <li key={c.slug}><Link className="font-medium text-orange-700 hover:underline" href={`/menu/${c.slug}`}>{c.label} →</Link></li>
                    ))}
                  </ul>
                </div>
              )}
              {results.length > 0 && (
                <>
                  <p className="text-xs font-bold uppercase tracking-wide text-stone-500">Items</p>
                  <ul className="mt-1 space-y-1.5">
                    {results.map((r) => (
                      <li key={r.key}>
                        <Link className="text-stone-800 hover:underline" href={r.href}>
                          {r.label} <span className="text-sm text-stone-500">· {r.detail}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
