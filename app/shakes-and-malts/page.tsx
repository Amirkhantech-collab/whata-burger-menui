import Link from "next/link";
import Breadcrumbs from "../../components/Breadcrumbs";
import { Icon } from "../../components/Icons";
import PageIntro from "../../components/PageIntro";
import { FAMILY_IMAGES } from "../../lib/menu/images";
import { buildPriceRows } from "../../lib/menu/price-table";
import { breadcrumbLd, jsonLd, pageMetadata } from "../../lib/seo";

const image = FAMILY_IMAGES.shakes;
const crumbs = [{ name: "Home", path: "/" }, { name: "Shakes & malts", path: "/shakes-and-malts" }];
const flavors = ["vanilla", "chocolate", "strawberry"];

export const metadata = pageMetadata({
  path: "/shakes-and-malts",
  title: "Whataburger Shakes & Malts: Flavors, Sizes and Prices",
  description: "Compare vanilla, chocolate and strawberry shakes and malts. See dated small serving prices, understand the difference, and check local seasonal flavors.",
  image,
});

export default function ShakesAndMaltsPage() {
  const prices = buildPriceRows().filter(row => row.productId === "shakes" && !row.limitedTime);
  const comparisons = flavors.flatMap(flavor => {
    const shake = prices.find(row => row.key === `shakes:${flavor}-shake:${flavor}-shake-small`);
    const malt = prices.find(row => row.key === `shakes:${flavor}-malt:${flavor}-malt-small`);
    return shake && malt ? [{ flavor, shake, malt }] : [];
  });

  return (
    <>
      {jsonLd(breadcrumbLd("/shakes-and-malts", crumbs))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Shakes & malts" }]} />
      <PageIntro title="Whataburger Shakes & Malts" image={image}
        description="A malt adds malted milk flavor to a shake. Compare the same flavor and cup size when checking prices, and open the drinks menu for other sizes and seasonal options."
        actions={<><a href="#shake-prices"><Icon name="tag" size={17} /> Compare small prices</a><Link href="/menu/drinks-shakes#shakes"><Icon name="menu" size={17} /> Browse all checked sizes</Link></>} />
      <section id="shake-prices" className="mt-5" aria-labelledby="shake-price-heading">
        <h2 id="shake-price-heading" className="text-xl font-bold">Shake vs. malt prices for a 16 oz serving</h2>
        {comparisons.length > 0 && (
          <div className="mt-3 overflow-x-auto surface-card">
            <table className="w-full border-collapse text-left text-sm tabular-nums">
              <caption className="p-3 text-left text-stone-600">Whataburger #111, Corpus Christi, TX. Open a flavor for its dated price and available nutrition details.</caption>
              <thead className="bg-charcoal text-white">
                <tr><th scope="col" className="p-3">Flavor</th><th scope="col" className="p-3">Small shake</th><th scope="col" className="p-3">Small malt</th></tr>
              </thead>
              <tbody className="divide-y divide-orange-100">
                {comparisons.map(({ flavor, shake, malt }) => (
                  <tr key={flavor}>
                    <th scope="row" className="p-3 capitalize">{flavor}</th>
                    <td className="p-3"><Link href={shake.href} className="font-semibold text-orange-800 hover:underline" aria-label={`Small ${flavor} shake, $${shake.priceUsd.toFixed(2)}`}>${shake.priceUsd.toFixed(2)}</Link></td>
                    <td className="p-3"><Link href={malt.href} className="font-semibold text-orange-800 hover:underline" aria-label={`Small ${flavor} malt, $${malt.priceUsd.toFixed(2)}`}>${malt.priceUsd.toFixed(2)}</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <section className="surface-card surface-card--tint p-4 sm:p-5">
          <h2 className="text-xl font-bold">Sizes, calories and ingredients</h2>
          <p className="mt-2 leading-relaxed">The checked menu includes 16 oz, 20 oz and 32 oz servings where offered. Availability varies by flavor. Prices and calories can change with size, so look up the exact serving. For ingredients, open the <Link href="/allergens" className="font-semibold text-orange-800 hover:underline">allergen guide</Link> before ordering.</p>
        </section>
        <section className="surface-card p-4 sm:p-5">
          <h2 className="text-xl font-bold">How to find seasonal shake flavors</h2>
          <p className="mt-2 leading-relaxed">Whataburger has brought back flavors such as Dr Pepper and introduced limited runs such as White Chocolate Raspberry. Check your selected restaurant when a seasonal flavor is announced.</p>
          <a href="https://stories.whataburger.com/holidays-four-limited-time-favorites-2026/" className="mt-2 inline-block font-semibold text-orange-800 hover:underline">See the White Chocolate Raspberry announcement</a>
        </section>
      </div>
    </>
  );
}
