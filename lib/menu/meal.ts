import type { PriceRow } from "./price-table";

export type MealOption = Pick<PriceRow, "key" | "priceUsd" | "calories" | "protein" | "carbs" | "fat" |
  "sodium" | "categoryLabel" | "terms" | "limitedTime"> & { name: string; size: string; image: string };

export const nutrients = {
  calories: ["Calories", "Cal"], protein: ["Protein", "g"], carbs: ["Carbs", "g"],
  fat: ["Fat", "g"], sodium: ["Sodium", "mg"],
} as const;

type MealNutrients = Pick<MealOption, "priceUsd" | keyof typeof nutrients>;

export function mealTotals(items: { option: MealNutrients; quantity: number }[]) {
  let count = 0, cents = 0;
  for (const { option, quantity } of items) {
    count += quantity;
    cents += Math.round(option.priceUsd * 100) * quantity;
  }
  const values = (Object.keys(nutrients) as (keyof typeof nutrients)[]).map(key => {
    let total: number | null = 0;
    for (const { option, quantity } of items) {
      const value = option[key];
      if (value === null) { total = null; break; }
      total += value * quantity;
    }
    const [label, unit] = nutrients[key];
    return { label, unit, value: total === null ? null : Math.round(total * 100) / 100 };
  });
  return { count, cents, values };
}
