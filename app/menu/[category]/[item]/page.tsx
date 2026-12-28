import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { pageMetadata, jsonLd, breadcrumbLd } from "../../../../lib/seo";
import { PRODUCT_IMAGES, ILLUSTRATIVE_CAPTION } from "../../../../lib/menu/images";
import { categoryBySlug } from "../../../../lib/site";
import { allConfigurations } from "../../../../lib/menu/index";
import {
  ELIGIBLE_PRODUCTS,
  eligibleProductBySlug,
  relatedProducts,
  displayPanel,
  productPagePath,
} from "../../../../lib/menu/product-pages";
import type { Configuration, Product } from "../../../../lib/menu/types";
import Breadcrumbs from "../../../../components/Breadcrumbs";
import NutritionFacts, { CholesterolNote } from "../../../../components/NutritionFacts";
import { Icon } from "../../../../components/Icons";

export const dynamicParams = false;

export async function generateStaticParams() {
  return ELIGIBLE_PRODUCTS.map((p) => ({ category: p.category, item: p.slug }));
}

const fmt = (n: number) => `$${n.toFixed(2)}`;

export async function generateMetadata({ params }: { params: Promise<{ category: string; item: string }> }) {
  const { category, item } = await params;
  const product = eligibleProductBySlug(category, item);
  if (!product) return {};
  const config = allConfigurations(product)[0];
  const panel = displayPanel(config);
  const title = /whataburger/i.test(product.name) ? product.name : `Whataburger ${product.name}`;
  return pageMetadata({
    path: productPagePath(product),
    title: `${title} – Price & Calories`,
    image: PRODUCT_IMAGES[product.id],
    description: `${product.name} at Whataburger #111 in Corpus Christi, TX (${product.evidence.verifiedOn}) — ${config.priceUsd !== null ? fmt(config.priceUsd) : "check local price"}${panel ? ` and ${panel.calories} Cal` : ""}. See serving options and allergen information.`,
  });
}

const SOURCE_TYPE_LABEL: Record<Product["evidence"]["sourceType"], string> = {
  "official-site-dialog": "Read from the official Whataburger item page and its nutrition information dialog",
  "official-site-page": "Read from the official Whataburger online menu pages",
  "official-app": "Recorded from the official Whataburger app",
  "official-pdf-2021": "Official Whataburger nutrition PDF (historical)",
};

function allergenSignature(c: Configuration): string {
  return JSON.stringify([c.allergensListed, c.allergensNote ?? null, c.allergensStatus]);
}

function AllergensBlock({ configs }: { configs: Configuration[] }) {
  const shared = configs.every((c) => allergenSignature(c) === allergenSignature(configs[0]));
  const renderOne = (c: Configuration, label?: string) => (
    <div key={c.id} className="mt-3">
      {label && <h3 className="font-semibold text-charcoal">{label}</h3>}
      {c.allergensStatus === "verified" && c.allergensListed !== null ? (
        <p className="mt-1 leading-relaxed text-stone-600">
          <span className="font-semibold text-charcoal">Allergens listed:</span>{" "}
          {c.allergensListed.length > 0 ? c.allergensListed.join(", ") : "none listed in the official information"}
          {c.allergensListed.length === 0 && (
            <span className="text-stone-500"> — an empty source list is not proof that an item is allergen-free.</span>
          )}
          {c.allergensNote && <span className="block text-sm text-stone-500">{c.allergensNote}</span>}
        </p>
      ) : (
        <p className="mt-1 text-stone-500">Allergen information has not been verified for this configuration.</p>
      )}
    </div>
  );
  return (
    <>
      {shared ? (
        <>
          {renderOne(configs[0])}
          {configs.length > 1 && (
            <p className="mt-1 text-sm text-stone-500">Identical for every configuration of this product, as recorded at the source.</p>
          )}
        </>
      ) : (
        configs.map((c) => renderOne(c, c.label))
      )}
      <p className="mt-4 rounded-xl bg-cream p-4 text-sm leading-relaxed text-stone-600">
        Allergen information is reproduced exactly as the official source lists it. Whataburger states
        that it does not operate allergen-free kitchens or restaurants, so cross-contact is possible, and
        ingredient formulations can change. If you have an allergy, confirm with the restaurant before
        ordering — do not rely on this page alone.
      </p>
    </>
  );
}

