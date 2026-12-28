"use client";
import { useMemo, useState } from "react";
import type { MenuItem } from "../lib/menu-data";
import { menuMatcher } from "../lib/menu/match";
import MenuCard from "./MenuCard";

export default function CategoryFilter({ items }: { items: MenuItem[] }) {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"name" | "featured">("name");
  const [onlyLimited, setOnlyLimited] = useState(false);
  const filtered = useMemo(() => {
    const matches = menuMatcher(q);
    let list = items.filter(i => matches(i.name + " " + i.description, i.name));
    if (onlyLimited) list = list.filter((i) => i.limitedTime);
    // Items arrive alphabetized from the server, independent of browser locale.
    if (sort === "featured") list = [...list].sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false));
    return list;
  }, [items, q, sort, onlyLimited]);
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <label className="sr-only" htmlFor="filter">Filter items in this category</label>
        <input id="filter" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter in this category…" className="min-w-48 flex-1 rounded-lg border border-orange-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
        <label className="sr-only" htmlFor="sort">Sort items</label>
        <select id="sort" value={sort} onChange={(e) => setSort(e.target.value as "name" | "featured")} className="rounded-lg border border-orange-200 px-3 py-2">
          <option value="name">Sort: A–Z</option>
          <option value="featured">Sort: Featured first</option>
        </select>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={onlyLimited} onChange={(e) => setOnlyLimited(e.target.checked)} /> Limited-time only
        </label>
      </div>
      <p className="mt-2 text-xs text-stone-600" role="status">Showing {filtered.length} of {items.length} items.</p>
      {filtered.length === 0 ? (
        <div className="mt-3 surface-card surface-card--empty p-4 text-center">
          <p className="font-semibold">No items match your filter.</p>
          <p className="mt-1 text-sm text-stone-600">Clear the search or uncheck “Limited-time only” to see the full category.</p>
          <button onClick={() => { setQ(""); setOnlyLimited(false); }} className="mt-3 rounded-lg bg-orange-700 px-3 py-2 text-sm font-semibold text-white hover:bg-orange-800">Clear filters</button>
        </div>
      ) : (
        <div className="mt-3 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((i) => <MenuCard key={i.id} item={i} />)}
        </div>
      )}
    </div>
  );
}
