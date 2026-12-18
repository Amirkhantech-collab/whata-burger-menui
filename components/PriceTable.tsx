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
      <div className="rounded-xl border border-orange-100 bg-white p-3 shadow-sm">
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
        <p className="mt-2 text-xs text-stone-600" role="status">
          Showing {filtered.length} of {rows.length} verified prices
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-4 rounded-xl border border-dashed border-orange-200 bg-orange-50 p-5 text-center">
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
            <h2 id={`prices-${slug}`} className="flex flex-wrap items-baseline gap-x-3 text-xl font-bold text-charcoal">
              {group.label}
              <span className="text-xs font-medium text-stone-500">{group.rows.length} prices</span>
            </h2>

            <div className="mt-2 hidden overflow-x-auto rounded-xl border border-orange-100 bg-white shadow-sm md:block">
              <table className="w-full min-w-[640px] text-left text-sm">
                <caption className="sr-only">
                  Verified {group.label} prices at Whataburger #111, 1521 Airline Rd, Corpus Christi, TX. Each row shows its check date.
                </caption>
                <thead>
                  <tr className="bg-orange-700 text-white">
                    <th scope="col" className="px-3 py-2.5 font-bold">Item</th>
                    <th scope="col" className="px-3 py-2.5 font-bold">Size / configuration</th>
                    <th scope="col" className="px-3 py-2.5 text-right font-bold">Price</th>
                    <th scope="col" className="px-3 py-2.5 font-bold">Checked</th>
                  </tr>
                </thead>
                <tbody>
                  {group.rows.map((r, i) => (
                    <tr key={r.key} className={`border-t border-orange-50 ${i % 2 === 1 ? "bg-orange-50/40" : "bg-white"} hover:bg-amber-50`}>
                      <td className="px-3 py-2.5">
                        <Link href={r.href} className="font-semibold text-charcoal hover:underline">{displayName(r)}</Link>
                        {r.limitedTime && (
                          <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">Limited time</span>
                        )}
                      </td>
                      <td className="px-3 py-2.5 text-stone-600">{r.configurationLabel}</td>
                      <td className="px-3 py-2.5 text-right font-extrabold tabular-nums text-orange-800">${r.priceUsd.toFixed(2)}</td>
                      <td className="whitespace-nowrap px-3 py-2.5 text-xs text-stone-500">{r.verifiedOn}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ul className="mt-2 space-y-2 md:hidden">
              {group.rows.map((r) => (
                <li key={r.key} className="rounded-lg border border-orange-100 bg-white px-3 py-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <Link href={r.href} className="font-semibold text-charcoal hover:underline">{displayName(r)}</Link>
                      <p className="mt-0.5 text-xs text-stone-600">{r.configurationLabel}</p>
                      <p className="mt-0.5 text-[11px] text-stone-500">Checked {r.verifiedOn}{r.limitedTime ? " · Limited time" : ""}</p>
                    </div>
                    <p className="shrink-0 rounded-md bg-orange-50 px-2 py-1 text-base font-extrabold tabular-nums text-orange-800">${r.priceUsd.toFixed(2)}</p>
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
