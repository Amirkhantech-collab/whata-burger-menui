import Link from "next/link";
import Image from "next/image";
import type { ConfigView, DrinksView, ProductView, VariantView } from "../lib/menu/drinks-view";
import { FAMILY_IMAGES, PRODUCT_IMAGES, ILLUSTRATIVE_CAPTION } from "../lib/menu/images";
import NutritionFacts, { CholesterolNote } from "./NutritionFacts";

/**
 * The Drinks & Shakes category experience (Phase 6B-2B). Fully
 * server-rendered from the canonical data view model — no client JS,
 * no second copy of the data. Families are presented as families
 * (never as thin per-flavor pages), and every value shown has already
 * passed the view model's field-level publication gates.
 */

const SIZE_RANK = (label: string) =>
  label.startsWith("Kids") ? 0 : label.startsWith("Small") ? 1 : label.startsWith("Medium") ? 2 : label.startsWith("Large") ? 3 : 4;

function sizeColumns(variants: VariantView[]): string[] {
  const labels = new Set<string>();
  for (const v of variants) for (const c of v.configs) labels.add(c.label);
  return [...labels].sort((a, b) => SIZE_RANK(a) - SIZE_RANK(b));
}

function Cell({ config }: { config: ConfigView | undefined }) {
  if (!config) return <span className="text-stone-400">—<span className="sr-only"> (not verified)</span></span>;
  return (
    <span className="block">
      <span className="font-semibold text-charcoal">
        {config.priceUsd !== null ? `$${config.priceUsd.toFixed(2)}` : "Price not verified"}
      </span>
      {config.calories !== null && (
        <span className="block text-xs text-stone-500">
          {config.calories} Cal{config.headlineOnly && <span title="Headline calories read from the item page; full nutrition panel not yet captured">*</span>}
        </span>
      )}
    </span>
  );
}

function AllergensLine({ config }: { config: ConfigView }) {
  if (config.allergensListed === null)
    return <p className="text-sm text-stone-500">Allergens: not yet verified for this configuration.</p>;
  return (
    <p className="text-sm text-stone-600">
      <span className="font-semibold text-charcoal">Allergens listed:</span>{" "}
      {config.allergensListed.length > 0 ? config.allergensListed.join(", ") : "none listed in the official information"}
      {config.allergensListed.length === 0 && (
        <span className="text-stone-500"> — an empty source list is not a claim that an item is allergen-free.</span>
      )}
      {config.allergensNote && <span className="block text-xs text-stone-500">{config.allergensNote}</span>}
    </p>
  );
}

function IngredientsBlock({ configs }: { configs: ConfigView[] }) {
  const withIngredients = configs.find((c) => c.ingredients && c.ingredients.length > 0);
  const first = configs[0];
  if (withIngredients) {
    return (
      <div className="text-sm text-stone-600">
        <p className="font-semibold text-charcoal">Ingredients (as listed by the official source)</p>
        <ul className="mt-1 list-disc space-y-1 pl-5">
          {withIngredients.ingredients!.map((ing, i) => <li key={i}>{ing}</li>)}
        </ul>
        {withIngredients.ingredientsStatus === "shared-list" && (
          <p className="mt-1 text-xs text-stone-500">This is the shared list the official source shows for this product group; it is not specific to one flavor or size.</p>
        )}
        {withIngredients.ingredientsNote && <p className="mt-1 text-xs text-stone-500">{withIngredients.ingredientsNote}</p>}
      </div>
    );
  }
  if (first && first.ingredientsStatus === "none-at-source")
    return <p className="text-sm text-stone-500">Ingredients: the official source provides no ingredient list for this product.</p>;
  return <p className="text-sm text-stone-500">Ingredients: not yet verified.</p>;
}

function ConfigDetails({ config, showAllergens = true }: { config: ConfigView; showAllergens?: boolean }) {
  return (
    <div className="mt-4">
      {/* h4 keeps the heading order valid in both contexts: under a
          family variant's h3 summary, and under a standalone product's
          h3 name (Phase 6B-4 accessibility fix; was h5, which skipped
          levels). */}
      <h4 className="font-semibold text-charcoal">{config.label}</h4>
      {config.panel ? (
        <div className="mt-2"><NutritionFacts panel={config.panel} /></div>
      ) : config.calories !== null ? (
        <p className="mt-1 text-sm text-stone-500">
          Headline calories only: {config.calories} Cal — the full nutrition panel for this configuration
          has not been captured yet, so no further values are published for it.
        </p>
      ) : (
        <p className="mt-1 text-sm text-stone-500">Nutrition: not yet verified for this configuration.</p>
      )}
      {showAllergens && <div className="mt-2"><AllergensLine config={config} /></div>}
    </div>
  );
}

