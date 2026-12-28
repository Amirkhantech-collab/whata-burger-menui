"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { mealTotals, type MealOption } from "../lib/menu/meal";
import { menuMatcher } from "../lib/menu/match";
import { Icon } from "./Icons";

type Props = { options: MealOption[] };

export default function MealCalculator({ options }: Props) {
  return (
    <Suspense fallback={<Calculator options={options} />}>
      <MealFromLink options={options} />
    </Suspense>
  );
}

function MealFromLink({ options }: Props) {
  const key = useSearchParams().get("item");
  const initial = options.find(option => option.key === key);
  return <Calculator key={initial?.key} options={options} initial={initial} />;
}

function Calculator({ options, initial }: Props & { initial?: MealOption }) {
  const [quantities, setQuantities] = useState<Record<string, number>>(initial ? { [initial.key]: 1 } : {});
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [limit, setLimit] = useState(8);
  const match = menuMatcher(query);
  const results = options.filter(item => (!category || item.categoryLabel === category) && match(item.terms, item.name));
  const selected = options.filter(option => quantities[option.key]).map(option => ({ option, quantity: quantities[option.key] }));
  const { count, cents, values } = mealTotals(selected);
  const total = "$" + (cents / 100).toFixed(2);

  function change(key: string, delta: number) {
    setQuantities(prev => ({ ...prev, [key]: Math.max(0, (prev[key] || 0) + delta) }));
  }

  return (
    <div className="meal-grid">
      <section aria-labelledby="choose-heading" className="surface-card meal-picker">
        <h2 id="choose-heading">Choose items</h2>
        <div className="meal-fields">
          <input type="search" aria-label="Find an item or size" placeholder="Try small fries or iced coffee"
            maxLength={100} value={query} onChange={e => { setQuery(e.target.value); setLimit(8); }} />
          <select aria-label="Filter by category" value={category} onChange={e => { setCategory(e.target.value); setLimit(8); }}>
            <option value="">All categories</option>
            {Array.from(new Set(options.map(o => o.categoryLabel))).map(label => <option key={label}>{label}</option>)}
          </select>
        </div>
        <p className="text-sm text-stone-600 mt-3" role="status">{results.length ? results.length + (results.length === 1 ? " option" : " options") : "No matching items."}
          {(query || category) && <button className="ml-3 font-bold text-orange-800" onClick={() => { setQuery(""); setCategory(""); setLimit(8); }}>Clear filters</button>}
        </p>
        <ul>
          {results.slice(0, limit).map(option => (
            <li key={option.key} className="meal-choice">
              <Image src={option.image} width={48} height={48} alt="" />
              <div>
                <strong>{option.name}</strong>
                <span>{option.size}{option.limitedTime && " · Limited time"}</span>
                <span><b>${option.priceUsd.toFixed(2)}</b> · {option.calories === null ? "Nutrition unavailable" : option.calories + " Cal"}</span>
              </div>
              <button aria-label={"Add " + option.name + ", " + option.size} onClick={() => change(option.key, 1)}>
                + Add{quantities[option.key] ? " (" + quantities[option.key] + ")" : ""}
              </button>
            </li>
          ))}
        </ul>
        {limit < results.length && <button className="more-choices" onClick={() => setLimit(limit + 12)}>Show more items</button>}
      </section>
      <section id="meal" className="surface-card meal-summary" aria-labelledby="meal-heading">
        <div className="meal-title">
          <h2 id="meal-heading">Your meal</h2>
          {count > 0 && <button onClick={() => setQuantities({})}>Clear meal</button>}
        </div>
        <div className="meal-stats" aria-live="polite" aria-atomic="true">
          <div><span>{count} {count === 1 ? "item" : "items"} · Before tax</span><strong>{total}</strong></div>
          {values.map(({ label, value, unit }) => (
            <div key={label}><span>{label}</span><strong>{value === null ? "—" : value + " " + unit}</strong></div>
          ))}
        </div>
        <p className="mt-3 text-sm text-stone-600">Individual prices exclude taxes, fees and combo discounts.</p>
        {values.some(v => v.value === null) && <p className="mt-2 text-sm font-bold text-orange-800">A dash means at least one serving is missing nutrition data.</p>}
        {count === 0 && <p className="meal-empty">Tap <b>+ Add</b> to start your meal.</p>}
        <ul>
          {selected.map(({ option, quantity }) => (
            <li className="meal-line" key={option.key}>
              <div><strong>{option.name}</strong><span>{option.size} · ${(quantity * option.priceUsd).toFixed(2)}</span>
                {option.calories === null && <span>Nutrition unavailable</span>}
              </div>
              <div className="stepper">
                <button aria-label={"Decrease " + option.name + ", " + option.size} onClick={() => change(option.key, -1)}>−</button>
                <b>{quantity}</b>
                <button aria-label={"Increase " + option.name + ", " + option.size} onClick={() => change(option.key, 1)}>+</button>
              </div>
            </li>
          ))}
        </ul>
      </section>
      {count > 0 && <a className="meal-jump" href="#meal">{count} {count === 1 ? "item" : "items"} · {total}
        {values[0].value !== null && <span className="meal-energy">· {values[0].value} Cal</span>}
        <strong>View meal</strong><Icon name="arrow" size={17}/></a>}
    </div>
  );
}
