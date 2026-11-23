import type { NutritionPanel } from "../lib/menu/types";

/**
 * Renders one dialog-verified nutrition panel exactly as recorded —
 * every field nullable, cholesterol with its as-displayed unit.
 * Fields the source did not display are simply absent, never zero-filled.
 * Markup is deliberately lean (styling lives in the `.nf` rules in
 * globals.css) because a page may render a hundred panels.
 */
const ROWS: { key: keyof NutritionPanel; label: string; unit: string }[] = [
  { key: "calories", label: "Calories", unit: "" },
  { key: "caloriesFromFat", label: "Calories from fat", unit: "" },
  { key: "totalFatGrams", label: "Total fat", unit: " g" },
  { key: "saturatedFatGrams", label: "Saturated fat", unit: " g" },
  { key: "transFatGrams", label: "Trans fat", unit: " g" },
  { key: "sodiumMg", label: "Sodium", unit: " mg" },
  { key: "carbohydratesGrams", label: "Total carbohydrates", unit: " g" },
  { key: "fiberGrams", label: "Dietary fiber", unit: " g" },
  { key: "sugarsGrams", label: "Sugars", unit: " g" },
  { key: "proteinGrams", label: "Protein", unit: " g" },
  { key: "servingWeightGrams", label: "Serving weight", unit: " g" },
];

export default function NutritionFacts({ panel }: { panel: NutritionPanel }) {
  return (
    <dl className="nf">
      {ROWS.map(({ key, label, unit }) => {
        const value = panel[key];
        if (value === null || value === undefined) return null;
        return (
          <div key={key}>
            <dt>{label}</dt>
            <dd>{value}{unit}</dd>
          </div>
        );
      })}
      {panel.cholesterolValue !== null && (
        <div>
          <dt>Cholesterol</dt>
          <dd>
            {panel.cholesterolValue} {panel.cholesterolUnitAsDisplayed}{" "}
            <span>(unit as displayed)</span>
          </dd>
        </div>
      )}
    </dl>
  );
}

export function CholesterolNote() {
  return (
    <p className="mt-3 text-xs leading-relaxed text-stone-500">
      Cholesterol is shown with the unit exactly as the official source currently displays it (“g”).
      Whataburger&apos;s official 2021 nutrition PDF labels the same values in milligrams — the conflict
      is unresolved in the source, so treat cholesterol figures with caution.
    </p>
  );
}
