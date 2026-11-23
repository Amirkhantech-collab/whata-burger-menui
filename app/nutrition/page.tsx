import { pageMetadata, jsonLd, breadcrumbLd } from "../../lib/seo";
import Breadcrumbs from "../../components/Breadcrumbs";
import CompareTool from "../../components/CompareTool";
import Link from "next/link";

export const metadata = pageMetadata({ path: "/nutrition", title: "Whataburger Nutrition — Compare Items & Verify From Official Sources", description: "Compare Whataburger nutrition honestly: use the compare tool, learn how customizations change values, and verify from official sources. No invented calorie table." });

export default function Page() {
  return (
    <>
      {jsonLd(breadcrumbLd("/nutrition", [{ name: "Home", path: "/" }, { name: "Whataburger Nutrition", path: "/nutrition" }]))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Whataburger Nutrition" }]} />
      <h1 className="text-3xl font-extrabold md:text-4xl">Whataburger Nutrition</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">Use this page to compare items and to verify nutrition from official sources. Values are shown only when verified — otherwise the tool honestly says “Awaiting verification”.</p>
      <h2 className="mt-8 text-2xl font-bold">How to compare items</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-stone-600">
        <li>Pick items you are actually choosing between — for example, a crispy vs. a grilled chicken sandwich.</li>
        <li>Compare the same build: toppings, sauces, and sizes change calories, sodium, and fat.</li>
        <li>Do not treat a third-party calorie number as official. If two sites disagree, neither is confirmed until checked against an official source.</li>
      </ul>
      <h2 className="mt-8 text-2xl font-bold">Compare up to 3 items</h2>
      <div className="mt-4 rounded-2xl border border-orange-100 bg-white p-6"><CompareTool /></div>
      <h2 className="mt-8 text-2xl font-bold">How to verify nutrition</h2>
      <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed text-stone-600">
        <li>Check the official Whataburger nutrition documents or calculator for the exact item and build.</li>
        <li>Note the serving size — a meal total is not the same as a sandwich-only total.</li>
        <li>Ask the restaurant if the item has been reformulated or is limited-time.</li>
      </ol>
      <p className="mt-6 text-sm text-stone-600">See also: <Link href="/allergens" className="font-semibold text-orange-700 hover:underline">Allergen guidance</Link> and <Link href="/sources-and-methodology" className="font-semibold text-orange-700 hover:underline">Sources &amp; Methodology</Link>.</p>
      
    </>
  );
}
