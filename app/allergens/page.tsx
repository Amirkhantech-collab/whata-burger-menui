import { pageMetadata, jsonLd, breadcrumbLd } from "../../lib/seo";
import Breadcrumbs from "../../components/Breadcrumbs";
import Link from "next/link";

export const metadata = pageMetadata({ path: "/allergens", title: "Whataburger Allergens & Cross-Contact Guide", description: "Find Whataburger’s allergen information, check individual ingredients, and learn what to ask about shared equipment before ordering." });

export default function Page() {
  return (
    <>
      {jsonLd(breadcrumbLd("/allergens", [{ name: "Home", path: "/" }, { name: "Whataburger Allergens", path: "/allergens" }]))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Whataburger Allergens" }]} />
      <h1 className="text-3xl font-extrabold md:text-4xl">Whataburger Allergens</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">Our item pages show allergen information as recorded on the check date. Recipes and suppliers can change. Please confirm ingredients with your restaurant before ordering.</p>
      <h2 className="mt-8 text-2xl font-bold">How to check allergens</h2>
      <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed text-stone-600">
        <li>Open the <a href="https://whataburger.com/menu" className="font-semibold text-orange-800 underline">official Whataburger menu</a> or app. Select your item and review its nutrition and allergen information.</li>
        <li>Check every component — bun, patty, cheese, sauce, and side — not just the main item.</li>
        <li>Tell the restaurant about your allergy and ask about preparation and shared equipment.</li>
        <li>Ask whether the item is prepared on shared surfaces or in a shared fryer.</li>
        <li>If anything is unclear, do not rely on a third-party site — ask the restaurant or choose a different item.</li>
      </ol>
      <h2 className="mt-8 text-2xl font-bold">Cross-contact warning</h2>
      <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">Whataburger’s <a className="underline" href="https://shop.whataburger.com/pages/terms-and-conditions">nutrition disclaimer</a> explains that more than one item can share kitchen equipment. Even if an allergen is absent from an ingredient list, cross-contact is still possible.</p>
      <p className="mt-6 text-sm text-stone-600">See also: <Link href="/nutrition" className="font-semibold text-orange-700 hover:underline">Nutrition comparisons</Link>.</p>
      
    </>
  );
}
