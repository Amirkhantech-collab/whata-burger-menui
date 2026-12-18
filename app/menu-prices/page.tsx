import Link from "next/link";
import { pageMetadata, jsonLd, breadcrumbLd } from "../../lib/seo";
import { buildPriceRows } from "../../lib/menu/price-table";
import PriceTable from "../../components/PriceTable";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata = pageMetadata({
  path: "/menu-prices",
  title: "Whataburger Menu Prices by Item & Size",
  description: "Compare Whataburger burger, breakfast, chicken and drink prices checked at one Corpus Christi restaurant. See how Whatameal pricing works.",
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
      <h1 className="text-3xl font-extrabold tracking-tight text-charcoal md:text-4xl">Whataburger Menu Prices</h1>
      <p className="mt-2 max-w-3xl leading-relaxed text-stone-600">
        Compare verified Whataburger menu prices by item and size. These prices come from one restaurant and may differ at your location.
      </p>

      <aside className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-lg border border-orange-100 bg-white px-3 py-2.5 text-xs text-stone-600 sm:text-sm" aria-label="Reference store disclosure">
        <span><strong className="text-charcoal">Reference:</strong> Whataburger #111, Corpus Christi, TX</span>
        <span>Checked November 22, 2026 · Prices may change by location</span>
        <Link href="/locations" className="font-semibold text-orange-800 hover:underline">About location differences</Link>
      </aside>

      {featuredPrices.length > 0 && (
        <section className="mt-6" aria-labelledby="price-examples">
          <h2 id="price-examples" className="text-xl font-bold text-charcoal">Burger and breakfast prices at a glance</h2>
          <p className="mt-1 text-sm text-stone-600">Each price covers the standard item on its own.</p>
          <dl className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPrices.map((row) => (
              <div key={row.key} className="flex items-baseline justify-between gap-3 rounded-lg border border-orange-100 bg-white px-3 py-2.5 text-sm">
                <dt><Link href={row.href} className="font-semibold text-orange-800 hover:underline">{row.productName}</Link></dt>
                <dd className="shrink-0 font-semibold tabular-nums text-charcoal">${row.priceUsd.toFixed(2)}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section className="mt-6" aria-labelledby="price-table-heading">
        <h2 id="price-table-heading" className="mb-3 text-xl font-bold text-charcoal">Search menu prices by item or size</h2>
        <PriceTable rows={rows} />
      </section>

      <section className="mt-7 grid gap-3 sm:grid-cols-2" aria-label="Pricing guidance">
        <div className="rounded-lg border border-orange-100 bg-white p-4">
          <h2 className="font-bold text-charcoal">Why prices differ</h2>
          <p className="mt-1 text-sm leading-relaxed text-stone-600">Restaurant, size, customizations, tax, delivery fees, and current offers can change the total. Each listed price is for the exact configuration shown.</p>
        </div>
        <div className="rounded-lg border border-orange-100 bg-white p-4">
          <h2 className="font-bold text-charcoal">What a Whatameal includes</h2>
          <p className="mt-1 text-sm leading-relaxed text-stone-600">A Whatameal bundles an entrée with a side and a drink. To see what the upgrade costs, select the same entrée at the same restaurant and compare the item-only and meal totals with your chosen side and drink.</p>
          <Link href="/deals" className="mt-2 inline-block text-sm font-semibold text-orange-800 hover:underline">Check Whatadeals and app offers</Link>
        </div>
      </section>
      <p className="mt-4 text-sm text-stone-600">
        Core prices are reviewed within 90 days and limited-time prices within 30 days. See{" "}
        <Link href="/sources-and-methodology" className="font-semibold text-orange-800 hover:underline">how this guide verifies menu data</Link>. You can also{" "}
        <Link href="/nutrition" className="font-semibold text-orange-800 hover:underline">compare calories and protein</Link>.
      </p>
    </>
  );
}
