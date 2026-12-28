import Link from "next/link";
import Breadcrumbs from "../../components/Breadcrumbs";
import { Icon } from "../../components/Icons";
import PageIntro from "../../components/PageIntro";
import { GUIDE_IMAGES } from "../../lib/menu/images";
import { breadcrumbLd, jsonLd, pageMetadata } from "../../lib/seo";

const crumbs = [{ name: "Home", path: "/" }, { name: "Sauces & condiments", path: "/sauces" }];
const image = GUIDE_IMAGES.sauces;

export const metadata = pageMetadata({
  path: "/sauces",
  title: "Whataburger Sauces, Condiments & Custom Orders",
  description: "Find out which Whataburger sauces come on a Patty Melt, Honey BBQ Chicken Strip Sandwich and Honey Butter Chicken Biscuit, plus how to check available swaps and dipping sauces.",
  image,
});

export default function SaucesPage() {
  return (
    <>
      {jsonLd(breadcrumbLd("/sauces", crumbs))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Sauces & condiments" }]} />
      <PageIntro title="Whataburger Sauces & Condiments" image={image}
        description="Creamy Pepper comes on the Patty Melt, Honey BBQ goes on the Chicken Strip Sandwich, and honey butter finishes the breakfast biscuit. Check the selected item for available swaps, dips and extras."
        actions={<a href="#sauce-pairings"><Icon name="menu" size={17} /> Find sauces by item</a>} />
      <section id="sauce-pairings" className="mt-5" aria-labelledby="sauce-pairing-heading">
        <h2 id="sauce-pairing-heading" className="text-xl font-bold">Which sauce comes on which menu item?</h2>
        <dl className="mt-3 grid gap-3 sm:grid-cols-2">
          {[
            ["Creamy Pepper Sauce", "Patty Melt", "/menu/burgers/whataburger-patty-melt"],
            ["Honey BBQ Sauce", "Honey BBQ Chicken Strip Sandwich", "/menu/chicken/honey-bbq-chicken-strip-sandwich"],
            ["Honey Butter", "Honey Butter Chicken Biscuit", "/menu/breakfast/honey-butter-chicken-biscuit"],
            ["Mustard", "Original Whataburger", "/menu/burgers/whataburger"],
          ].map(([sauce, item, href]) => (
            <div key={sauce} className="surface-card p-4">
              <dt className="font-bold">{sauce}</dt>
              <dd className="mt-1 text-sm"><Link className="font-semibold text-orange-800 hover:underline" href={href}>{item}</Link></dd>
            </div>
          ))}
        </dl>
      </section>
      <div className="mt-6 grid gap-3 md:grid-cols-2">
        <section className="surface-card surface-card--tint p-4 sm:p-5">
          <h2 className="text-xl font-bold">Fancy Ketchup, Spicy Ketchup and other dips</h2>
          <p className="mt-2 leading-relaxed">Try ketchup with fries or onion rings, or check for Buffalo, Jalapeño Ranch and Honey BBQ when ordering chicken. Whataburger also sells some condiments in stores. Check the individual package or selected restaurant for serving size and availability.</p>
          <a href="https://stories.whataburger.com/a-tu-gusto-para-los-que-son-muy-salsas-whataburger/" className="mt-2 inline-block font-semibold text-orange-800 hover:underline">Whataburger’s condiment guide (Spanish)</a>
        </section>
        <section className="surface-card p-4 sm:p-5">
          <h2 className="text-xl font-bold">How to order a custom build</h2>
          <p className="mt-2 leading-relaxed">If you saw a “secret menu” order online, start with the closest regular sandwich. In the official ordering screen, select your restaurant and open the item’s options to see which sauces and toppings you can swap or add. Ask the restaurant if you want a dip served on the side.</p>
          <p className="mt-2 leading-relaxed">Review the final order for any extra charge. Use the <Link href="/allergens" className="font-semibold text-orange-800 hover:underline">allergen guide</Link> to find Whataburger’s ingredient information before ordering a modified item.</p>
        </section>
      </div>
      <nav className="guide-links" aria-label="Related guides">
        <Link href="/secret-menu">Secret menu and custom order ideas <Icon name="arrow" size={17} /></Link>
        <Link href="/menu/chicken">Browse the chicken menu <Icon name="arrow" size={17} /></Link>
        <Link href="/nutrition">Compare standard menu nutrition <Icon name="arrow" size={17} /></Link>
      </nav>
    </>
  );
}
