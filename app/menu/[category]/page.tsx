import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { pageMetadata, jsonLd, breadcrumbLd } from "../../../lib/seo";
import { CATEGORIES, categoryBySlug } from "../../../lib/site";
import { CATEGORY_IMAGES } from "../../../lib/menu/images";
import { itemsByCategory } from "../../../lib/menu-data";
import { buildDrinksView } from "../../../lib/menu/drinks-view";
import CategoryFilter from "../../../components/CategoryFilter";
import DrinksExperience from "../../../components/DrinksExperience";
import Breadcrumbs from "../../../components/Breadcrumbs";

export async function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const cat = categoryBySlug(category);
  if (!cat) return {};
  return pageMetadata({
    path: `/menu/${cat.slug}`,
    title: `Whataburger ${cat.label} Menu — Items, Ordering Tips & Honest Pricing Notes`,
    description: `Browse the Whataburger ${cat.label.toLowerCase()} menu in an independent guide. ${cat.blurb} Prices vary by location; nutrition shown only when verified.`,
  });
}

const INTROS: Record<string, string> = {
  burgers: "Burgers are the core of the menu. Start with the classic single-patty build, then decide whether you want more patties, cheese, bacon, jalapeños, or a Texas-toast build like the Patty Melt. Customizations change nutrition and price, so confirm the final build when ordering.",
  breakfast: "Breakfast is reported as served daily from 11 PM to 11 AM, but hours vary by location — verify before you go. The breakfast menu covers biscuits, taquitos, platters, pancakes, and breakfast sandwiches. It is a separate window from the all-day menu.",
  chicken: "Chicken covers crispy and grilled sandwiches, strips, bites, wings, and a wrap. If you want something lighter, the grilled sandwich is the usual starting point; if you want crunch, start with the crispy sandwiches or strips and pick a sauce.",
  sides: "Sides round out a meal: fries and onion rings in several sizes, applesauce, a family-size fry box, and the two salads — each shown with the sizes and configurations verified at our reference store. Sizes change the total, so check the size before comparing.",
  "drinks-shakes": "Drinks are organised the way the official menu organises them: three families — Soft Drink (16 flavours), Tea (5 flavours) and Shakes (8 variants) — plus the standalone drinks, each with its verified sizes, prices and nutrition. Flavours and sizes are shown inside their families, never as separate pages.",
  desserts: "This category is part of the guide's architecture, but no dessert items are listed yet. Rather than copying items or figures from third-party sites, items will appear here only after verification from an official Whataburger source. In the meantime, the sweet items this guide does cover — shakes and malts — are under Drinks & Shakes.",
  kids: "This category is part of the guide's architecture, but no dedicated kids items are listed yet. Rather than copying items or figures from third-party sites, items will appear here only after verification from an official Whataburger source. In the meantime, the smaller Jr. burger builds are covered under Burgers.",
};

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const cat = categoryBySlug(category);
  if (!cat) notFound();
  const items = itemsByCategory(cat.slug);
  const siblings = CATEGORIES.filter((c) => c.slug !== cat.slug);
  return (
    <>
      {jsonLd(breadcrumbLd(`/menu/${cat.slug}`, [{ name: "Home", path: "/" }, { name: `${cat.label} Menu`, path: `/menu/${cat.slug}` }]))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: `${cat.label} Menu` }]} />
      {CATEGORY_IMAGES[cat.slug] && (
        <div className="relative mt-4 aspect-[16/6] w-full overflow-hidden rounded-3xl shadow-sm md:aspect-[16/5]">
          <Image
            src={CATEGORY_IMAGES[cat.slug].src}
            alt={CATEGORY_IMAGES[cat.slug].alt}
            fill
            priority
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/45 via-transparent to-transparent" aria-hidden="true" />
        </div>
      )}
      <h1 className="mt-6 text-3xl font-extrabold md:text-4xl">Whataburger {cat.label} Menu</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">{INTROS[cat.slug]}</p>
      <p className="mt-2 text-sm text-stone-500">Independent guide — not official. Prices vary by location. Nutrition values appear only when verified from an official source.</p>
      {items.length > 0 && (
        <aside className="mt-6 rounded-2xl bg-amber-50 p-5 text-sm leading-relaxed text-stone-700" aria-label="Reference store disclosure">
          <strong className="text-charcoal">Reference store:</strong> prices and nutrition on this page were verified at
          Whataburger #111, 1521 Airline Rd, Corpus Christi, TX, on November 22, 2026, unless a card says otherwise.
          Other locations may differ. <Link href="/locations" className="font-semibold text-orange-700 hover:underline">Why prices vary by store →</Link>
        </aside>
      )}
      {cat.slug === "drinks-shakes" ? (
        <DrinksExperience view={buildDrinksView()} />
      ) : items.length === 0 ? (
        <section className="mt-8 rounded-2xl border border-dashed border-orange-200 bg-orange-50 p-8" aria-label="No verified items yet">
          <h2 className="font-bold">No verified items listed yet</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone-600">This category is ready in the guide&apos;s structure, but it has no items yet — on purpose. Items, prices and nutrition are added only when verified from an official source with a check date, never copied from third-party sites or invented. Check back after the next verification pass, or browse a related category below.</p>
        </section>
      ) : (
        <section className="mt-8" aria-labelledby="items-h">
          <h2 id="items-h" className="text-2xl font-bold text-charcoal">Menu items</h2>
          <div className="mt-4"><CategoryFilter items={items} /></div>
        </section>
      )}
      <section className="mt-12 rounded-2xl border border-orange-100 bg-white p-6">
        <h2 className="text-xl font-bold">Related pages</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {siblings.map((s) => (<li key={s.slug}><Link href={`/menu/${s.slug}`} className="inline-block rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-800 hover:bg-orange-200">Whataburger {s.label} →</Link></li>))}
          <li><Link href="/menu-prices" className="inline-block rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-800 hover:bg-orange-200">Menu prices — how pricing works →</Link></li>
          <li><Link href="/nutrition" className="inline-block rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-800 hover:bg-orange-200">Compare nutrition →</Link></li>
          <li><Link href="/locations" className="inline-block rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-800 hover:bg-orange-200">Locations — why prices &amp; hours vary →</Link></li>
        </ul>
      </section>
    </>
  );
}
