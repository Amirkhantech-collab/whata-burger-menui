import { notFound } from "next/navigation";
import Link from "next/link";
import { pageMetadata, jsonLd, breadcrumbLd } from "../../../lib/seo";
import { CATEGORIES, categoryBySlug } from "../../../lib/site";
import { CATEGORY_IMAGES } from "../../../lib/menu/images";
import { itemsByCategory } from "../../../lib/menu-data";
import { buildDrinksView } from "../../../lib/menu/drinks-view";
import CategoryFilter from "../../../components/CategoryFilter";
import DrinksExperience from "../../../components/DrinksExperience";
import Breadcrumbs from "../../../components/Breadcrumbs";
import PageIntro from "../../../components/PageIntro";
import { Icon } from "../../../components/Icons";

export const dynamicParams = false;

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
      image: CATEGORY_IMAGES[category],
      title: "Whataburger Breakfast Menu, Hours & Prices",
      description: "Check Whataburger breakfast hours and compare verified prices and calories for biscuits, taquitos, platters and more.",
    });
  }
  if (category === "kids") {
    return pageMetadata({
      path: "/menu/kids",
      image: CATEGORY_IMAGES[category],
      title: "Whataburger Kids Menu & Whatameal Options",
      description: "See the announced $3.89 to $6.49 Kids Whatameal range, four entrée choices and included sides and drinks. Confirm local prices before ordering.",
    });
  }
  return pageMetadata({
    path: `/menu/${cat.slug}`,
    image: CATEGORY_IMAGES[category],
    title: `Whataburger ${cat.label} Menu`,
    description: `Explore the Whataburger ${cat.label.toLowerCase()} menu. ${cat.blurb} See prices and nutrition where available.`,
  });
}