function IngredientsBlock({ configs }: { configs: Configuration[] }) {
  const first = configs[0];
  if (first.ingredientsStatus === "none-at-source") {
    return <p className="mt-2 leading-relaxed text-stone-600">The official source provides no ingredient list for this product, so none is published here.</p>;
  }
  if (first.ingredientsStatus === "shared-list" && !first.ingredients) {
    // The source shows a shared group list, and Phase 6A deliberately
    // recorded no product-specific entries from it — say exactly that.
    return (
      <>
        <p className="mt-2 leading-relaxed text-stone-600">
          The official source shows a shared ingredient list for this product group rather than a list
          for this product itself, so no product-specific ingredients are published here.
        </p>
        {first.ingredientsNote && <p className="mt-2 text-sm leading-relaxed text-stone-500">{first.ingredientsNote}</p>}
      </>
    );
  }
  if (first.ingredientsStatus === "unverified" || !first.ingredients) {
    return <p className="mt-2 leading-relaxed text-stone-600">Ingredients for this product have not been verified yet, so none are published here.</p>;
  }
  const distinct = new Map<string, { label: string; ingredients: string[] }>();
  for (const c of configs) {
    if (c.ingredients && c.ingredients.length > 0) {
      distinct.set(JSON.stringify(c.ingredients), { label: c.label, ingredients: c.ingredients });
    }
  }
  const lists = [...distinct.values()];
  return (
    <>
      {first.ingredientsStatus === "shared-list" && (
        <p className="mt-2 text-sm text-stone-500">
          The official source shows a shared ingredient list for this product group; it is reproduced
          below and is not specific to one size or flavour.
        </p>
      )}
      {lists.map((l) => (
        <div key={l.label} className="mt-3">
          {lists.length > 1 && <h3 className="font-semibold text-charcoal">{l.label}</h3>}
          <ul className="mt-1 list-disc space-y-1 pl-5 leading-relaxed text-stone-600">
            {l.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
          </ul>
        </div>
      ))}
      {first.ingredientsNote && <p className="mt-2 text-sm text-stone-500">{first.ingredientsNote}</p>}
    </>
  );
}

function nutritionLd(product: Product) {
  const panel = displayPanel(allConfigurations(product)[0]);
  if (!panel) return null;
  const nutrition: Record<string, string> = {};
  if (panel.calories !== null) nutrition.calories = `${panel.calories} calories`;
  if (panel.totalFatGrams !== null) nutrition.fatContent = `${panel.totalFatGrams} g`;
  if (panel.saturatedFatGrams !== null) nutrition.saturatedFatContent = `${panel.saturatedFatGrams} g`;
  if (panel.carbohydratesGrams !== null) nutrition.carbohydrateContent = `${panel.carbohydratesGrams} g`;
  if (panel.fiberGrams !== null) nutrition.fiberContent = `${panel.fiberGrams} g`;
  if (panel.sugarsGrams !== null) nutrition.sugarContent = `${panel.sugarsGrams} g`;
  if (panel.proteinGrams !== null) nutrition.proteinContent = `${panel.proteinGrams} g`;
  if (panel.sodiumMg !== null) nutrition.sodiumContent = `${panel.sodiumMg} mg`;
  // No cholesterol (its source unit is in unresolved conflict), no serving
  // size, and no offers/price markup — this is an informational page.
  return {
    "@context": "https://schema.org",
    "@type": "MenuItem",
    name: product.name,
    description: product.description,
    nutrition: { "@type": "NutritionInformation", ...nutrition },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ category: string; item: string }> }) {
  const { category, item } = await params;
  const product = eligibleProductBySlug(category, item);
  if (!product) notFound();
  const cat = categoryBySlug(product.category);
  const configs = allConfigurations(product);
  const path = productPagePath(product);
  const related = relatedProducts(product);
  const notes = (product.flags ?? []).filter(
    (f) => !f.includes("lib/menu") && !f.includes("project entry") && !f.includes("project data")
  );
  const ld = nutritionLd(product);

  return (
    <>
      {jsonLd(breadcrumbLd(path, [
        { name: "Home", path: "/" },
        { name: "Menu", path: "/menu" },
        { name: `${cat?.label} Menu`, path: `/menu/${product.category}` },
        { name: product.name, path },
      ]))}
      {ld && jsonLd(ld)}
      <Breadcrumbs
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Menu", href: "/menu" },
          { name: `${cat?.label} Menu`, href: `/menu/${product.category}` },
          { name: product.name },
        ]}
      />
      <div className="category-intro product-intro"><div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-orange-100 px-2 py-0.5 text-xs font-semibold text-orange-800">{cat?.label}</span>
        {product.limitedTime && (
          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">Seasonal · Check local availability</span>
        )}
        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-800">Verified at Store #111</span>
      </div>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-charcoal md:text-4xl">{product.name}</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">{product.description}</p>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone-500">
        {product.limitedTime ? "This is a past price check. Ask your restaurant if the item is still available." : product.availabilityNote}
      </p>
      {product.aliases && product.aliases.length > 0 && (
        <p className="mt-1 text-sm text-stone-500">Also recorded as: {product.aliases.join(", ")}.</p>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <strong className="text-3xl font-black text-orange-700">{configs[0].priceUsd !== null ? fmt(configs[0].priceUsd) : "Check price"}</strong>
        {displayPanel(configs[0]) && <span className="font-bold">{displayPanel(configs[0])?.calories} Cal</span>}
        {configs.length > 1 && <span>{configs[0].label}</span>}
        {configs[0].priceUsd !== null && <Link prefetch={false}
          href={"/meal-calculator?item=" + encodeURIComponent(product.id + ":" + configs[0].id)}
          className="rounded-full bg-orange-700 px-4 py-3 text-sm font-bold text-white hover:bg-orange-800">
          Start a meal with this item
        </Link>}
      </div>
      <div className="mt-5 flex flex-wrap gap-4 font-semibold text-orange-800">
        <a href="#nutrition-h">Nutrition ↓</a><a href="#ingredients-h">Ingredients ↓</a><a href="#allergens-h">Allergens ↓</a>
      </div>
      </div>
      <figure>
        <div className="intro-photo">
          <Image src={PRODUCT_IMAGES[product.id].src} alt={PRODUCT_IMAGES[product.id].alt}
            fill preload fetchPriority="high" sizes="(min-width: 1250px) 540px, (min-width: 768px) 43vw, 95vw" />
        </div>
        <figcaption className="mt-2 text-xs text-stone-500">{ILLUSTRATIVE_CAPTION}</figcaption>
      </figure>
      </div>
      <aside className="mt-6 surface-card p-4 text-sm leading-relaxed text-stone-700" aria-label="Reference store disclosure">
        <strong>Whataburger #111, 1521 Airline Rd, Corpus Christi, TX</strong> · Checked {product.evidence.verifiedOn} · Prices vary by location.{" "}
        <Link href="/locations" className="font-semibold text-orange-700 hover:underline">Why prices vary →</Link>
      </aside>
      <section className="mt-8" aria-labelledby="price-h">
        <h2 id="price-h" className="text-2xl font-bold text-charcoal">Price &amp; configurations</h2>
        <div tabIndex={0} role="region" aria-labelledby="price-h" className="mt-4 overflow-x-auto surface-card">
          <table className="w-full min-w-[480px] text-left text-sm">
            <caption className="sr-only">{product.name} configurations with verified prices at Whataburger #111</caption>
            <thead>
              <tr className="border-b border-orange-100 bg-orange-50 text-charcoal">
                <th scope="col" className="px-4 py-3 font-bold">Configuration</th>
                <th scope="col" className="px-4 py-3 font-bold">Price</th>
                <th scope="col" className="px-4 py-3 font-bold">Calories</th>
                <th scope="col" className="px-4 py-3 font-bold">Protein / Sodium</th>
              </tr>
            </thead>
            <tbody>
              {configs.map((c) => {
                const panel = displayPanel(c);
                return (
                  <tr key={c.id} className="border-b border-orange-50 last:border-0">
                    <th scope="row" className="px-4 py-3 font-semibold text-charcoal">{c.label}</th>
                    <td className="px-4 py-3">{c.priceUsd !== null ? fmt(c.priceUsd) : "Not verified"}</td>
                    <td className="px-4 py-3">{panel ? `${panel.calories} Cal` : "Not verified"}</td>
                    <td className="px-4 py-3">{panel ? `${panel.proteinGrams ?? "—"} g / ${panel.sodiumMg ?? "—"} mg` : "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-sm text-stone-500">
          Prices are for the configurations shown, at the reference store on the date above. See the full{" "}
          <Link href="/menu-prices" className="font-semibold text-orange-700 hover:underline">menu price table</Link>{" "}
          for every verified price in this guide.
        </p>
      </section>

      <section className="mt-10" aria-labelledby="nutrition-h">
        <h2 id="nutrition-h" className="text-2xl font-bold text-charcoal">Nutrition</h2>
        {configs.map((c) => {
          const panel = displayPanel(c);
          return (
            <div key={c.id} className="mt-5 surface-card p-5">
              <h3 className="font-semibold text-charcoal">{c.label}</h3>
              {panel ? (
                <div className="mt-3"><NutritionFacts panel={panel} /></div>
              ) : (
                <p className="mt-2 text-sm text-stone-500">Full nutrition has not been verified for this configuration.</p>
              )}
            </div>
          );
        })}
        <CholesterolNote />
      </section>

      <section className="mt-10" aria-labelledby="ingredients-h">
        <h2 id="ingredients-h" className="text-2xl font-bold text-charcoal">Ingredients</h2>
        <IngredientsBlock configs={configs} />
      </section>

      <section className="mt-10" aria-labelledby="allergens-h">
        <h2 id="allergens-h" className="text-2xl font-bold text-charcoal">Allergens</h2>
        <AllergensBlock configs={configs} />
      </section>

      <section className="mt-10 surface-card p-6" aria-labelledby="source-h">
        <h2 id="source-h" className="text-xl font-bold text-charcoal">Source &amp; verification</h2>
        <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-3">
          <div>
            <dt className="font-semibold text-charcoal">Source</dt>
            <dd className="mt-0.5 text-stone-600">{SOURCE_TYPE_LABEL[product.evidence.sourceType]}</dd>
          </div>
          <div>
            <dt className="font-semibold text-charcoal">Reference store</dt>
            <dd className="mt-0.5 text-stone-600">{product.evidence.store}</dd>
          </div>
          <div>
            <dt className="font-semibold text-charcoal">Verified on</dt>
            <dd className="mt-0.5 text-stone-600">{product.evidence.verifiedOn}</dd>
          </div>
        </dl>
        <p className="mt-3 text-sm leading-relaxed text-stone-600">{product.evidence.sourceDetail}</p>
        {notes.length > 0 && (
          <>
            <p className="mt-4 text-xs font-bold uppercase tracking-wide text-stone-500">Source notes</p>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-stone-600">
              {notes.map((n, i) => <li key={i}>{n}</li>)}
            </ul>
          </>
        )}
        {product.historicalNotes && product.historicalNotes.length > 0 && (
          <>
            <p className="mt-4 text-xs font-bold uppercase tracking-wide text-stone-500">Historical notes (not current values)</p>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-stone-600">
              {product.historicalNotes.map((n, i) => <li key={i}>{n}</li>)}
            </ul>
          </>
        )}
        <p className="mt-3 text-sm">
          <Link href="/sources-and-methodology" className="font-semibold text-orange-700 hover:underline">How this guide verifies →</Link>
        </p>
      </section>

      {related.length > 0 && (
        <section className="mt-10" aria-labelledby="related-h">
          <h2 id="related-h" className="text-2xl font-bold text-charcoal">Related {cat?.label.toLowerCase()} items</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => {
              const rc = allConfigurations(r)[0];
              const rp = displayPanel(rc);
              return (
                <Link key={r.id} href={productPagePath(r)} className="surface-card card-link guide-card">
                  <div>
                    <h3 className="font-bold leading-snug">{r.name}</h3>
                    <p className="mt-1 text-sm text-stone-600">
                      <b className="text-orange-800">{rc.priceUsd !== null ? fmt(rc.priceUsd) : "Price varies"}</b>
                      {rp ? ` · ${rp.calories} Cal` : ""}
                    </p>
                  </div>
                  <span className="card-arrow"><Icon name="arrow" size={16} /></span>
                </Link>
              );
            })}
          </div>
          <p className="mt-4 text-sm">
            <Link href={`/menu/${product.category}`} className="font-semibold text-orange-700 hover:underline">
              See the full {cat?.label} menu →
            </Link>
          </p>
        </section>
      )}
    </>
  );
}
