import { pageMetadata, jsonLd, breadcrumbLd } from "../../lib/seo";
import Breadcrumbs from "../../components/Breadcrumbs";
import Link from "next/link";

export const metadata = pageMetadata({ path: "/allergens", title: "Whataburger Allergens — How to Check Safely (Official Tool + In-Store)", description: "Check Whataburger allergens safely: use the official allergen tool, ask the right questions in-store, and understand cross-contact. No invented allergen matrix." });

export default function Page() {
  return (
    <>
      {jsonLd(breadcrumbLd("/allergens", [{ name: "Home", path: "/" }, { name: "Whataburger Allergens", path: "/allergens" }]))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Whataburger Allergens" }]} />
      <h1 className="text-3xl font-extrabold md:text-4xl">Whataburger Allergens</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">This page does not publish an allergen matrix as fact, because no official allergen document was directly read and verified in this research pass. An invented matrix could put someone at risk. Use the steps below instead.</p>
      <h2 className="mt-8 text-2xl font-bold">How to check allergens</h2>
      <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed text-stone-600">
        <li>Use the official Whataburger allergen tool for the exact item and build you plan to order.</li>
        <li>Check every component — bun, patty, cheese, sauce, and side — not just the main item.</li>
        <li>Tell the restaurant about your allergy and ask about preparation and shared equipment.</li>
        <li>Ask whether the item is prepared on shared surfaces or in a shared fryer.</li>
        <li>If anything is unclear, do not rely on a third-party site — ask the restaurant or choose a different item.</li>
      </ol>
      <h2 className="mt-8 text-2xl font-bold">Cross-contact warning</h2>
      <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">Fast-food kitchens commonly use shared equipment and preparation areas. A menu item that does not list an allergen as an ingredient can still come into contact with it. Treat “no certified gluten-free options” claims and similar statements as prompts to verify directly, not as guarantees.</p>
      <p className="mt-6 text-sm text-stone-600">See also: <Link href="/nutrition" className="font-semibold text-orange-700 hover:underline">Nutrition comparisons</Link>.</p>
      
    </>
  );
}