const INTROS: Record<string, string> = {
  burgers: "Compare single, double and triple burgers, or try a Texas toast favorite like the Patty Melt. Prices and calories reflect the standard order.",
  breakfast: "Whataburger typically serves breakfast from 11 PM to 11 AM local time. Check with your restaurant for exact hours.",
  chicken: "Compare grilled and crispy chicken sandwiches, strips, bites, wings and wraps. Check local availability for seasonal specials.",
  sides: "Compare fries, onion rings, applesauce and salads by size. Check which toppings and dressings are included on each item page.",
  "drinks-shakes": "Choose a drink, then compare prices and calories by size. Expand a flavor to check its ingredients, nutrition and allergens.",
  desserts: "Compare shakes and malts by size, check the cinnamon roll price or see which pies and baked treats to look for at your restaurant.",
  kids: "A Kids Whatameal bundles a child-size entrée, a side, a drink and a sweet treat. Select your restaurant in the official menu for the options and prices available near you.",
};

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const cat = categoryBySlug(category);
  if (!cat) notFound();
  const items = itemsByCategory(cat.slug)
    .filter(item => item.pageHref)
    .sort((a, b) => a.name.localeCompare(b.name, "en-US"));
  const roll = itemsByCategory("breakfast").find(item => item.id === "cinnamon-roll");
  const siblings = CATEGORIES.filter((c) => c.slug !== cat.slug);
  return (
    <>
      {jsonLd(breadcrumbLd(`/menu/${cat.slug}`, [{ name: "Home", path: "/" }, { name: "Menu", path: "/menu" }, { name: `${cat.label} Menu`, path: `/menu/${cat.slug}` }]))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Menu", href: "/menu" }, { name: `${cat.label} Menu` }]} />
      <PageIntro title={`Whataburger ${cat.label} Menu`} description={INTROS[cat.slug]} image={CATEGORY_IMAGES[cat.slug]}
        actions={cat.slug === "breakfast" && <>
          <a href="#items-h"><Icon name="tag" size={17} /> Breakfast items and prices</a>
          <a href="https://locations.whataburger.com/tx/san-antonio/18330-blanco-rd/delivery.html"><Icon name="clock" size={17} /> Published breakfast hours</a>
        </>} />
      {items.length > 0 && (
        <aside className="reference-line" aria-label="Reference store disclosure">
          <Icon name="pin" size={16} />
          <span><strong>Whataburger #111</strong>, 1521 Airline Rd, Corpus Christi, TX · Checked November 22, 2026. Prices vary by location.</span>
        </aside>
      )}
      {cat.slug === "drinks-shakes" ? (
        <DrinksExperience view={buildDrinksView()} />
      ) : cat.slug === "kids" && items.length === 0 ? (
        <section className="mt-6 surface-card p-5" aria-labelledby="kids-options">
          <h2 id="kids-options" className="text-xl font-bold text-charcoal">What comes in a Kids Whatameal?</h2>
          <p className="mt-2 text-sm text-stone-600">Whataburger announced prices of <strong>$3.89 to $6.49 per meal</strong> for its May 5, 2026 refresh. The price depends on the entrée. Check your restaurant for current pricing.</p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-stone-700">
            <li>Justaburger</li>
            <li>Grilled cheese</li>
            <li>2-piece Whatachick’n Strips</li>
            <li>4-piece Whatachick’n Bites</li>
          </ul>
          <p className="mt-3 text-sm text-stone-600">The sides listed were small fries or applesauce, with a kids’ drink and a sweet treat included. The refresh also introduced a surprise gift or toy.</p>
          <details className="mt-3 rounded-lg bg-orange-50 px-3 py-2 text-sm">
            <summary className="font-semibold">What was in the first Kids Whatameal gift release?</summary>
            <p className="mt-2 text-stone-700">The May 2026 launch introduced a box with games and mazes. The first surprise was a sticker pack with five designs in the collection. Ask your restaurant which gift it has today.</p>
          </details>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-orange-800">
            <Link href="/kids-whatameal-2026" className="hover:underline">See the 2026 Kids Whatameal box and gifts</Link>
            <a href="https://whataburger.com/menu" className="hover:underline">Check local kids’ meal prices</a>
          </p>
        </section>
      ) : items.length === 0 ? (
        <section className="mt-6" aria-label="Sweet options">
          <h2 className="text-2xl font-bold">Pies, cookies &amp; brownies</h2>
          <p className="mt-2 max-w-3xl text-stone-600">Whataburger has featured Hot Apple Pie, Chocolate Chip Cookies and a Chocolate Chunk Brownie. The brownie was introduced as a limited-time dessert. Check your restaurant’s Desserts &amp; Snacks section for today’s selection and prices.</p>
          <p className="mt-3 flex flex-wrap gap-4 text-sm font-bold text-orange-800">
            <a href="https://whataburger.com/menu">Check local desserts ↗</a>
            <a href="https://stories.whataburger.com/earn-those-brownie-points/">Brownie announcement ↗</a>
            <a href="https://stories.whataburger.com/download/1207192/wat-22173-q3-2022-togomenu-sweetspicy-final.pdf">Past menu (2022 PDF) ↗</a>
          </p>
          <h2 className="mt-8 text-2xl font-bold">More sweet options</h2>
          <p className="mt-2 text-sm text-stone-600">Store #111, Corpus Christi, TX · November 22, 2026. Prices and availability vary.</p>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            {roll?.pageHref && roll.priceUsd !== null && <Link prefetch={false} href={roll.pageHref} className="surface-card card-link guide-card">
              <span><strong>Cinnamon roll</strong><small>${roll.priceUsd.toFixed(2)} · {roll.calories} Cal for a single iced roll</small></span>
              <span className="card-arrow"><Icon name="arrow" size={16} /></span>
            </Link>}
            <Link prefetch={false} href="/menu/drinks-shakes#shakes" className="surface-card card-link guide-card">
              <span><strong>Shakes &amp; malts</strong><small>Compare vanilla, strawberry and chocolate by flavor and size.</small></span>
              <span className="card-arrow"><Icon name="arrow" size={16} /></span>
            </Link>
          </div>
        </section>
      ) : (
        <section className="mt-6" aria-labelledby="items-h">
          <h2 id="items-h" className="text-xl font-bold text-charcoal">Menu items</h2>
          <div className="mt-3"><CategoryFilter items={items} /></div>
        </section>
      )}
      {cat.slug === "breakfast" && (
        <section className="mt-6 surface-card surface-card--tint p-4" aria-labelledby="breakfast-orders">
          <h2 id="breakfast-orders" className="text-xl font-bold">Breakfast items and combos</h2>
          <p className="mt-2 max-w-3xl text-stone-700">The prices above are for the listed breakfast items. If your restaurant offers a breakfast Whatameal, check the included side and drink in the ordering menu. A biscuit sandwich, taquito, and platter are different orders, so compare the exact item and add-ons before checkout.</p>
          <Link href="/whatameals" className="mt-2 inline-block font-semibold text-orange-800 hover:underline">How to compare Whatameal and individual prices</Link>
        </section>
      )}
      {cat.slug === "drinks-shakes" && (
        <section className="mt-6 surface-card surface-card--tint p-4" aria-labelledby="drinks-comparison">
          <h2 id="drinks-comparison" className="text-xl font-bold">Sweet tea, unsweet tea, shakes and malts</h2>
          <p className="mt-2 max-w-3xl text-stone-700">For tea, compare sweet and unsweet options in the same cup size. A malt adds malted milk flavor to a shake, so check the separate row for its calories. Seasonal flavors may have a different size or price from the regular lineup.</p>
          <a href="#shakes" className="mt-2 inline-block font-semibold text-orange-800 hover:underline">Compare shake and malt sizes</a>
          <Link href="/shakes-and-malts" className="mt-2 block font-semibold text-orange-800 hover:underline">See the shake vs. malt price guide</Link>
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
