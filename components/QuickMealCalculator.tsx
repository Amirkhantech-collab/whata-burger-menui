"use client";

import { useState } from "react";
import { mealTotals, type MealOption } from "../lib/menu/meal";
import { Icon } from "./Icons";

export type QuickMealOption = Omit<MealOption, "image" | "terms">;

export default function QuickMealCalculator({ options }: { options: QuickMealOption[] }) {
  const [choice, setChoice] = useState("");
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const selected = options.flatMap(option =>
    quantities[option.key] ? [{ option, quantity: quantities[option.key] }] : []
  );
  const { count, cents, values } = mealTotals(selected);
  const categories = [...new Set(options.map(option => option.categoryLabel))];

  function change(key: string, amount: number) {
    setQuantities(previous => ({ ...previous, [key]: Math.max(0, (previous[key] ?? 0) + amount) }));
  }

  return (
    <>
      <form className="quick-meal-form" onSubmit={event => {
        event.preventDefault();
        if (choice) change(choice, 1);
      }}>
        <div>
          <label htmlFor="quick-meal-item">Choose an item and size</label>
          <select id="quick-meal-item" value={choice} onChange={event => setChoice(event.target.value)}>
            <option value="">Select a menu item</option>
            {categories.map(category => (
              <optgroup label={category} key={category}>
                {options.filter(option => option.categoryLabel === category).map(option => (
                  <option key={option.key} value={option.key}>
                    {option.name} · {option.size} · ${option.priceUsd.toFixed(2)}{option.limitedTime ? " · Seasonal" : ""}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
        <button type="submit" disabled={!choice}>Add item</button>
      </form>
      {selected.length > 0 && (
        <ul className="quick-meal-items" aria-label="Items in your meal">
          {selected.map(({ option, quantity }) => (
            <li key={option.key}>
              <span><strong>{option.name}</strong><small>{option.size}{option.limitedTime ? " · Check availability" : ""}</small></span>
              <div className="quick-meal-quantity">
                <button type="button" onClick={() => change(option.key, -1)} aria-label={`Remove one ${option.name}, ${option.size}`}>−</button>
                <span aria-label={`Quantity: ${quantity}`}>{quantity}</span>
                <button type="button" onClick={() => change(option.key, 1)} aria-label={`Add one ${option.name}, ${option.size}`}>+</button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div role="status" aria-atomic="true" className="quick-meal-result">
        <dl>
          <div><dt>Subtotal</dt><dd>${(cents / 100).toFixed(2)}</dd></div>
          {values.map(({ label, unit, value }) => (
            <div key={label}><dt>{label}</dt><dd>{value === null ? "Unavailable" : `${value} ${unit}`}</dd></div>
          ))}
        </dl>
      </div>
      <div className="quick-meal-note">
        <span><Icon name="info" size={16} /> Individual prices before tax and fees.</span>
        {count > 0 && <button type="button" onClick={() => setQuantities({})}>Clear items</button>}
      </div>
    </>
  );
}
