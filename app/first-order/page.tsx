import Link from "next/link";
import Breadcrumbs from "../../components/Breadcrumbs";
import { Icon } from "../../components/Icons";
import PageIntro from "../../components/PageIntro";
import { MENU_ITEMS } from "../../lib/menu-data";
import { PRODUCT_IMAGES } from "../../lib/menu/images";
import { breadcrumbLd, jsonLd, pageMetadata } from "../../lib/seo";

const image = PRODUCT_IMAGES.whataburger;
const crumbs = [{ name: "Home", path: "/" }, { name: "First order", path: "/first-order" }];
const picks = [
  ["whataburger", "Start with the original", "Choose the single-patty Whataburger for a mustard-and-pickles build on a bun. Open its item page to check the whole standard build before adding cheese or sides."],
  ["patty-melt", "Try Texas toast", "The Patty Melt pairs beef patties with grilled onions, cheese, and Creamy Pepper Sauce on Texas toast. Choose it if you prefer toast and a creamy sauce."],
  ["grilled-chicken", "Go with grilled chicken", "Choose the grilled chicken sandwich if you prefer a chicken entrée without a crispy breading. Check its calories and compare it with the spicy and crispy options in the chicken menu."],
  ["honey-butter", "Order during breakfast", "The Honey Butter Chicken Biscuit is a chicken strip on a biscuit with honey butter. Check your restaurant’s hours first. Whataburger typically serves breakfast from 11 p.m. to 11 a.m. local time."],
] as const;

export const metadata = pageMetadata({
  path: "/first-order",
  title: "What to Order at Whataburger for the First Time",
  description: "Compare the original Whataburger, Patty Melt, grilled chicken and Honey Butter Chicken Biscuit. See checked prices and calories before choosing a meal.",
  image,
});

export default function FirstOrderPage() {
  return (
    <>
      {jsonLd(breadcrumbLd("/first-order", crumbs))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "First order" }]} />
      <PageIntro title="What to Order at Whataburger" image={image}
        description="Start with the original Whataburger for the classic build, or try the Patty Melt for Texas toast and Creamy Pepper Sauce. Compare chicken and breakfast picks before adding a side or drink."
        actions={<a href="#first-order-picks"><Icon name="menu" size={17} /> Compare four first orders</a>} />

      <section id="first-order-picks" className="mt-5" aria-labelledby="first-order-heading">
        <h2 id="first-order-heading" className="text-xl font-bold">Four first orders by taste and time of day</h2>
        <p className="mt-2 text-sm text-stone-700">Prices below are for individual items checked at store #111 in Corpus Christi, TX.</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {picks.map(([id, title, description]) => {
            const item = MENU_ITEMS.find(candidate => candidate.id === id);
            if (!item?.pageHref || item.priceUsd === null || item.calories === null) return null;
            return (
              <article key={id} className="surface-card p-4 sm:p-5">
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-1 text-sm"><Link href={item.pageHref} className="font-bold text-orange-800 hover:underline">{item.name}</Link> · ${item.priceUsd.toFixed(2)} · {item.calories} Cal</p>
                <p className="mt-2 leading-relaxed">{description}</p>
                <p className="mt-2 text-xs text-stone-600">Checked <time dateTime={item.lastChecked}>{item.lastChecked}</time></p>
              </article>
            );
          })}
        </div>
      </section>
      <section className="mt-6 surface-card surface-card--tint p-4 sm:p-5" aria-labelledby="meal-upgrade">
        <h2 id="meal-upgrade" className="text-xl font-bold">Should you order a Whatameal?</h2>
        <p className="mt-2 max-w-3xl leading-relaxed">If you want fries and a drink, compare the restaurant’s Whatameal price with the same items ordered separately. If you only want one extra, price that side or drink on its own. Check the final order before paying, especially after adding toppings or upgrading a size.</p>
      </section>
      <nav className="guide-links" aria-label="Related guides">
        <Link href="/whatameals">Whatameal combo guide <Icon name="arrow" size={17} /></Link>
        <Link href="/menu/breakfast">Breakfast menu and hours <Icon name="arrow" size={17} /></Link>
        <Link href="/shakes-and-malts">Compare shakes and malts <Icon name="arrow" size={17} /></Link>
      </nav>
    </>
  );
}
