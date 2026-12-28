import Link from "next/link";
import Breadcrumbs from "../../components/Breadcrumbs";
import { Icon } from "../../components/Icons";
import PageIntro from "../../components/PageIntro";
import { GUIDE_IMAGES } from "../../lib/menu/images";
import { buildPriceRows } from "../../lib/menu/price-table";
import { breadcrumbLd, jsonLd, pageMetadata } from "../../lib/seo";

const crumbs = [{ name: "Home", path: "/" }, { name: "Group ordering", path: "/group-ordering" }];
const image = GUIDE_IMAGES.group;

export const metadata = pageMetadata({
  path: "/group-ordering",
  title: "Whataburger Group Ordering & 10 Burger Box Guide",
  description: "See what Whataburger has offered in its 10 Burger Box and compare a local box quote with the dated cost of ten individual burgers. Plan sides and pickup.",
  image,
});

export default function GroupOrderingPage() {
  const singles = buildPriceRows().filter(row => ["whataburger:default", "double-meat:default"].includes(row.key));

  return (
    <>
      {jsonLd(breadcrumbLd("/group-ordering", crumbs))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Group ordering" }]} />
      <PageIntro title="Whataburger Group Ordering" image={image}
        description="Whataburger has offered boxes of ten original or Double Meat burgers with toppings on the side. Check your restaurant’s group menu for availability and a box price before ordering."
        actions={<><a href="#box-price"><Icon name="tag" size={17} /> Compare a box quote</a><Link href="/locations"><Icon name="pin" size={17} /> Find a restaurant</Link></>} />

      <section id="box-price" className="mt-5" aria-labelledby="box-price-heading">
        <h2 id="box-price-heading" className="text-xl font-bold">How much does a 10 Whataburger Box cost?</h2>
        <p className="mt-2 max-w-3xl text-stone-700">Select a restaurant in the official ordering menu for a current box quote. These figures show what ten standard burgers ordered individually cost at the reference restaurant before tax, extras, fees or discounts.</p>
        <dl className="mt-3 grid gap-3 sm:grid-cols-2">
          {singles.map(row => (
            <div key={row.key} className="surface-card p-4">
              <dt><Link href={row.href} className="font-semibold text-orange-800 hover:underline">10 × {row.productName}</Link></dt>
              <dd className="mt-1 text-2xl font-bold tabular-nums">${((Math.round(row.priceUsd * 100) * 10) / 100).toFixed(2)}</dd>
              <dd className="text-sm text-stone-600">${row.priceUsd.toFixed(2)} each · Store #111, Corpus Christi, TX · Checked <time dateTime={row.verifiedOn}>{row.verifiedOn}</time></dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-6 grid gap-3 md:grid-cols-2">
        <section className="surface-card surface-card--tint p-4 sm:p-5" aria-labelledby="whats-inside">
          <h2 id="whats-inside" className="text-xl font-bold">What comes in the Burger Box?</h2>
          <p className="mt-2 leading-relaxed">The documented boxes contain ten burgers and let guests add their own toppings. Ask which condiments are included and whether sides and drinks are sold separately at your restaurant.</p>
          <a href="https://es.stories.whataburger.com/a-tu-gusto-celebra-la-copa-con-whataburger/" className="mt-2 inline-block font-semibold text-orange-800 hover:underline">Read Whataburger’s group ordering guide (Spanish)</a>
        </section>
        <section className="surface-card p-4 sm:p-5" aria-labelledby="group-sides">
          <h2 id="group-sides" className="text-xl font-bold">What to order with a burger box</h2>
          <p className="mt-2 leading-relaxed">Choose sides and drinks after counting entrées. A <Link href="/menu/sides/family-fry-box" className="font-semibold text-orange-800 hover:underline">Family Fry Box</Link> is a shareable side. For variety, compare chicken, onion rings and individual drinks, then check pickup timing with your restaurant.</p>
          <Link href="/meal-calculator" className="mt-2 inline-block font-semibold text-orange-800 hover:underline">Add sides and drinks to an estimate</Link>
        </section>
      </div>
      <nav className="guide-links" aria-label="Related guides">
        <a href="https://whataburger.com/menu">Check the official ordering menu <Icon name="arrow" size={17} /></a>
        <Link href="/whatameals">Compare Whatameal options <Icon name="arrow" size={17} /></Link>
      </nav>
    </>
  );
}
