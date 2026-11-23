"use client";
import { useMemo, useState } from "react";
import { MENU_ITEMS } from "../lib/menu-data";

export default function CompareTool() {
  const [selected, setSelected] = useState<string[]>([]);
  const chosen = useMemo(() => MENU_ITEMS.filter((i) => selected.includes(i.id)), [selected]);
  const toggle = (id: string) => {
    setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : prev.length >= 3 ? prev : [...prev, id]);
  };
  return (
    <div>
      <p className="text-sm text-stone-600">Pick up to 3 items to compare. Nutrition values appear only when verified from an official source; otherwise the table honestly shows “Awaiting verification”.</p>
      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {MENU_ITEMS.map((i) => (
          <label key={i.id} className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${selected.includes(i.id) ? "border-orange-500 bg-orange-50" : "border-stone-200 bg-white"}`}>
            <input type="checkbox" checked={selected.includes(i.id)} onChange={() => toggle(i.id)} disabled={!selected.includes(i.id) && selected.length >= 3} />
            {i.name}
          </label>
        ))}
      </div>
      {selected.length >= 3 && <p className="mt-2 text-sm text-amber-800">Compare is limited to 3 items. Uncheck one to choose another.</p>}
      {chosen.length === 0 ? (
        <p className="mt-6 rounded-xl border border-dashed border-orange-200 bg-orange-50 p-6 text-center text-sm text-stone-600">No items selected yet. Choose up to 3 items above to build a comparison.</p>
      ) : (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
            <thead><tr className="border-b"><th className="p-2">Field</th>{chosen.map((c) => <th key={c.id} className="p-2">{c.name}</th>)}</tr></thead>
            <tbody>
              <tr className="border-b"><th className="p-2 font-medium">Category</th>{chosen.map((c) => <td key={c.id} className="p-2 capitalize">{c.category}</td>)}</tr>
              <tr className="border-b"><th className="p-2 font-medium">Calories</th>{chosen.map((c) => <td key={c.id} className="p-2">{c.calories ?? "Awaiting verification"}</td>)}</tr>
              <tr className="border-b"><th className="p-2 font-medium">Protein (g)</th>{chosen.map((c) => <td key={c.id} className="p-2">{c.proteinGrams ?? "Awaiting verification"}</td>)}</tr>
              <tr className="border-b"><th className="p-2 font-medium">Sodium (mg)</th>{chosen.map((c) => <td key={c.id} className="p-2">{c.sodiumMg ?? "Awaiting verification"}</td>)}</tr>
              <tr className="border-b"><th className="p-2 font-medium">Price</th>{chosen.map((c) => <td key={c.id} className="p-2">{c.priceUsd ? `$${c.priceUsd.toFixed(2)}` : "Prices vary by location"}</td>)}</tr>
              <tr><th className="p-2 font-medium">Availability</th>{chosen.map((c) => <td key={c.id} className="p-2">{c.availability}</td>)}</tr>
            </tbody>
          </table>
        </div>
      )}
      <button onClick={() => setSelected([])} className="mt-4 rounded-full border border-orange-300 px-4 py-2 text-sm font-semibold text-orange-800 hover:bg-orange-50">Clear comparison</button>
    </div>
  );
}
