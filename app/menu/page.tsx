import { MENU_ITEMS } from "../../lib/menu-data";
import Link from "next/link";
import { pageMetadata, jsonLd, breadcrumbLd } from "../../lib/seo";
import CategoryGrid from "../../components/CategoryGrid";
import Breadcrumbs from "../../components/Breadcrumbs";
import PageIntro from "../../components/PageIntro";
import { Icon } from "../../components/Icons";
import { PRODUCT_IMAGES } from "../../lib/menu/images";
import { OFFICIAL_MENU_URL } from "../../lib/menu/evidence";

export const metadata = pageMetadata({
  path: "/menu",
  image: PRODUCT_IMAGES.whataburger,
  title: "Whataburger Menu Categories & Combo Numbers",
  description: "Look up numbered Whataburger burgers and browse breakfast, chicken strips, sides, Kids Whatameals and shake flavors by category.",
});

const selections = [
  { title: "All-time favorites", ids: ["patty-melt", "honey-bbq-strip", "sweet-spicy"] },
  { title: "Jr. sandwiches", ids: ["jr", "double-jr", "honey-bbq-jr", "buffalo-ranch-jr"] },
  { title: "Salads & sides", ids: ["side-salad", "cobb-salad", "applesauce", "family-fry-box"] },
];

const numberedBurgers = [
  [1, "whataburger"],
  [2, "double-meat"],
  [3, "triple-meat"],
  [4, "jalapeno-cheese"],
  [5, "bacon-cheese"],
  [6, "avocado-bacon"],
  [7, "jr"],
  [8, "double-jr"],
] as const;

export default function MenuHub() {
  return (
    <>
      {jsonLd(breadcrumbLd("/menu", [{ name: "Home", path: "/" }, { name: "Menu", path: "/menu" }]))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Menu" }]} />
      <PageIntro title="Whataburger Menu" image={PRODUCT_IMAGES.whataburger}
        description="Find numbered burgers, Whatachick’n strips, breakfast biscuits, Kids Whatameals, sides and shake flavors. Open a menu category to check available prices and nutrition by item or size."
        actions={<>
          <a href="#menu-categories"><Icon name="menu" size={17} /> Browse categories</a>
          <a href="#menu-numbers"><Icon name="burger" size={17} /> Look up burger numbers</a>
        </>} />
      <div id="menu-categories"><CategoryGrid all /></div>
      <section id="menu-numbers" className="mt-7" aria-labelledby="menu-numbers-heading">
        <h2 id="menu-numbers-heading" className="text-xl font-bold">Whataburger menu numbers</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone-700">
          The original Whataburger is #1, Double Meat is #2 and Triple Meat is #3. The numbers below match the burger names checked at{" "}
          <a className="font-semibold text-orange-800 hover:underline" href={OFFICIAL_MENU_URL}>Store #111 in Corpus Christi, TX</a>.
          {" "}Open a burger for its price and calories on its own, or see what comes in a{" "}
          <Link className="font-semibold text-orange-800 hover:underline" href="/whatameals">Whatameal combo</Link>.
        </p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {numberedBurgers.map(([number, id]) => {
            const item = MENU_ITEMS.find(item => item.id === id);
            return item?.pageHref && (
              <li key={id}>
                <Link prefetch={false} href={item.pageHref} className="surface-card card-link flex h-full items-center gap-2.5 p-3 text-sm font-bold">
                  <span className="card-icon tabular-nums">#{number}</span>
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
      <section className="mt-7" id="favorites" aria-label="More menu choices">
        <div className="section-top"><h2>Favorites &amp; Jr. meals</h2></div>
        <p className="mb-4 text-sm text-stone-600">Individual items at Store #111, Corpus Christi, TX · November 22, 2026. Check local meal upgrades and promotions separately.</p>
        <div className="selection-grid">
          {selections.map(group => (
            <div key={group.title} className="surface-card">
              <h3>{group.title}</h3>
              {group.ids.map(id => {
                const item = MENU_ITEMS.find(i => i.id === id);
                return item?.pageHref && item.priceUsd !== null && (
                  <Link key={id} prefetch={false} href={item.pageHref}>{item.name}<b>${item.priceUsd.toFixed(2)}</b></Link>
                );
              })}
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-stone-600">Looking for a smaller combo? Check the{" "}
          <Link className="font-bold text-orange-800 hover:underline" href="/deals#value-menu">More for $4 choices and meal upgrade</Link>.
        </p>
      </section>
      <section id="groups" className="mt-6" aria-labelledby="ordering-guides">
        <h2 id="ordering-guides" className="text-xl font-bold">Ordering guides</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {([
            ["/group-ordering", "Burger boxes & group orders", "calculator", "Compare a ten-burger box quote with individual prices."],
            ["/whatameals", "Whatameal combo sizes", "tag", "Compare what comes with regular, Jr. and Kids meals."],
            ["/sauces", "Sauces & custom orders", "menu", "Find the standard sauces and check available swaps."],
            ["/lunch-dinner", "Lunch & dinner", "clock", "Compare entrées and find your restaurant’s ordering hours."],
          ] as const).map(([href, title, name, description]) => (
            <Link key={href} href={href} className="surface-card card-link guide-card">
              <span className="card-icon"><Icon name={name} size={18} /></span>
              <span><strong>{title}</strong><small>{description}</small></span>
            </Link>
          ))}
        </div>
      </section>
      <nav className="guide-links" aria-label="Menu tools">
        <Link prefetch={false} href="/menu-prices">Compare menu prices →</Link>
        <Link prefetch={false} href="/nutrition">Compare nutrition →</Link>
        <Link prefetch={false} href="/allergens">Allergen guide →</Link>
      </nav>
    </>
  );
}
