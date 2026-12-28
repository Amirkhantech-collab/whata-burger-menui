import Link from "next/link";
import Breadcrumbs from "../../components/Breadcrumbs";
import { Icon } from "../../components/Icons";
import PageIntro from "../../components/PageIntro";
import { MENU_ITEMS } from "../../lib/menu-data";
import { PRODUCT_IMAGES } from "../../lib/menu/images";
import { breadcrumbLd, jsonLd, pageMetadata } from "../../lib/seo";

const image = PRODUCT_IMAGES["cobb-salad"];
const crumbs = [{ name: "Home", path: "/" }, { name: "Lighter options", path: "/lighter-options" }];
const groups = [
  { title: "Burgers and chicken", categories: ["burgers", "chicken"] },
  { title: "Breakfast", categories: ["breakfast"] },
  { title: "Salads and sides", categories: ["sides"] },
];

export const metadata = pageMetadata({
  path: "/lighter-options",
  title: "Lower-Calorie Whataburger Menu Options: 500 Calories or Less",
  description: "Compare verified Whataburger items with 500 calories or less, including smaller burgers, breakfast items, salads and sides. See protein and sodium per serving.",
  image,
});

export default function LighterOptionsPage() {
  const options = MENU_ITEMS.flatMap(item => {
    const { pageHref, calories, proteinGrams, sodiumMg } = item;
    if (!pageHref || item.limitedTime || calories === null || calories > 500 ||
        proteinGrams === null || sodiumMg === null) return [];
    return [{ ...item, pageHref, calories, proteinGrams, sodiumMg }];
  }).sort((a, b) => a.calories - b.calories || a.name.localeCompare(b.name, "en-US"));

  return (
    <>
      {jsonLd(breadcrumbLd("/lighter-options", crumbs))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Lighter options" }]} />
      <PageIntro title="Lower-Calorie Whataburger Options" image={image}
        description="Compare standard orders with 500 calories or less. Check protein and sodium alongside calories, then open any item’s full panel to see the serving and ingredients."
        actions={<><a href="#lighter-menu"><Icon name="flame" size={17} /> See qualifying items</a><Link href="/meal-calculator"><Icon name="calculator" size={17} /> Add up a full meal</Link></>} />

      <section id="lighter-menu" className="mt-5" aria-labelledby="lighter-title">
        <h2 id="lighter-title" className="text-xl font-bold">Whataburger items at 500 calories or less</h2>
        <p className="mt-2 max-w-3xl text-stone-700">Figures use one standard serving per item from the guide’s verified menu. Drinks and extras are separate. Dressings, sauces and sides can change the total.</p>
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {groups.map(group => {
            const items = options.filter(item => group.categories.includes(item.category));
            if (!items.length) return null;
            return (
              <div key={group.title} className="overflow-hidden surface-card">
                <table className="w-full table-fixed border-collapse text-left text-sm">
                  <caption className="bg-orange-100 px-3 py-2 text-left font-bold">{group.title}</caption>
                  <thead><tr className="text-xs text-stone-700">
                    <th scope="col" className="w-[52%] px-3 py-2">Item</th>
                    <th scope="col" className="px-1 py-2">Cal.</th>
                    <th scope="col" className="px-1 py-2">Protein</th>
                    <th scope="col" className="px-1 py-2">Sodium</th>
                  </tr></thead>
                  <tbody className="divide-y divide-orange-100 border-t border-orange-100 tabular-nums">
                    {items.map(item => (
                      <tr key={item.id}>
                        <th scope="row" className="px-3 py-2 font-semibold"><Link href={item.pageHref} className="text-orange-800 hover:underline">{item.name}</Link></th>
                        <td className="px-1 py-2">{item.calories}</td>
                        <td className="px-1 py-2">{item.proteinGrams} g</td>
                        <td className="px-1 py-2">{item.sodiumMg} mg</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          })}
        </div>
      </section>
      <section className="mt-6 surface-card surface-card--tint p-4 sm:p-5" aria-labelledby="portion-title">
        <h2 id="portion-title" className="text-xl font-bold">Compare the whole order</h2>
        <p className="mt-2 max-w-3xl leading-relaxed">Start with the entrée, then add the actual side, drink and serving size you plan to order. For a salad, open the item page to check its listed build before adding extra dressing. Compare sodium and protein separately when those figures matter to you.</p>
      </section>
      <nav className="guide-links" aria-label="Related guides">
        <Link href="/nutrition">Compare menu nutrition <Icon name="arrow" size={17} /></Link>
        <Link href="/allergens">Check ingredients and allergens <Icon name="arrow" size={17} /></Link>
        <Link href="/menu/drinks-shakes">Check drink sizes and calories <Icon name="arrow" size={17} /></Link>
      </nav>
    </>
  );
}
