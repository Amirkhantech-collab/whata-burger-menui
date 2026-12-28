import Link from "next/link";
import { pageMetadata, jsonLd, breadcrumbLd, faqLd } from "../../lib/seo";
import Breadcrumbs from "../../components/Breadcrumbs";
import Faq from "../../components/Faq";
import StoreFinder from "../../components/StoreFinder";

export const metadata = pageMetadata({
  path: "/locations",
  title: "Whataburger Locations Near You – Store Finder & Hours",
  description: "Find a Whataburger near you by city or ZIP code. Open the local menu to check prices and see drive-thru, breakfast and pickup hours.",
});

const states = {
  al: "Alabama", az: "Arizona", ar: "Arkansas", co: "Colorado", fl: "Florida", ga: "Georgia",
  ks: "Kansas", la: "Louisiana", ms: "Mississippi", mo: "Missouri", nv: "Nevada", nm: "New Mexico",
  nc: "North Carolina", ok: "Oklahoma", sc: "South Carolina", tn: "Tennessee", tx: "Texas",
};

const questions = [
  { q: "How do I find a Whataburger open right now?", a: "Search your city or ZIP code and choose Open Now on the official finder. Open the restaurant details to check the hours for the service you need. The drive-thru may stay open after the dining room closes." },
  { q: "Does every location serve breakfast at the same time?", a: "The typical window is 11 PM to 11 AM local time. Check with the restaurant before you travel, especially on holidays." },
  { q: "How do I get prices for my location?", a: "Choose a restaurant on Whataburger’s website or in the app, then select pickup or delivery. Compare the same size and toppings to see how your order differs from this guide’s reference prices." },
];

export default function LocationsPage() {
  return (
    <>
      {jsonLd(breadcrumbLd("/locations", [{ name: "Home", path: "/" }, { name: "Locations", path: "/locations" }]))}
      {jsonLd(faqLd(questions))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Locations" }]} />
      <h1>Whataburger locations &amp; hours</h1>
      <p className="mt-3 text-stone-600">Search by city or ZIP code to find a Whataburger near you. Open the restaurant’s menu for local prices and check its drive-thru, dining room, pickup and delivery hours.</p>
      <div className="store-grid">
        <StoreFinder />
        <aside className="surface-card">
          <h2>Where our prices come from</h2>
          <p><strong>Whataburger #111</strong><br/>1521 Airline Rd, Corpus Christi, TX 78412</p>
          <p>We checked this store’s menu on November 22, 2026. Your restaurant’s prices may differ.</p>
          <a href="https://locations.whataburger.com/tx/corpus-christi/1521-airline-rd.html">View this restaurant’s hours ↗</a>
        </aside>
      </div>
      <section className="mt-10" aria-labelledby="states">
        <div className="section-top"><h2 id="states">Browse by state</h2></div>
        <p className="text-stone-600">Choose a state to open Whataburger’s official city directory.</p>
        <div className="state-links">
          {Object.entries(states).map(([code, name]) => (
            <a key={code} href={"https://locations.whataburger.com/" + code + ".html"} className="surface-card card-link">{name}<span aria-hidden="true">↗</span></a>
          ))}
          <a href="https://locations.whataburger.com/" className="surface-card card-link">All locations <span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <nav className="guide-links" aria-label="Menu guides">
        <Link href="/menu/breakfast">Breakfast menu →</Link>
        <Link href="/menu-prices">Compare prices →</Link>
        <a href="https://whataburger.com/menu">Official ordering menu ↗</a>
      </nav>
      <section className="mt-10" aria-labelledby="faq">
        <div className="section-top"><h2 id="faq">Location questions</h2></div>
        <Faq faqs={questions} />
      </section>
    </>
  );
}
