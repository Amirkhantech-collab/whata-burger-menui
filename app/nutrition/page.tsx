import Link from "next/link";
import { pageMetadata, jsonLd, breadcrumbLd } from "../../lib/seo";
import Breadcrumbs from "../../components/Breadcrumbs";
import CompareTool from "../../components/CompareTool";
import { MENU_ITEMS } from "../../lib/menu-data";

export const metadata = pageMetadata({
  path: "/nutrition",
  title: "Whataburger Nutrition, Calories & Protein",
  description: "Compare verified calories, protein and sodium for Whataburger burgers and breakfast items, or choose up to three items in the nutrition tool.",
});

const exampleItemIds = new Set(["whataburger", "double-meat", "jr", "honey-butter", "taquito-cheese"]);

export default function Page() {
  const examples = MENU_ITEMS.filter((item) =>
    exampleItemIds.has(item.id) &&
    item.pageHref &&
    item.calories !== null &&
    item.proteinGrams !== null &&
    item.sodiumMg !== null
  );

  return (
    <>
      {jsonLd(breadcrumbLd("/nutrition", [{ name: "Home", path: "/" }, { name: "Whataburger Nutrition", path: "/nutrition" }]))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Whataburger Nutrition" }]} />
      <h1 className="text-3xl font-extrabold md:text-4xl">Whataburger Nutrition</h1>
      <p className="mt-2 max-w-3xl leading-relaxed text-stone-600">
        Compare calories, protein and sodium for standard Whataburger menu items, or{" "}
        <a href="#compare-heading" className="font-semibold text-orange-800 hover:underline">choose your own items to compare</a>.
      </p>
      {examples.length > 0 && (
        <section className="mt-5" aria-labelledby="nutrition-examples">
          <h2 id="nutrition-examples" className="text-xl font-bold">Burger and breakfast nutrition at a glance</h2>
          <div className="mt-3 overflow-x-auto rounded-lg border border-orange-100 bg-white">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="px-3 py-2 text-left text-stone-600">
                Standard items served on their own. Open an item for its full nutrition panel, source and verification date.
              </caption>
              <thead className="bg-charcoal text-white">
                <tr>
                  <th scope="col" className="px-3 py-2">Item</th>
                  <th scope="col" className="px-3 py-2">Calories</th>
                  <th scope="col" className="px-3 py-2">Protein</th>
                  <th scope="col" className="px-3 py-2">Sodium</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-orange-100 tabular-nums">
                {examples.map((item) => (
                  <tr key={item.id}>
                    <th scope="row" className="px-3 py-2 text-left font-semibold">
                      <Link href={item.pageHref!} className="text-orange-800 hover:underline">{item.name}</Link>
                    </th>
                    <td className="whitespace-nowrap px-3 py-2">{item.calories}</td>
                    <td className="whitespace-nowrap px-3 py-2">{item.proteinGrams} g</td>
                    <td className="whitespace-nowrap px-3 py-2">{item.sodiumMg} mg</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
      <section className="mt-5" aria-labelledby="compare-heading">
        <div className="mb-3">
          <h2 id="compare-heading" className="text-xl font-bold">Compare up to three menu items</h2>
          <p className="mt-1 text-sm text-stone-600">Compare the same size and build; customizations can change nutrition.</p>
        </div>
        <div className="rounded-xl border border-orange-100 bg-white p-3 sm:p-4">
          <CompareTool />
        </div>
      </section>
      <p className="mt-4 text-sm text-stone-600">
        For beverages, check the{" "}
        <Link href="/menu/drinks-shakes" className="font-semibold text-orange-800 hover:underline">drinks and shakes menu</Link>{" "}
        for calories by flavor and size. See{" "}
        <Link href="/allergens" className="font-semibold text-orange-800 hover:underline">allergen guidance</Link> and{" "}
        <Link href="/sources-and-methodology" className="font-semibold text-orange-800 hover:underline">how we verify nutrition</Link>.
      </p>
    </>
  );
}
