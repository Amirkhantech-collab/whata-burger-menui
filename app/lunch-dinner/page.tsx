import Link from "next/link";
import Breadcrumbs from "../../components/Breadcrumbs";
import { Icon } from "../../components/Icons";
import PageIntro from "../../components/PageIntro";
import { PRODUCT_IMAGES } from "../../lib/menu/images";
import { MENU_ITEMS } from "../../lib/menu-data";
import { breadcrumbLd, jsonLd, pageMetadata } from "../../lib/seo";

const crumbs = [{ name: "Home", path: "/" }, { name: "Lunch & dinner", path: "/lunch-dinner" }];
const image = PRODUCT_IMAGES["grilled-chicken"];
const lunchPicks = ["whataburger", "patty-melt", "grilled-chicken", "cobb-salad"];

export const metadata = pageMetadata({
  path: "/lunch-dinner",
  title: "Whataburger Lunch & Dinner Menu, Prices and Hours",
  description: "Compare Whataburger lunch and dinner options, including burgers, grilled chicken and salads. Check local ordering hours and see when Whatacatch was last announced.",
  image,
});

export default function LunchDinnerPage() {
  const picks = lunchPicks.flatMap(id => MENU_ITEMS.filter(item =>
    item.id === id && item.priceUsd !== null && item.calories !== null && item.pageHref
  ));

  return (
    <>
      {jsonLd(breadcrumbLd("/lunch-dinner", crumbs))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Lunch & dinner" }]} />
      <PageIntro title="Whataburger Lunch & Dinner Menu" image={image}
        description="Browse burgers, chicken sandwiches and salads for lunch or dinner. Check your restaurant’s ordering menu for availability, especially before 11 a.m. or late at night."
        actions={<><a href="#lunch-picks"><Icon name="tag" size={17} /> Compare entrées</a><Link href="/locations"><Icon name="clock" size={17} /> Check local hours</Link></>} />

      <section id="lunch-picks" className="mt-5" aria-labelledby="lunch-picks-heading">
        <h2 id="lunch-picks-heading" className="text-xl font-bold">Four lunch and dinner entrées to compare</h2>
        <p className="mt-2 text-sm text-stone-700">Standard builds checked at Whataburger #111 in Corpus Christi, TX. Prices are for the individual entrée.</p>
        <dl className="mt-3 grid gap-3 sm:grid-cols-2">
          {picks.map(item => (
            <div key={item.id} className="surface-card p-4">
              <dt><Link href={item.pageHref!} className="font-bold text-orange-800 hover:underline">{item.name}</Link></dt>
              <dd className="mt-1 font-semibold tabular-nums">${item.priceUsd!.toFixed(2)} · {item.calories} Cal</dd>
              <dd className="text-sm text-stone-600">Checked <time dateTime={item.lastChecked}>{item.lastChecked}</time></dd>
            </div>
          ))}
        </dl>
      </section>
      <div className="mt-6 grid gap-3 md:grid-cols-2">
        <section className="surface-card p-4 sm:p-5">
          <h2 className="text-xl font-bold">When can I order lunch or dinner?</h2>
          <p className="mt-2 leading-relaxed">Select your restaurant and set the pickup or delivery time to see what you can order. A drive-thru can have different hours from the dining room. The published breakfast window is typically 11 p.m. to 11 a.m. local time, so check your store if your group wants both breakfast and burgers.</p>
          <Link href="/menu/breakfast" className="mt-2 inline-block font-semibold text-orange-800 hover:underline">Check the breakfast menu and hours</Link>
        </section>
        <section className="surface-card surface-card--tint p-4 sm:p-5">
          <h2 className="text-xl font-bold">Is the Whatacatch fish sandwich available?</h2>
          <p className="mt-2 leading-relaxed">Whataburger’s 2026 announcement listed the pollock sandwich and two-fillet platter for February 17–April 6. Check your local menu for a new run or announcement.</p>
          <a href="https://stories.whataburger.com/return-of-the-whatacatch-2026/" className="mt-2 inline-block font-semibold text-orange-800 hover:underline">Read the dated Whatacatch announcement</a>
        </section>
      </div>
      <nav className="guide-links" aria-label="Related guides">
        <Link href="/menu/burgers">Browse burgers <Icon name="arrow" size={17} /></Link>
        <Link href="/menu/chicken">Browse chicken <Icon name="arrow" size={17} /></Link>
        <Link href="/whatameals">Compare Whatameal combos <Icon name="arrow" size={17} /></Link>
      </nav>
    </>
  );
}