/**
 * Allergen information usually does not vary between a product's sizes.
 * When every configuration carries the identical allergen record, it is
 * rendered ONCE for the product/variant instead of repeated per size;
 * when configurations genuinely differ (e.g. Craft Lemonade with a
 * topping), each configuration keeps its own line.
 */
function allergenSignature(c: ConfigView): string {
  return JSON.stringify([c.allergensListed, c.allergensNote]);
}

function ConfigDetailsGroup({ configs }: { configs: ConfigView[] }) {
  const shared = configs.length > 0 && configs.every((c) => allergenSignature(c) === allergenSignature(configs[0]));
  return (
    <>
      {configs.map((c) => (
        <ConfigDetails key={c.id} config={c} showAllergens={!shared} />
      ))}
      {shared && configs[0] && (
        <div className="mt-4">
          <AllergensLine config={configs[0]} />
          <p className="text-xs text-stone-500">The allergen information above is identical for every configuration shown here, as recorded at the source.</p>
        </div>
      )}
    </>
  );
}

function SourceNotes({ notes }: { notes: string[] }) {
  if (notes.length === 0) return null;
  return (
    <div className="mt-4 rounded-xl bg-cream p-4">
      <p className="text-xs font-bold uppercase tracking-wide text-stone-500">Source notes</p>
      <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-stone-600">
        {notes.map((n, i) => <li key={i}>{n}</li>)}
      </ul>
    </div>
  );
}

