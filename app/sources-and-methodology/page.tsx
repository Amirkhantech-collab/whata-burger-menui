import { pageMetadata, jsonLd, breadcrumbLd } from "../../lib/seo";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata = pageMetadata({ path: "/sources-and-methodology", title: "Sources & Methodology — Where This Whataburger Menu Data Comes From", description: "Where this guide's Whataburger menu data comes from, when it was checked, and how conflicts are handled." });

export default function Page() {
  return (
    <>
      {jsonLd(breadcrumbLd("/sources-and-methodology", [{ name: "Home", path: "/" }, { name: "Sources & Methodology", path: "/sources-and-methodology" }]))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Sources & Methodology" }]} />
      <h1 className="text-3xl font-extrabold tracking-tight text-charcoal md:text-4xl">Sources &amp; Methodology</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">
        This guide&apos;s menu data was verified on <strong>November 22, 2026</strong>, directly from the official
        Whataburger online menu for one reference store. This page explains exactly how — and what is still
        not verified.
      </p>

      <h2 className="mt-8 text-2xl font-bold text-charcoal">The reference store</h2>
      <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">
        Every verified price and nutrition value comes from <strong>Whataburger #111, 1521 Airline Rd,
        Corpus Christi, TX 78412</strong>, read in the official online menu with that restaurant selected.
        Prices are that store&apos;s prices on that date — other locations may differ, and this guide never
        presents one store&apos;s price as a nationwide price.
      </p>

      <h2 className="mt-8 text-2xl font-bold text-charcoal">How verification works</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-stone-600">
        <li>Each item is opened on its official item page, and its official “Show Nutrition” information is read in full: price, calories, the complete nutrition panel, allergens, and ingredients where the official source provides them.</li>
        <li>Verification is <strong>field by field</strong>. An item can have a verified price and calories but unverified ingredients — and it is labelled that way. There is no single “verified” stamp for a whole item.</li>
        <li>Sizes, flavours and other variants are recorded separately. A value verified for one size is never assumed for another.</li>
        <li>Values are recorded exactly as displayed, including their units. Where the official source itself is inconsistent (for example, a cholesterol unit label that conflicts with the official 2021 nutrition PDF), both observations are kept and the conflict is disclosed rather than silently “corrected”.</li>
      </ul>

      <h2 className="mt-8 text-2xl font-bold text-charcoal">Source hierarchy</h2>
      <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed text-stone-600">
        <li>The current official item page and its nutrition information, with the restaurant selected — the primary source for everything verified here.</li>
        <li>Official Whataburger location pages — store identity, addresses, and per-service hours.</li>
        <li>Official Whataburger announcements — limited-time items and offers.</li>
        <li>Official nutrition PDFs — historical or supplementary evidence only, weighted by their date (the current official PDF is dated March 29, 2021).</li>
        <li>Other websites — never used as evidence for figures on this site.</li>
      </ol>

      <h2 className="mt-8 text-2xl font-bold text-charcoal">How conflicts are handled</h2>
      <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">
        When sources conflict, both observations are preserved with their sources and dates; neither is
        silently chosen or corrected, suspicious values are flagged, and unresolved values stay out of
        public claims or are published only with the conflict stated.
      </p>

      <h2 className="mt-8 text-2xl font-bold text-charcoal">Freshness</h2>
      <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">
        Verified values carry review deadlines: limited-time items are re-checked within 30 days, core
        prices within 90 days, and nutrition and allergen information within 180 days or sooner if a recipe
        change is announced. Past a deadline without a re-check, a value is treated as stale rather than
        current.
      </p>

      <h2 className="mt-8 text-2xl font-bold text-charcoal">What is still awaiting verification</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-stone-600">
        <li>Full nutrition panels for the core shake and malt flavours, and for family-size drinks — only their prices and headline calories have been read so far, and this site does not publish panels it has not read.</li>
        <li>Desserts and kids-menu items — not yet verified, so those categories show an honest empty state.</li>
        <li>A small number of individual items (for example the Green Chile Double) and some size variants of drinks.</li>
        <li>Anything whose verification date passes its review deadline without a re-check.</li>
      </ul>
      <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">
        Nothing on this site is copied from competitor menu sites, and no figure is published without a
        directly-read official source behind it.
      </p>
    </>
  );
}
