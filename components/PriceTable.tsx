"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import type { PriceRow } from "../lib/menu/price-table";

/**
 * Searchable, filterable price tables for /menu-prices/ (redesigned in
 * Phase 7 as grouped, professional tables — one per category).
 * Every row arrived here already field-verified (see lib/menu/price-table.ts);
 * this component only presents rows — it never invents or alters a price.
 * Desktop gets accessible tables with sticky headings; mobile gets cards.
 * Both render the same filtered rows, grouped by category.
 */
export default function PriceTable({ rows }: { rows: PriceRow[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("all");
  const [sort, setSort] = useState<"name" | "price-asc" | "price-desc">("name");

  const categories = useMemo(
    () => [...new Map(rows.map((r) => [r.category, r.categoryLabel])).entries()],
    [rows]
  );

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    let list = rows.filter(
      (r) => (cat === "all" || r.category === cat) && (query === "" || r.terms.includes(query))
    );
    if (sort === "name") list = [...list].sort((a, b) => (a.productName + (a.variantName ?? "") + a.configurationLabel).localeCompare(b.productName + (b.variantName ?? "") + b.configurationLabel));
    if (sort === "price-asc") list = [...list].sort((a, b) => a.priceUsd - b.priceUsd);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.priceUsd - a.priceUsd);
    return list;
  }, [rows, q, cat, sort]);

  // Group the filtered rows by category, keeping the canonical category
  // order and the active sort order inside each group.
  const groups = useMemo(() => {
    const byCat = new Map<string, { label: string; rows: PriceRow[] }>();
    for (const [slug, label] of categories) byCat.set(slug, { label, rows: [] });
    for (const r of filtered) byCat.get(r.category)?.rows.push(r);
    return [...byCat.entries()].filter(([, g]) => g.rows.length > 0);
  }, [categories, filtered]);

  const filtersActive = q !== "" || cat !== "all" || sort !== "name";
  const reset = () => { setQ(""); setCat("all"); setSort("name"); };
  const displayName = (r: PriceRow) => (r.variantName ? `${r.productName} — ${r.variantName}` : r.productName);

  return (
    <div>
      {/* Controls */}
      <div className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-end gap-3">
          <div className="min-w-56 flex-1">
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
              className="w-full rounded-lg border border-orange-200 bg-white px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-500"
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
              className="rounded-lg border border-orange-200 bg-white px-3 py-2.5"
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
              className="rounded-lg border border-orange-200 bg-white px-3 py-2.5"
            >
              <option value="name">Name A–Z</option>
              <option value="price-asc">Price low to high</option>
              <option value="price-desc">Price high to low</option>
            </select>
          </div>
          {filtersActive && (
            <button
              onClick={reset}
              className="rounded-full border border-orange-200 px-4 py-2.5 text-sm font-semibold text-orange-700 hover:bg-orange-50"
            >
              Reset filters
            </button>
          )}
        </div>
        <p className="mt-3 text-sm text-stone-600" role="status">
          Showing {filtered.length} of {rows.length} verified prices — all at Whataburger #111, Corpus Christi, TX.
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-orange-200 bg-orange-50 p-8 text-center">
          <p className="font-semibold">No verified prices match your search.</p>
          <p className="mt-1 text-sm text-stone-600">
            An item may be missing because its price has not been verified at Store #111 yet — this guide
            never fills gaps with guesses. Try a different name, or browse the category pages.
          </p>
          <button
            onClick={reset}
            className="mt-4 rounded-full bg-orange-700 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-800"
          >
            Clear search &amp; filters
          </button>
        </div>
      ) : (
        groups.map(([slug, group]) => (
          <section key={slug} className="mt-8" aria-labelledby={`prices-${slug}`}>
            <h2 id={`prices-${slug}`} className="flex flex-wrap items-baseline gap-x-3 text-xl font-bold text-charcoal">
              {group.label}
              <span className="text-sm font-medium text-stone-500">{group.rows.length} verified price{group.rows.length === 1 ? "" : "s"}</span>
            </h2>

            {/* Desktop / tablet table */}
            <div className="mt-3 hidden overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm md:block">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">
                  Verified {group.label} prices at Whataburger #111, 1521 Airline Rd, Corpus Christi, TX, checked November 22, 2026
                </caption>
                <thead>
                  <tr className="bg-orange-700 text-white">
                    <th scope="col" className="px-4 py-3 font-bold">Item</th>
                    <th scope="col" className="px-4 py-3 font-bold">Size / configuration</th>
                    <th scope="col" className="px-4 py-3 text-right font-bold">Price</th>
                    <th scope="col" className="px-4 py-3 font-bold">Verified</th>
                  </tr>
                </thead>
                <tbody>
                  {group.rows.map((r, i) => (
                    <tr key={r.key} className={`border-t border-orange-50 ${i % 2 === 1 ? "bg-orange-50/50" : "bg-white"} hover:bg-amber-50`}>
                      <td className="px-4 py-3">
                        <Link href={r.href} className="font-semibold text-charcoal hover:underline">{displayName(r)}</Link>
                        {r.limitedTime && (
                          <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">Limited time</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-stone-600">{r.configurationLabel}</td>
                      <td className="px-4 py-3 text-right text-base font-extrabold tabular-nums text-charcoal">${r.priceUsd.toFixed(2)}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-stone-500">{r.verifiedOn}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <ul className="mt-3 space-y-3 md:hidden">
              {group.rows.map((r) => (
                <li key={r.key} className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link href={r.href} className="font-semibold text-charcoal hover:underline">{displayName(r)}</Link>
                      <p className="mt-0.5 text-sm text-stone-600">{r.configurationLabel}</p>
                      <p className="mt-0.5 text-xs text-stone-500">
                        Verified {r.verifiedOn} at Store #111
                        {r.limitedTime && " · Limited time"}
                      </p>
                    </div>
                    <p className="text-lg font-extrabold tabular-nums text-charcoal">${r.priceUsd.toFixed(2)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
