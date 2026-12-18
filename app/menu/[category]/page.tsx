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
  if (category === "breakfast") {
    return pageMetadata({
      path: "/menu/breakfast",
      title: "Whataburger Breakfast Menu, Hours & Prices",
      description: "Check Whataburger breakfast hours and compare verified prices and calories for biscuits, taquitos, platters and more.",
    });
  }
  if (category === "kids") {
    return pageMetadata({
      path: "/menu/kids",
      title: "Whataburger Kids Menu & Whatameal Options",
      description: "See the entrées, sides and drinks Whataburger announced for its Kids Whatameals, and check your local menu for prices.",
    });
  }
  return pageMetadata({
    path: `/menu/${cat.slug}`,
    title: `Whataburger ${cat.label} Menu`,
    description: `Browse the Whataburger ${cat.label.toLowerCase()} menu in an independent guide. ${cat.blurb} Prices vary by location; nutrition shown only when verified.`,
  });
}

const INTROS: Record<string, string> = {
  burgers: "Burgers are the core of the menu. Start with the classic single-patty build, then decide whether you want more patties, cheese, bacon, jalapeños, or a Texas-toast build like the Patty Melt. Customizations change nutrition and price, so confirm the final build when ordering.",
  breakfast: "Whataburger typically serves breakfast from 11 p.m. to 11 a.m. local time. It starts the night before and ends late the next morning. Confirm hours with your restaurant, then compare biscuits, taquitos, platters, pancakes and breakfast sandwiches below.",
  chicken: "Chicken covers crispy and grilled sandwiches, strips, bites, wings, and a wrap. If you want something lighter, the grilled sandwich is the usual starting point; if you want crunch, start with the crispy sandwiches or strips and pick a sauce.",
  sides: "Sides round out a meal: fries and onion rings in several sizes, applesauce, a family-size fry box, and the two salads — each shown with the sizes and configurations verified at our reference store. Sizes change the total, so check the size before comparing.",
  "drinks-shakes": "Drinks are organised the way the official menu organises them: three families — Soft Drink (16 flavours), Tea (5 flavours) and Shakes (8 variants) — plus the standalone drinks, each with its verified sizes, prices and nutrition. Flavours and sizes are shown inside their families, never as separate pages.",
  desserts: "This category is part of the guide's architecture, but no dessert items are listed yet. Rather than copying items or figures from third-party sites, items will appear here only after verification from an official Whataburger source. In the meantime, the sweet items this guide does cover — shakes and malts — are under Drinks & Shakes.",
  kids: "A Kids Whatameal bundles a child-size entrée, a side, a drink and a sweet treat. Select your restaurant in the official menu for the options and prices available near you.",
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
        <div className="relative mt-3 aspect-[16/6] w-full overflow-hidden rounded-2xl shadow-sm md:aspect-[16/5]">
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
      <h1 className="mt-4 text-3xl font-extrabold md:text-4xl">Whataburger {cat.label} Menu</h1>
      <p className="mt-2 max-w-3xl leading-relaxed text-stone-600">{INTROS[cat.slug]}</p>
      {cat.slug === "breakfast" && (
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-orange-800">
          <a href="#items-h" className="hover:underline">See breakfast items and prices</a>
          <a href="https://locations.whataburger.com/tx/san-antonio/18330-blanco-rd/delivery.html" className="hover:underline">See Whataburger’s published breakfast hours</a>
        </p>
      )}
      {items.length > 0 && (
        <aside className="mt-4 rounded-lg border border-orange-100 bg-white px-3 py-2.5 text-sm text-stone-700" aria-label="Reference store disclosure">
          <strong className="text-charcoal">Reference:</strong> Whataburger #111, 1521 Airline Rd, Corpus Christi, TX · Checked November 22, 2026.
          <span className="text-stone-500"> Prices vary by location.</span>
        </aside>
      )}
      {cat.slug === "drinks-shakes" ? (
        <DrinksExperience view={buildDrinksView()} />
      ) : cat.slug === "kids" && items.length === 0 ? (
        <section className="mt-6 rounded-xl border border-orange-100 bg-white p-5" aria-labelledby="kids-options">
          <h2 id="kids-options" className="text-xl font-bold text-charcoal">What comes in a Kids Whatameal?</h2>
          <p className="mt-2 text-sm text-stone-600">Whataburger listed these four entrée choices when it announced the 2026 Kids Whatameal refresh.</p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-stone-700">
            <li>Justaburger</li>
            <li>Grilled cheese</li>
            <li>2-piece Whatachick’n Strips</li>
            <li>4-piece Whatachick’n Bites</li>
          </ul>
          <p className="mt-3 text-sm text-stone-600">The sides listed were small fries or applesauce, with a kids’ drink and a sweet treat included.</p>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-orange-800">
            <a href="https://stories.whataburger.com/kids-whatameal-refresh/" className="hover:underline">Read the Kids Whatameal announcement</a>
            <a href="https://whataburger.com/menu" className="hover:underline">Check local kids’ meal prices</a>
          </p>
        </section>
      ) : items.length === 0 ? (
        <section className="mt-6 rounded-xl border border-dashed border-orange-200 bg-orange-50 p-4" aria-label="No verified items yet">
          <h2 className="font-bold">No verified items listed yet</h2>
          <p className="mt-1 max-w-3xl text-sm leading-relaxed text-stone-600">Items appear here after they have been checked against an official source. Browse a related menu category in the meantime.</p>
        </section>
      ) : (
        <section className="mt-6" aria-labelledby="items-h">
          <h2 id="items-h" className="text-xl font-bold text-charcoal">Menu items</h2>
          <div className="mt-3"><CategoryFilter items={items} /></div>
        </section>
      )}
      <section className="mt-8 border-t border-orange-100 pt-4">
        <h2 className="text-lg font-bold">Related guides</h2>
        <ul className="mt-2 flex flex-wrap gap-2">
          {siblings.map((s) => (<li key={s.slug}><Link href={`/menu/${s.slug}`} className="inline-block rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-orange-800 ring-1 ring-orange-100 hover:bg-orange-50">Whataburger {s.label}</Link></li>))}
          <li><Link href="/menu-prices" className="inline-block rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-orange-800 ring-1 ring-orange-100 hover:bg-orange-50">Menu prices</Link></li>
          <li><Link href="/nutrition" className="inline-block rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-orange-800 ring-1 ring-orange-100 hover:bg-orange-50">Nutrition</Link></li>
          <li><Link href="/locations" className="inline-block rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-orange-800 ring-1 ring-orange-100 hover:bg-orange-50">Locations and hours</Link></li>
        </ul>
      </section>
    </>
  );
}
