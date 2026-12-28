import Link from "next/link";
import Breadcrumbs from "../../components/Breadcrumbs";
import { Icon } from "../../components/Icons";
import PageIntro from "../../components/PageIntro";
import { PRODUCT_IMAGES } from "../../lib/menu/images";
import { breadcrumbLd, jsonLd, pageMetadata } from "../../lib/seo";

const image = PRODUCT_IMAGES["patty-melt"];
const source = "https://stories.whataburger.com/thinking-outside-the--bun/preview/";
const crumbs = [{ name: "Home", path: "/" }, { name: "Secret menu", path: "/secret-menu" }];

export const metadata = pageMetadata({
  path: "/secret-menu",
  title: "Whataburger Secret Menu & Custom Order Ideas",
  description: "See Whataburger custom-order ideas for grilled cheese, salads, burgers and sides. Find the base item and check available swaps at your restaurant.",
  image,
});

const ideas = [
  { title: "Grilled cheese with cheddar", base: "Kids Grilled Cheese", href: "/menu/kids", detail: "Whataburger has suggested asking for cheddar in place of the usual American cheese. Check whether your restaurant can make the swap on your order." },
  { title: "Garden salad with grilled vegetables", base: "Salads and sides", href: "/menu/sides", detail: "Whataburger’s newsroom suggested grilled peppers and onions, jalapeños, or avocado as add-ons. Confirm the salad and toppings available before ordering." },
  { title: "Creamy Pepper on the side", base: "Whataburger sauces", href: "/sauces", detail: "Creamy Pepper comes on the Patty Melt. If you want it for a burger or onion rings, ask if your restaurant offers a separate cup and check the price." },
  { title: "Pick your taquito filling", base: "Breakfast menu", href: "/menu/breakfast", detail: "Check which fillings your location lists for the Taquito with Cheese. Choose a listed option and confirm the breakfast hours if you’re ordering late at night." },
];

export default function SecretMenuPage() {
  return (
    <>
      {jsonLd(breadcrumbLd("/secret-menu", crumbs))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Secret menu" }]} />
      <PageIntro title="Whataburger Secret Menu & Custom Orders" image={image}
        description="Most Whataburger secret-menu ideas start with a regular item and an ingredient swap. Order by the base item and the change you want, then check what your restaurant can make."
        actions={<a href="#custom-ideas"><Icon name="menu" size={17} /> See custom order ideas</a>} />
      <section id="custom-ideas" className="mt-5" aria-labelledby="custom-ideas-title">
        <h2 id="custom-ideas-title" className="text-xl font-bold">Four ways to customize a regular order</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {ideas.map(({ title, base, href, detail }) => (
            <article key={title} className="surface-card p-4">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{detail}</p>
              <Link href={href} className="mt-2 inline-block text-sm font-semibold text-orange-800 hover:underline">{base}</Link>
            </article>
          ))}
        </div>
      </section>
      <section className="mt-6 surface-card surface-card--tint p-4 sm:p-5" aria-labelledby="request-title">
        <h2 id="request-title" className="text-xl font-bold">How to ask for a custom build</h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>Choose the restaurant and open the standard item in the ordering menu.</li>
          <li>Check the available ingredient changes, or ask the restaurant for the specific swap.</li>
          <li>Review any additional charge and check ingredients before ordering.</li>
        </ol>
        <p className="mt-2 text-sm">The nutrition on this guide’s item pages applies to the listed build. Use Whataburger’s ingredient and allergen information for a customized order.</p>
      </section>
      <nav className="guide-links" aria-label="Related guides">
        <a href={source}>Whataburger’s published customization ideas <Icon name="arrow" size={17} /></a>
        <Link href="/allergens">Check allergen information <Icon name="arrow" size={17} /></Link>
      </nav>
    </>
  );
}