function FamilySection({ family }: { family: ProductView }) {
  const columns = sizeColumns(family.variants);
  const variantsWithPanel = family.variants.filter((v) => v.configs.some((c) => c.panel)).length;
  const partial = variantsWithPanel < family.variants.length;
  return (
    <section id={family.id} className="mt-12 scroll-mt-24" aria-labelledby={`${family.id}-h`}>
      <h2 id={`${family.id}-h`} className="text-2xl font-bold text-charcoal">
        {family.name} · {family.variants.length} flavors
      </h2>
      <p className="mt-2 max-w-3xl leading-relaxed text-stone-600">{family.description}</p>
      <p className="mt-1 text-sm text-stone-500">
        Prices and nutrition verified at Whataburger #111, Corpus Christi, TX on {family.verifiedOn}. Prices vary by location.
      </p>
      {FAMILY_IMAGES[family.id] && (
        <figure className="mt-5">
          <div className="relative aspect-[16/7] w-full overflow-hidden rounded-3xl shadow-sm md:aspect-[16/5]">
            <Image
              src={FAMILY_IMAGES[family.id].src}
              loading={family.id === "soft-drink" ? "eager" : "lazy"}
              alt={FAMILY_IMAGES[family.id].alt}
              fill
              sizes="(min-width: 1152px) 1152px, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-2 text-xs text-stone-500">{ILLUSTRATIVE_CAPTION}</figcaption>
        </figure>
      )}
      {partial && (
        <p className="mt-3 max-w-3xl surface-card surface-card--tint p-4 text-sm leading-relaxed text-stone-700">
          <strong>Verification in progress:</strong> full nutrition panels are verified for {variantsWithPanel} of{" "}
          {family.variants.length} variants in this family. For the rest, only the prices and headline
          calories shown below have been read from the official source — no full panels are published for
          them yet, and no values are interpolated.
        </p>
      )}
      <div role="region" aria-label={`${family.name} by size`} tabIndex={0} className="mt-5 overflow-x-auto surface-card">
        <table className="drink-prices w-full text-left text-sm">
          <caption className="sr-only">{family.name} flavors with verified prices and calories by size at Whataburger #111</caption>
          <thead>
            <tr className="border-b border-orange-100 bg-orange-50 text-charcoal">
              <th scope="col" className="px-4 py-3 font-bold">Flavor</th>
              {columns.map((col) => <th key={col} scope="col" className="px-4 py-3 font-bold">{col}</th>)}
            </tr>
          </thead>
          <tbody>
            {family.variants.map((v) => (
              <tr id={family.id + "-" + v.id} key={v.id} className="border-b border-orange-50 last:border-0 hover:bg-cream">
                <th scope="row" className="px-4 py-3 font-semibold text-charcoal">{v.name}</th>
                {columns.map((col) => (
                  <td key={col} className="px-4 py-3"><span className="drink-size" aria-hidden="true">{col}</span><Cell config={v.configs.find((c) => c.label === col)} /></td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-stone-500">
        * Headline calories read from the item page; the full nutrition panel for that size has not been captured yet.
        A dash means that size was not verified for that flavor — it does not mean the size is unavailable.
      </p>
      <div className="mt-5 space-y-3">
        {family.variants.map((v) => (
          <details key={v.id} className="surface-card p-5">
            <summary className="cursor-pointer font-semibold text-charcoal">
              <h3 className="inline text-base font-semibold">{v.name} — nutrition, allergens &amp; ingredients</h3>
            </summary>
            <ConfigDetailsGroup configs={v.configs} />
            <div className="mt-4"><IngredientsBlock configs={v.configs} /></div>
          </details>
        ))}
      </div>
      <CholesterolNote />
      <SourceNotes notes={family.notes} />
    </section>
  );
}

function StandaloneSection({ product }: { product: ProductView }) {
  return (
    <section id={product.id} className="min-w-0 surface-card p-6" aria-labelledby={`${product.id}-h`}>
      <div className="flex flex-wrap items-center gap-2">
        <h3 id={`${product.id}-h`} className="text-xl font-bold text-charcoal">{product.name}</h3>
        {product.limitedTime && (
          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">Seasonal · Check local availability</span>
        )}
      </div>
      {PRODUCT_IMAGES[product.id] && (
        <figure className="mt-4">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl">
            <Image
              src={PRODUCT_IMAGES[product.id].src}
              alt={PRODUCT_IMAGES[product.id].alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-1.5 text-xs text-stone-500">{ILLUSTRATIVE_CAPTION}</figcaption>
        </figure>
      )}
      <p className="mt-2 leading-relaxed text-stone-600">{product.description}</p>
      {product.aliases.length > 0 && (
        <p className="mt-1 text-sm text-stone-500">Also recorded as: {product.aliases.join(", ")}.</p>
      )}
      <p className="mt-1 text-sm text-stone-500">Verified at Whataburger #111, Corpus Christi, TX on {product.verifiedOn}.</p>
      {product.pageHref && (
        <p className="mt-2">
          <Link prefetch={false} href={product.pageHref} className="text-sm font-semibold text-orange-700 hover:underline">
            Open the full {product.name} product page →
          </Link>
        </p>
      )}
      <div role="region" aria-label={`${product.name} prices`} tabIndex={0} className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[480px] text-left text-sm">
          <caption className="sr-only">{product.name} configurations with verified prices at Whataburger #111</caption>
          <thead>
            <tr className="border-b border-orange-100 text-charcoal">
              <th scope="col" className="py-2 pr-4 font-bold">Configuration</th>
              <th scope="col" className="py-2 pr-4 font-bold">Price</th>
              <th scope="col" className="py-2 pr-4 font-bold">Calories</th>
              <th scope="col" className="py-2 font-bold">Protein / Sodium</th>
            </tr>
          </thead>
          <tbody>
            {product.configs.map((c) => (
              <tr key={c.id} className="border-b border-orange-50 last:border-0">
                <th scope="row" className="py-2 pr-4 font-semibold text-charcoal">{c.label}</th>
                <td className="py-2 pr-4">{c.priceUsd !== null ? `$${c.priceUsd.toFixed(2)}` : "Not verified"}</td>
                <td className="py-2 pr-4">
                  {c.calories !== null ? `${c.calories} Cal${c.headlineOnly ? "*" : ""}` : "Not verified"}
                </td>
                <td className="py-2">
                  {c.panel ? `${c.panel.proteinGrams ?? "—"} g / ${c.panel.sodiumMg ?? "—"} mg` : "Panel pending"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <details className="mt-4">
        <summary className="cursor-pointer font-semibold text-orange-700">
          Full nutrition, allergens &amp; ingredients
        </summary>
        <ConfigDetailsGroup configs={product.configs} />
        <div className="mt-4"><IngredientsBlock configs={product.configs} /></div>
      </details>
      <SourceNotes notes={product.notes} />
    </section>
  );
}

export default function DrinksExperience({ view }: { view: DrinksView }) {
  return (
    <div>
      <nav aria-label="Drinks sections" className="mt-8 flex flex-wrap gap-2">
        {view.families.map((f) => (
          <a key={f.id} href={`#${f.id}`} className="rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-800 hover:bg-orange-200">
            {f.name} family ↓
          </a>
        ))}
        <a href="#more-drinks" className="rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-800 hover:bg-orange-200">
          More drinks ↓
        </a>
      </nav>

      {view.families.map((f) => <FamilySection key={f.id} family={f} />)}

      <section id="more-drinks" className="mt-14 scroll-mt-24" aria-labelledby="more-drinks-h">
        <h2 id="more-drinks-h" className="text-2xl font-bold text-charcoal">More drinks</h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-stone-600">
          Compare individual drinks by size. Open an item for more details about ingredients and nutrition.
        </p>
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {view.standalones.map((p) => <StandaloneSection key={p.id} product={p} />)}
        </div>
        <CholesterolNote />
      </section>
    </div>
  );
}
