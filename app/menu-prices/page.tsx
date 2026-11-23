import Link from "next/link";
import { pageMetadata, jsonLd, breadcrumbLd } from "../../lib/seo";
import { buildPriceRows } from "../../lib/menu/price-table";
import PriceTable from "../../components/PriceTable";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata = pageMetadata({
  path: "/menu-prices",
  title: "Whataburger Menu Prices — Verified at Store #111, Corpus Christi TX (Nov 2026)",
  description: "Search verified Whataburger menu prices from one reference store — Whataburger #111 in Corpus Christi, TX, checked November 22, 2026 — plus how pricing works and why prices vary by location.",
});

export default function Page() {
  const rows = buildPriceRows();
  return (
    <>
      {jsonLd(breadcrumbLd("/menu-prices", [{ name: "Home", path: "/" }, { name: "Whataburger Menu Prices", path: "/menu-prices" }]))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Whataburger Menu Prices" }]} />
      <h1 className="text-3xl font-extrabold tracking-tight text-charcoal md:text-4xl">Whataburger Menu Prices</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">
        A searchable table of real menu prices — every one read from the official Whataburger online menu
        for the reference store below, on the date shown. This is an informational price guide, not an
        ordering page: it exists so you can understand what items cost before you visit your own store.
      </p>

      <aside className="mt-6 rounded-2xl bg-amber-50 p-5 text-sm leading-relaxed text-stone-700" aria-label="Reference store disclosure">
        <strong className="text-charcoal">Reference store:</strong> all prices on this page are from{" "}
        <strong>Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412, USA</strong>, verified on{" "}
        <strong>November 22, 2026</strong>. Prices vary by location and can change at any time — your store
        may charge differently. This guide never publishes a nationwide price.{" "}
        <Link href="/locations" className="font-semibold text-orange-700 hover:underline">Why prices vary by store →</Link>
      </aside>

      <section className="mt-8" aria-label="Verified price table">
        <PriceTable rows={rows} />
      </section>

      <h2 className="mt-12 text-2xl font-bold text-charcoal">Why exact prices vary</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-stone-600">
        <li><strong>Location:</strong> different restaurants set different prices — the table above is one store&apos;s, honestly labelled.</li>
        <li><strong>Size:</strong> sandwich-only vs. a meal, and small vs. medium vs. large sides and drinks. Each verified size has its own row above; one size&apos;s price is never used for another.</li>
        <li><strong>Customizations:</strong> extra cheese, bacon, sauces, and add-ons change the total. Rows show default builds unless the row says otherwise.</li>
        <li><strong>Delivery and fees:</strong> delivery, service fees, and tax add to the in-store total.</li>
        <li><strong>Promotions:</strong> app offers and limited-time deals change from time to time.</li>
      </ul>

      <h2 className="mt-8 text-2xl font-bold text-charcoal">What a Whatameal generally includes</h2>
      <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">
        A Whatameal generally pairs a main item with fries and a drink. The exact combination and sizes
        depend on the restaurant and the offer shown when you order. Meal prices are not listed in the
        table above — only the item configurations this guide has verified individually.
      </p>

      <h2 className="mt-8 text-2xl font-bold text-charcoal">Freshness &amp; review deadlines</h2>
      <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">
        Verified prices are re-checked on a schedule: <strong>core menu prices within 90 days</strong> and{" "}
        <strong>limited-time prices within 30 days</strong> of their verification date. These are internal
        review deadlines, not guarantees — a price can change at the restaurant at any time, and a
        limited-time item can end without notice. If a re-check finds a different price, the row is
        updated with the new date rather than silently edited.
      </p>

      <h2 className="mt-8 text-2xl font-bold text-charcoal">How to verify your price before ordering</h2>
      <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed text-stone-600">
        <li>Open the official Whataburger app or site and select your restaurant.</li>
        <li>Build the exact item with your sizes and customizations.</li>
        <li>Check the total including tax and any delivery fees before confirming.</li>
        <li>If a third-party site shows a different price, trust the official total for your store.</li>
      </ol>

      <p className="mt-6 rounded-2xl bg-amber-50 p-4 text-sm leading-relaxed text-stone-700">
        Note: third-party menu sites publish conflicting prices for the same items, usually with no store
        or date attached. That is why every price above carries its store and verification date — and why
        an item whose price has not been verified is simply absent from the table, never estimated. How
        verification works: <Link href="/sources-and-methodology" className="font-semibold text-orange-700 hover:underline">Sources &amp; Methodology</Link>.
      </p>
    </>
  );
}
