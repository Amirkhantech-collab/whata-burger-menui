import Link from "next/link";
import { pageMetadata, jsonLd, breadcrumbLd } from "../../lib/seo";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata = pageMetadata({
  path: "/locations",
  title: "Whataburger Locations — Why Prices & Hours Vary by Store",
  description: "Whataburger prices and hours are set per location. How this guide uses one reference store (Whataburger #111, Corpus Christi, TX), and how to find your own store's details officially.",
});

export default function LocationsPage() {
  return (
    <>
      {jsonLd(breadcrumbLd("/locations", [{ name: "Home", path: "/" }, { name: "Locations", path: "/locations" }]))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Locations" }]} />
      <h1 className="text-3xl font-extrabold tracking-tight text-charcoal md:text-4xl">Whataburger Locations — Why Prices &amp; Hours Vary by Store</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">
        There is no single nationwide Whataburger price list or hours table. Each restaurant sets its own
        prices, and hours can differ by location <em>and</em> by service — drive-thru, dine-in, curbside and
        delivery are listed separately on official location pages. This page explains how this guide handles
        that, and how to get the exact details for your own store.
      </p>

      <section className="mt-10 rounded-3xl border border-orange-100 bg-white p-6 shadow-sm md:p-8" aria-labelledby="ref-store">
        <h2 id="ref-store" className="text-2xl font-bold text-charcoal">Our reference store</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">
          So that every price and nutrition value on this site has a stated source, this guide verifies its
          information at one named restaurant:
        </p>
        <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
          <div className="rounded-2xl bg-cream p-4">
            <dt className="font-semibold text-charcoal">Store</dt>
            <dd className="mt-1 text-stone-600">Whataburger #111</dd>
          </div>
          <div className="rounded-2xl bg-cream p-4">
            <dt className="font-semibold text-charcoal">Address</dt>
            <dd className="mt-1 text-stone-600">1521 Airline Rd, Corpus Christi, TX 78412</dd>
          </div>
          <div className="rounded-2xl bg-cream p-4">
            <dt className="font-semibold text-charcoal">Last full verification</dt>
            <dd className="mt-1 text-stone-600">November 22, 2026 — from the official online menu for this store</dd>
          </div>
        </dl>
        <p className="mt-4 max-w-3xl leading-relaxed text-stone-600">
          A price labelled “verified at Store #111” is that store&apos;s price on that date. Your store may
          charge more or less — treat our figures as a dated, sourced reference point, never as a promise
          about another location. See <Link href="/menu-prices" className="font-semibold text-orange-700 hover:underline">how pricing works</Link> for
          what else changes a total (size, add-ons, delivery, tax).
        </p>
      </section>

      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-orange-100 bg-white p-6">
          <h2 className="text-xl font-bold text-charcoal">Hours vary — by store and by service</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            Many Whataburger restaurants trade long hours, but the exact opening times for drive-thru,
            dine-in, curbside and delivery can all differ at the same address. Breakfast is reported as
            served daily from 11 PM to 11 AM, but that window can also vary — always confirm with your
            restaurant before a late-night or early-morning trip.
          </p>
          <Link href="/menu/breakfast" className="mt-3 inline-block font-semibold text-orange-700 hover:underline">See the breakfast menu guide →</Link>
        </div>
        <div className="rounded-2xl border border-orange-100 bg-white p-6">
          <h2 className="text-xl font-bold text-charcoal">Find your own store</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            For your location&apos;s exact menu, prices and hours, use the official Whataburger location
            finder — it lists every restaurant with its own details. This guide does not publish per-city
            price lists, because they would go stale and mislead.
          </p>
          <p className="mt-3">
            <a href="https://locations.whataburger.com/" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 hover:underline">
              Open the official Whataburger location finder →
            </a>
          </p>
        </div>
      </section>

      <section className="mt-10 rounded-2xl bg-amber-50 p-6 text-sm leading-relaxed text-stone-700">
        <h2 className="font-bold text-charcoal">What this page can and cannot tell you</h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5">
          <li>It can explain why the price you saw elsewhere differs from the price at your store.</li>
          <li>It can give you one fully-sourced reference point (Store #111, dated) to compare against.</li>
          <li>It cannot tell you your own store&apos;s current price or closing time — only the official location pages and the restaurant itself can.</li>
        </ul>
        <p className="mt-3">
          How every figure here is checked: <Link href="/sources-and-methodology" className="font-semibold text-orange-700 hover:underline">Sources &amp; Methodology</Link>.
        </p>
      </section>
    </>
  );
}
