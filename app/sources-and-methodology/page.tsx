import { pageMetadata, jsonLd, breadcrumbLd } from "../../lib/seo";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata = pageMetadata({ path: "/sources-and-methodology", title: "Whataburger Menu Sources & Verification Method", description: "Where this guide's Whataburger menu data comes from, when it was checked, and how conflicts are handled." });

export default function Page() {
  return (
    <>
      {jsonLd(breadcrumbLd("/sources-and-methodology", [{ name: "Home", path: "/" }, { name: "Sources & Methodology", path: "/sources-and-methodology" }]))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Sources & Methodology" }]} />
      <h1 className="text-3xl font-extrabold tracking-tight text-charcoal md:text-4xl">Sources &amp; Methodology</h1>
      <p className="mt-2 max-w-3xl leading-relaxed text-stone-600">
        See where this Whataburger menu guide gets its information, how each field is checked, and what remains unverified.
      </p>

      <aside className="mt-4 surface-card px-3 py-2.5 text-sm text-stone-700" aria-label="Reference source">
        Reference source: <strong className="text-charcoal">Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412</strong>
        <span className="text-stone-500"> · Checked November 22, 2026</span>
      </aside>

      <section className="mt-6" aria-labelledby="verification-heading">
        <h2 id="verification-heading" className="text-xl font-bold text-charcoal">How we verify menu information</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          <article className="surface-card p-4">
            <h3 className="font-bold text-charcoal">Read the official source</h3>
            <p className="mt-1 text-sm leading-relaxed text-stone-600">We check the selected restaurant’s item page and its nutrition information.</p>
          </article>
          <article className="surface-card p-4">
            <h3 className="font-bold text-charcoal">Verify each field</h3>
            <p className="mt-1 text-sm leading-relaxed text-stone-600">Price, calories, nutrients, allergens, and ingredients are recorded separately. Sizes and flavors are never assumed to match.</p>
          </article>
          <article className="surface-card p-4">
            <h3 className="font-bold text-charcoal">Keep the check date</h3>
            <p className="mt-1 text-sm leading-relaxed text-stone-600">Values retain their source date and displayed units. Unverified fields are labelled instead of estimated.</p>
          </article>
        </div>
      </section>

      <section className="mt-6 grid gap-5 md:grid-cols-2">
        <div>
          <h2 className="text-xl font-bold text-charcoal">Sources we use</h2>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-stone-600">
            <li><a className="font-semibold text-orange-800 underline" href="https://whataburger.com/menu">Official menu</a> for restaurant prices and nutrition.</li>
            <li><a className="font-semibold text-orange-800 underline" href="https://locations.whataburger.com/">Restaurant directory</a> for addresses and service hours.</li>
            <li><a className="font-semibold text-orange-800 underline" href="https://stories.whataburger.com/">Company announcements</a> for limited-time items and offers.</li>
            <li>Older official nutrition PDFs are supporting evidence only. Other menu websites are not used to verify figures.</li>
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-bold text-charcoal">Freshness and conflicts</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            Our review targets are 90 days for core prices, 30 days for limited-time offers and 180 days for nutrition and allergens. Check dates show when we last recorded a value. Seasonal prices from November may have changed. Confirm availability with your restaurant.
          </p>
        </div>
      </section>

      <section className="mt-6" aria-labelledby="calculations">
        <h2 id="calculations" className="text-xl font-bold">How the tools use these numbers</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone-600">
          Search shows a single price or a range across the sizes and builds we priced. The printable list and calculator count matching tea options only once.
          Both use individual price checks at Store #111. The calculator adds prices in cents and leaves a nutrient total blank when a selected item lacks a verified panel.
          Prices from announcements, such as the Kids Whatameal range, appear separately.
        </p>
      </section>

      <section className="mt-6 surface-card surface-card--tint px-4 py-3" aria-labelledby="pending-heading">
        <h2 id="pending-heading" className="font-bold text-charcoal">Still being verified</h2>
        <ul className="mt-1.5 list-inside list-disc space-y-1 text-sm text-stone-600">
          <li>Some shake and family-drink nutrition panels.</li>
          <li>Local pricing for desserts, kids’ meals and selected drink sizes.</li>
          <li>Any value that passes its review deadline without a fresh check.</li>
        </ul>
      </section>
    </>
  );
}
