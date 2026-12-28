import Link from "next/link";
import Breadcrumbs from "../../components/Breadcrumbs";
import { Icon } from "../../components/Icons";
import PageIntro from "../../components/PageIntro";
import { PRODUCT_IMAGES } from "../../lib/menu/images";
import { breadcrumbLd, jsonLd, pageMetadata } from "../../lib/seo";

const image = PRODUCT_IMAGES["bacon-cheese"];
const source = "https://stories.whataburger.com/a-tu-gusto-regreso-la-bacon-wrangler-double-de-whataburger-ahora-con-un-nuevo-companero/";
const crumbs = [{ name: "Home", path: "/" }, { name: "Bacon Wrangler", path: "/bacon-wrangler" }];

export const metadata = pageMetadata({
  path: "/bacon-wrangler",
  title: "Whataburger Bacon Wrangler Double & Chicken: 2026 Launch",
  description: "Compare the Bacon Wrangler Double and Bacon Wrangler Chicken, including toppings and starting prices from Whataburger’s August 18, 2026 limited-time launch.",
  image,
});

export default function BaconWranglerPage() {
  return (
    <>
      {jsonLd(breadcrumbLd("/bacon-wrangler", crumbs))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Bacon Wrangler" }]} />
      <PageIntro title="Whataburger Bacon Wrangler Double & Chicken" image={image}
        description="The Bacon Wrangler Double returned on August 18, 2026 alongside the Bacon Wrangler Chicken. Whataburger announced both as limited-time items at participating restaurants."
        actions={<a href="#wrangler-builds"><Icon name="tag" size={17} /> Compare the 2026 launch builds</a>} />
      <section id="wrangler-builds" className="mt-5" aria-labelledby="wrangler-title">
        <h2 id="wrangler-title" className="text-xl font-bold">What came on the Bacon Wrangler?</h2>
        <p className="mt-2 text-sm text-stone-700">The prices below were advertised starting prices at launch. The header image illustrates a bacon burger.</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <article className="surface-card p-4 sm:p-5">
            <h3 className="text-lg font-bold">Bacon Wrangler Double</h3>
            <p className="mt-1 font-semibold text-orange-800">Started at $9.99</p>
            <p className="mt-2 leading-relaxed">Two beef patties with bacon, Monterey Jack and American cheese, crispy onions, pickles and chipotle aioli.</p>
          </article>
          <article className="surface-card p-4 sm:p-5">
            <h3 className="text-lg font-bold">Bacon Wrangler Chicken</h3>
            <p className="mt-1 font-semibold text-orange-800">Started at $7.99</p>
            <p className="mt-2 leading-relaxed">The chicken version kept the Wrangler toppings and was announced with Whatachick’n, Spicy Chicken or grilled chicken choices.</p>
          </article>
        </div>
      </section>
      <section className="mt-6 max-w-3xl" aria-labelledby="wrangler-availability">
        <h2 id="wrangler-availability" className="text-xl font-bold">How to check if it’s available now</h2>
        <p className="mt-2 leading-relaxed">Select a restaurant in the Whataburger app or ordering menu and check the current specials. For similar regular options, compare the <Link className="font-semibold text-orange-800 hover:underline" href="/menu/burgers">burger menu</Link> and <Link className="font-semibold text-orange-800 hover:underline" href="/menu/chicken">chicken menu</Link>.</p>
      </section>
      <nav className="guide-links" aria-label="Related guides">
        <a href={source}>Read the August 2026 announcement (Spanish) <Icon name="arrow" size={17} /></a>
        <Link href="/deals">See deals and seasonal specials <Icon name="arrow" size={17} /></Link>
      </nav>
    </>
  );
}
