"use client";
import { useMemo, useState } from "react";
import type { MenuItem } from "../lib/menu-data";
import { categoryBySlug } from "../lib/site";

type Comparison = Pick<MenuItem, "id" | "name" | "category" | "calories" | "priceUsd" | "sodiumMg" | "proteinGrams">;

export default function CompareTool({ items }: { items: Comparison[] }) {
  const [selected, setSelected] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const chosen = useMemo(() => items.filter((item) => selected.includes(item.id)), [items, selected]);
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return items.filter((item) =>
      `${item.name} ${categoryBySlug(item.category)?.label ?? item.category}`.toLowerCase().includes(term)
    );
  }, [items, query]);

  const toggle = (id: string) => {
    setSelected((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : current.length >= 3 ? current : [...current, id]
    );
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-52 flex-1">
          <label htmlFor="compare-search" className="mb-1 block text-xs font-semibold text-stone-600">Find a menu item</label>
          <input
            id="compare-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by item or category"
            className="w-full rounded-lg border border-orange-200 px-3 py-2 text-sm transition-colors hover:border-orange-300 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
        <p className="text-xs font-semibold text-stone-600" role="status">{selected.length} of 3 selected</p>
      </div>

      <div className="mt-3 max-h-60 overflow-y-auto surface-card">
        {filtered.length === 0 ? (
          <p className="p-3 text-sm text-stone-600">No menu items match that search.</p>
        ) : (
          <ul className="divide-y divide-orange-50">
            {filtered.map((item) => (
              <li key={item.id}>
                <label className="flex cursor-pointer items-center gap-2 px-3 py-2 text-sm transition hover:bg-orange-50">
                  <input
                    type="checkbox"
                    checked={selected.includes(item.id)}
                    onChange={() => toggle(item.id)}
                    disabled={!selected.includes(item.id) && selected.length >= 3}
                    className="accent-orange-700"
                  />
                  <span className="min-w-0 flex-1 truncate font-medium text-charcoal">{item.name}</span>
                  <span className="shrink-0 text-xs text-stone-500">{categoryBySlug(item.category)?.label}</span>
                </label>
              </li>
            ))}
          </ul>
        )}
      </div>

      {selected.length === 3 && (
        <p className="mt-2 text-xs text-amber-800">You can compare up to three items. Remove one to choose another.</p>
      )}

      {chosen.length === 0 ? (
        <p className="mt-3 rounded-lg bg-cream px-3 py-3 text-sm text-stone-600">
          Select up to three items to compare verified nutrition.
        </p>
      ) : (
        <div tabIndex={0} role="region" aria-label="Selected items" className="mt-3 overflow-x-auto rounded-lg border border-orange-100">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-charcoal text-white">
                <th scope="col" className="px-3 py-2 font-semibold">Details</th>
                {chosen.map((item) => <th key={item.id} scope="col" className="px-3 py-2 font-semibold">{item.name}</th>)}
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-orange-100 bg-white">
                <th scope="row" className="px-3 py-2 font-medium">Calories</th>
                {chosen.map((item) => <td key={item.id} className="px-3 py-2">{item.calories !== null ? `${item.calories} Cal` : "Awaiting verification"}</td>)}
              </tr>
              <tr className="border-t border-orange-100 bg-orange-50/50">
                <th scope="row" className="px-3 py-2 font-medium">Protein</th>
                {chosen.map((item) => <td key={item.id} className="px-3 py-2">{item.proteinGrams !== null ? `${item.proteinGrams} g` : "Awaiting verification"}</td>)}
              </tr>
              <tr className="border-t border-orange-100 bg-white">
                <th scope="row" className="px-3 py-2 font-medium">Sodium</th>
                {chosen.map((item) => <td key={item.id} className="px-3 py-2">{item.sodiumMg !== null ? `${item.sodiumMg} mg` : "Awaiting verification"}</td>)}
              </tr>
              <tr className="border-t border-orange-100 bg-orange-50/50">
                <th scope="row" className="px-3 py-2 font-medium">Price</th>
                {chosen.map((item) => <td key={item.id} className="px-3 py-2">{item.priceUsd !== null ? `$${item.priceUsd.toFixed(2)}` : "Not verified"}</td>)}
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {selected.length > 0 && (
        <button
          onClick={() => setSelected([])}
          className="mt-3 rounded-lg border border-orange-200 px-3 py-2 text-sm font-semibold text-orange-800 hover:bg-orange-50"
        >
          Clear comparison
        </button>
      )}
    </div>
  );
}
