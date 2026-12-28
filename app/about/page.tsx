import { pageMetadata, jsonLd, breadcrumbLd } from "../../lib/seo";
import Breadcrumbs from "../../components/Breadcrumbs";
import Link from "next/link";
import { Icon } from "../../components/Icons";
import { OFFICIAL_MENU_URL, REFERENCE_STORE } from "../../lib/menu/evidence";

export const metadata = pageMetadata({
  path: "/about",
  title: "About the Whataburger Menu Guide | Prices, Nutrition & Sources",
  description: "Learn how this independent Whataburger menu guide checks prices, calories, and serving sizes, and find its breakfast, Whatameal, and nutrition tools.",
});

const linkStyle = "font-semibold text-orange-800 underline underline-offset-2";

export default function Page() {
  return (
    <>
      {jsonLd(breadcrumbLd("/about", [{ name: "Home", path: "/" }, { name: "About This Guide", path: "/about" }]))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "About This Guide" }]} />
      <h1>About the Whataburger Menu Guide</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">
        This independent guide helps you compare Whataburger menu prices, calories, and serving sizes before you order. It covers burgers, chicken, breakfast, sides, drinks, shakes, and Kids Whatameals. We use a single reference restaurant so prices can be compared at the same location. Check your own restaurant for current prices and availability.
      </p>

      <section className="mt-6" aria-labelledby="use-the-guide">
        <h2 id="use-the-guide" className="text-2xl font-bold">What you can find in the guide</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <section className="surface-card p-4">
            <h3 className="mb-2 flex items-center gap-3 font-bold"><span className="card-icon"><Icon name="tag" size={18} /></span>Menu prices and serving sizes</h3>
            <p className="mt-1 leading-relaxed text-stone-700">
              Search <Link href="/menu-prices" className={linkStyle}>Whataburger menu prices</Link> by item or size. Use the filters to narrow the list, then print or save the results as a PDF.
            </p>
          </section>
          <section className="surface-card p-4">
            <h3 className="mb-2 flex items-center gap-3 font-bold"><span className="card-icon"><Icon name="calculator" size={18} /></span>Calories, nutrition, and allergens</h3>
            <p className="mt-1 leading-relaxed text-stone-700">
              Use the <Link href="/meal-calculator" className={linkStyle}>Whataburger nutrition calculator</Link> to add up price, calories, protein, carbs, fat, and sodium. For ingredients and cross-contact questions, start with the <Link href="/allergens" className={linkStyle}>allergen guide</Link> and confirm with your restaurant.
            </p>
          </section>
          <section className="surface-card p-4">
            <h3 className="mb-2 flex items-center gap-3 font-bold"><span className="card-icon"><Icon name="clock" size={18} /></span>Breakfast hours and Whatameal combos</h3>
            <p className="mt-1 leading-relaxed text-stone-700">
              Find <Link href="/menu/breakfast" className={linkStyle}>breakfast hours and menu items</Link>, including taquitos and the Honey Butter Chicken Biscuit. The <Link href="/whatameals" className={linkStyle}>Whatameal guide</Link> explains which sides and drinks come with regular, Jr., and Kids meals.
            </p>
          </section>
          <section className="surface-card p-4">
            <h3 className="mb-2 flex items-center gap-3 font-bold"><span className="card-icon"><Icon name="pin" size={18} /></span>Whatadeals and local restaurants</h3>
            <p className="mt-1 leading-relaxed text-stone-700">
              Check <Link href="/deals" className={linkStyle}>Whataburger deals and Rewards</Link> for dated offers and how to check eligibility. Use the <Link href="/locations" className={linkStyle}>restaurant finder</Link> to look up a nearby Whataburger and confirm its drive-thru, dining room, or pickup hours.
            </p>
          </section>
        </div>
      </section>

      <section className="mt-6 surface-card surface-card--tint p-4 sm:p-5" aria-labelledby="checking-menu-data">
        <h2 id="checking-menu-data" className="text-xl font-bold">Where the prices and nutrition come from</h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-stone-700">
          Our reference restaurant is {REFERENCE_STORE}. We record prices and nutrition from the <a href={OFFICIAL_MENU_URL} className={linkStyle}>official menu for that location</a> and keep the check date with each record. Prices apply to the named build and serving size. Taxes, delivery fees, and customizations can change the order total.
        </p>
        <p className="mt-2 max-w-3xl leading-relaxed text-stone-700">
          Limited-time items and announced promotions are labeled so you can check whether they’re still offered. Food images are illustrations. See <Link href="/sources-and-methodology" className={linkStyle}>Sources &amp; Methodology</Link> for our verification and update procedures.
        </p>
      </section>

      <section className="mt-6 max-w-3xl" aria-labelledby="about-corrections">
        <h2 id="about-corrections" className="text-xl font-bold">Suggest a correction</h2>
        <p className="mt-2 leading-relaxed text-stone-700">
          If you find an out-of-date listing, <Link href="/contact" className={linkStyle}>contact the guide</Link> with the item name, size or build, restaurant location, and date you saw it. For orders, refunds, or account support, contact Whataburger directly. This site is independently published and has no affiliation with Whataburger.
        </p>
      </section>
    </>
  );
}
