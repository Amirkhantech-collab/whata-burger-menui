import Link from "next/link";
import { pageMetadata, jsonLd, breadcrumbLd } from "../../lib/seo";
import Breadcrumbs from "../../components/Breadcrumbs";
import CompareTool from "../../components/CompareTool";
import { MENU_ITEMS } from "../../lib/menu-data";
import PageIntro from "../../components/PageIntro";
import { Icon } from "../../components/Icons";
import { PRODUCT_IMAGES } from "../../lib/menu/images";

export const metadata = pageMetadata({
  path: "/nutrition",
  image: PRODUCT_IMAGES["cobb-salad"],
  title: "Whataburger Nutrition Facts, Calories & Protein",
  description: "Look up calories, protein and sodium in Whataburger burgers, chicken and breakfast items. Compare nutrition by serving or calculate a whole meal.",
});

const exampleItemIds = new Set([
  "whataburger", "double-meat", "jr", "patty-melt", "grilled-chicken", "strips-3", "honey-butter", "taquito-cheese",
]);

export default function Page() {
  const items = MENU_ITEMS.filter(item => item.pageHref && item.calories !== null)
    .map(({ id, name, category, calories, proteinGrams, sodiumMg, priceUsd }) =>
      ({ id, name, category, calories, proteinGrams, sodiumMg, priceUsd }));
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
      <PageIntro title="Whataburger Nutrition Facts" image={PRODUCT_IMAGES["cobb-salad"]}
        description="See how many calories are in a Whataburger, Patty Melt, grilled chicken sandwich or breakfast biscuit. Compare up to three items by calories, protein and sodium, or use the nutrition calculator for a whole meal."
        actions={<>
          <a href="#compare-heading"><Icon name="flame" size={17} /> Compare items</a>
          <Link href="/meal-calculator"><Icon name="calculator" size={17} /> Calculate a meal</Link>
          <Link href="/lighter-options"><Icon name="menu" size={17} /> Items at 500 Cal or less</Link>
        </>} />
      {examples.length > 0 && (
        <section className="mt-5" aria-labelledby="nutrition-examples">
          <h2 id="nutrition-examples" className="text-xl font-bold">Calories and protein in burgers, chicken and breakfast</h2>
          <div className="mt-3 overflow-x-auto surface-card">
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
        <div className="surface-card p-3 sm:p-4">
          <CompareTool items={items} />
        </div>
      </section>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <section className="surface-card p-4">
          <h2 className="font-bold">Calories in a Whatameal</h2>
          <p className="mt-1 text-sm leading-relaxed text-stone-600">
            Start with the entrée, then add the exact side and drink sizes. A serving of{" "}
            <Link href="/menu/sides/french-fries" className="font-semibold text-orange-800 hover:underline">French fries</Link>{" "}
            and a shake can change the meal total substantially. Use the{" "}
            <Link href="/meal-calculator" className="font-semibold text-orange-800 hover:underline">Whataburger nutrition calculator</Link>{" "}
            to compare calories, carbs and fat for each order.
          </p>
        </section>
        <section className="surface-card p-4">
          <h2 className="font-bold">Compare protein and lower-calorie options</h2>
          <p className="mt-1 text-sm leading-relaxed text-stone-600">
            Use the protein column to compare the grilled chicken sandwich, Whatachick’n Strips and burgers by serving. For a smaller calorie total, browse{" "}
            <Link href="/lighter-options" className="font-semibold text-orange-800 hover:underline">menu items at 500 calories or less</Link>{" "}
            and check their protein and sodium before adding a side.
          </p>
        </section>
      </div>
      <p className="mt-4 text-sm text-stone-600">
        For beverages, check the{" "}
        <Link href="/menu/drinks-shakes" className="font-semibold text-orange-800 hover:underline">drinks and shakes menu</Link>{" "}
        for calories by flavor and size. See{" "}
        <Link href="/allergens" className="font-semibold text-orange-800 hover:underline">the Whataburger allergen guide</Link> and{" "}
        <Link href="/sources-and-methodology" className="font-semibold text-orange-800 hover:underline">how we verify nutrition</Link>.
      </p>
    </>
  );
}
