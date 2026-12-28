"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { menuMatcher } from "../lib/menu/match";
import type { PriceRow } from "../lib/menu/price-table";

/**
 * Searchable, filterable price tables for /menu-prices/ (redesigned in
 * Phase 7 as grouped, professional tables — one per category).
 * Every row arrived here already field-verified (see lib/menu/price-table.ts);
 * this component only presents rows — it never invents or alters a price.
 * A single responsive table per category keeps each price in the DOM once.
 */
export default function PriceTable({ rows }: { rows: PriceRow[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("all");
  const [budget, setBudget] = useState(false);
  const [light, setLight] = useState(false);
  const [sort, setSort] = useState<"name" | "price-asc" | "price-desc">("name");

  const categories = useMemo(
    () => [...new Map(rows.map((r) => [r.category, r.categoryLabel])).entries()],
    [rows]
  );

  const filtered = useMemo(() => {
    const matches = menuMatcher(q);
    let list = rows.filter(
      (r) => (cat === "all" || r.category === cat) && matches(r.terms) &&
        (!budget || r.priceUsd <= 5) && (!light || (r.calories !== null && r.calories <= 500))
    );
    if (sort === "price-asc") list = [...list].sort((a, b) => a.priceUsd - b.priceUsd);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.priceUsd - a.priceUsd);
    return list;
  }, [rows, q, cat, sort, budget, light]);

  // Group the filtered rows by category, keeping the canonical category
  // order and the active sort order inside each group.
  const groups = useMemo(() => {
    const byCat = new Map<string, { label: string; rows: PriceRow[] }>();
    for (const [slug, label] of categories) byCat.set(slug, { label, rows: [] });
    for (const r of filtered) byCat.get(r.category)?.rows.push(r);
    return [...byCat.entries()].filter(([, g]) => g.rows.length > 0);
  }, [categories, filtered]);

  const filtersActive = budget || light || q !== "" || cat !== "all" || sort !== "name";
  const reset = () => { setQ(""); setCat("all"); setSort("name"); setBudget(false); setLight(false); };
  const displayName = (r: PriceRow) => (r.variantName ? `${r.productName} — ${r.variantName}` : r.productName);

  return (
    <div>
      {/* Controls */}
      <div className="price-controls surface-card p-3">
        <div className="flex flex-wrap items-end gap-3">
          <div className="min-w-48 flex-1">
            <label htmlFor="price-search" className="mb-1 block text-xs font-bold uppercase tracking-wide text-stone-500">
              Search prices
            </label>
            <input
              id="price-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Try “Patty Melt”, “Sprite”, or “coffee”…"
              autoComplete="off"
              className="w-full rounded-lg border border-orange-200 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div>
            <label htmlFor="price-category" className="mb-1 block text-xs font-bold uppercase tracking-wide text-stone-500">
              Category
            </label>
            <select
              id="price-category"
              value={cat}
              onChange={(e) => setCat(e.target.value)}
              className="rounded-lg border border-orange-200 bg-white px-3 py-2"
            >
              <option value="all">All categories</option>
              {categories.map(([slug, label]) => (
                <option key={slug} value={slug}>{label}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="price-sort" className="mb-1 block text-xs font-bold uppercase tracking-wide text-stone-500">
              Sort
            </label>
            <select
              id="price-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="rounded-lg border border-orange-200 bg-white px-3 py-2"
            >
              <option value="name">Name A–Z</option>
              <option value="price-asc">Price low to high</option>
              <option value="price-desc">Price high to low</option>
            </select>
          </div>
          {filtersActive && (
            <button
              onClick={reset}
              className="rounded-lg border border-orange-200 px-3 py-2 text-sm font-semibold text-orange-800 hover:bg-orange-50"
            >
              Reset filters
            </button>
          )}
        </div>
        <div className="filter-pills">
          <button aria-pressed={budget} onClick={() => setBudget(!budget)}>$5 or less</button>
          <button aria-pressed={light} onClick={() => setLight(!light)}>500 Cal or less</button>
          <button className="print-action" disabled={!filtered.length} onClick={() => window.print()}>Print / Save PDF</button>
        </div>
        <p className="mt-2 text-xs text-stone-600" role="status">
          Showing {filtered.length} of {rows.length} checked prices. Calories appear where a full nutrition panel was verified.
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-4 surface-card surface-card--empty p-5 text-center">
          <p className="font-semibold">No verified prices match your search.</p>
          <p className="mt-1 text-sm text-stone-600">Try another search or category. Unverified prices are not estimated.</p>
          <button
            onClick={reset}
            className="mt-3 rounded-lg bg-orange-700 px-3 py-2 text-sm font-semibold text-white hover:bg-orange-800"
          >
            Clear filters
          </button>
        </div>
      ) : (
        groups.map(([slug, group]) => (
          <section key={slug} className="mt-6" aria-labelledby={`prices-${slug}`}>
            <h3 id={`prices-${slug}`} className="flex flex-wrap items-baseline gap-x-3 text-xl font-bold text-charcoal">
              {group.label}
              <span className="text-xs font-medium text-stone-500">{group.rows.length} {group.rows.length === 1 ? "price" : "prices"}</span>
            </h3>

            <div className="price-list mt-2 overflow-x-auto surface-card">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">
                  Verified {group.label} prices at Whataburger #111, 1521 Airline Rd, Corpus Christi, TX. Each row shows its check date.
                </caption>
                <thead>
                  <tr className="bg-orange-700 text-white">
                    <th scope="col" className="px-3 py-2.5 font-bold">Item</th>
                    <th scope="col" className="px-3 py-2.5 font-bold">Size / configuration</th>
                    <th scope="col" className="px-3 py-2.5 text-right font-bold">Price / Cal</th>
                    <th scope="col" className="px-3 py-2.5 font-bold">Checked</th>
                  </tr>
                </thead>
                <tbody>
                  {group.rows.map((r, i) => (
                    <tr key={r.key} className={`border-t border-orange-50 ${i % 2 === 1 ? "bg-orange-50/40" : "bg-white"} hover:bg-amber-50`}>
                      <td className="px-3 py-2.5">
                        <Link prefetch={false} href={r.href} className="font-semibold text-charcoal hover:underline">{displayName(r)}</Link>
                        {r.limitedTime && (
                          <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">Limited time</span>
                        )}
                      </td>
                      <td className="px-3 py-2.5 text-stone-600">{r.configurationLabel}</td>
                      <td className="px-3 py-2.5 text-right font-extrabold tabular-nums text-orange-800">${r.priceUsd.toFixed(2)}
                        {r.calories !== null && <span className="block text-xs font-medium text-stone-600">{r.calories} Cal</span>}
                      </td>
                      <td className="whitespace-nowrap px-3 py-2.5 text-xs text-stone-500"><span className="md:hidden">Checked </span>{r.verifiedOn}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </section>
        ))
      )}
    </div>
  );
}
