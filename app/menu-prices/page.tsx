import Link from "next/link";
import { pageMetadata, jsonLd, breadcrumbLd } from "../../lib/seo";
import { buildPriceRows } from "../../lib/menu/price-table";
import PriceTable from "../../components/PriceTable";
import Breadcrumbs from "../../components/Breadcrumbs";
import PageIntro from "../../components/PageIntro";
import { Icon } from "../../components/Icons";
import { PRODUCT_IMAGES } from "../../lib/menu/images";

export const metadata = pageMetadata({
  path: "/menu-prices",
  image: PRODUCT_IMAGES["patty-melt"],
  title: "Whataburger Menu Prices by Size & Printable Price List",
  description: "Compare dated Whataburger prices for burgers, breakfast, sides and shakes. Filter the price list, save it as a PDF, or estimate a Whatameal subtotal.",
});

const featuredPriceKeys = new Set([
  "whataburger:default",
  "double-meat:default",
  "jr:default",
  "patty-melt:default",
  "honey-butter:honey-butter-default",
  "taquito-cheese:taquito-cheese-default",
]);

export default function Page() {
  const rows = buildPriceRows();
  const featuredPrices = rows.filter((row) => featuredPriceKeys.has(row.key));
  return (
    <>
      {jsonLd(breadcrumbLd("/menu-prices", [{ name: "Home", path: "/" }, { name: "Whataburger Menu Prices", path: "/menu-prices" }]))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Whataburger Menu Prices" }]} />
      <PageIntro title="Whataburger Menu Prices" image={PRODUCT_IMAGES["patty-melt"]}
        description="Compare Whataburger burger, breakfast and shake prices by size. Filter the menu by item, price or calories, then print the results or save the price list as a PDF."
        actions={<>
          <a href="#price-table-heading"><Icon name="search" size={17} /> Search prices</a>
          <Link href="/meal-calculator"><Icon name="calculator" size={17} /> Calculate a meal total</Link>
        </>} />

      <aside className="reference-line" aria-label="Reference store disclosure">
        <Icon name="pin" size={16} />
        <span><strong>Whataburger #111, Corpus Christi, TX</strong> · Checked November 22, 2026</span>
        <Link href="/locations" className="font-semibold text-orange-800 hover:underline">Find prices at a Whataburger near you</Link>
      </aside>

      {featuredPrices.length > 0 && (
        <section className="mt-5" aria-labelledby="price-examples">
          <h2 id="price-examples" className="flex items-center gap-2 text-xl font-bold text-charcoal"><Icon name="tag" /> Whataburger burger and breakfast prices</h2>
          <p className="mt-1 text-sm text-stone-600">Each price covers the standard item on its own. See the <Link href="/menu#menu-numbers" className="font-semibold text-orange-800 hover:underline">numbered burger menu</Link> if you order by number.</p>
          <dl className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPrices.map((row) => (
              <div key={row.key} className="flex items-baseline justify-between gap-3 surface-card px-3 py-2.5 text-sm">
                <dt><Link href={row.href} className="font-semibold text-orange-800 hover:underline">{row.productName}</Link></dt>
                <dd className="shrink-0 font-semibold tabular-nums text-charcoal">${row.priceUsd.toFixed(2)}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section className="price-section mt-6" aria-labelledby="price-table-heading">
        <h2 id="price-table-heading" className="mb-3 text-xl font-bold text-charcoal">Search menu prices by item or size</h2>
        <PriceTable rows={rows} />
      </section>

      <section className="mt-7 grid gap-3 sm:grid-cols-2" aria-label="Pricing guidance">
        <div className="surface-card p-4">
          <h2 className="font-bold text-charcoal">How to check local prices with tax</h2>
          <p className="mt-1 text-sm leading-relaxed text-stone-600">Select your restaurant, choose pickup or delivery, and add your items in the Whataburger app or online ordering menu. Check the subtotal, tax and fees at checkout. The prices above cover the listed items and sizes before taxes and fees.</p>
        </div>
        <div className="surface-card p-4">
          <h2 className="font-bold text-charcoal">How to compare Whatameal combo prices</h2>
          <p className="mt-1 text-sm leading-relaxed text-stone-600">A Whatameal pairs an entrée with a side and a drink. Use the <Link href="/meal-calculator" className="font-semibold text-orange-800 hover:underline">meal price calculator</Link> to estimate the cost of ordering all three separately, then compare the same sizes with your restaurant’s combo price.</p>
          <Link href="/whatameals" className="mt-2 inline-block text-sm font-semibold text-orange-800 hover:underline">Compare regular, Jr. and Kids Whatameals</Link>
        </div>
      </section>
      <p className="mt-4 text-sm text-stone-600">
        These are dated price checks. Confirm limited-time items and prices with your restaurant before ordering. See{" "}
        <Link href="/sources-and-methodology" className="font-semibold text-orange-800 hover:underline">how this guide verifies menu data</Link>. You can also{" "}
        <Link href="/nutrition" className="font-semibold text-orange-800 hover:underline">compare calories and protein</Link>.
      </p>
    </>
  );
}
