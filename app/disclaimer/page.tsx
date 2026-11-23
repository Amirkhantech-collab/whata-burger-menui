import { pageMetadata, jsonLd, breadcrumbLd } from "../../lib/seo";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata = pageMetadata({ path: "/disclaimer", title: "Disclaimer — Independent, Unofficial Whataburger Menu Guide", description: "Disclaimer: this is an independent, unofficial guide. Not affiliated with Whataburger. Verify prices, availability, nutrition, and allergens officially." });

export default function Page() {
  return (
    <>
      {jsonLd(breadcrumbLd("/disclaimer", [{ name: "Home", path: "/" }, { name: "Disclaimer", path: "/disclaimer" }]))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Disclaimer" }]} />
      <h1 className="text-3xl font-extrabold md:text-4xl">Disclaimer</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">This site is an independent guide. It is not affiliated with, endorsed by, or sponsored by Whataburger. “Whataburger”, “Whatameal”, “Whatachick’n”, and related marks belong to their owner and are used here only to identify the menu being described.</p>
      <h2 className="mt-8 text-2xl font-bold">Accuracy</h2>
      <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">Menu availability, prices, nutrition, and allergens can change and vary by location. Verify current details with the official Whataburger site, app, or your restaurant before ordering — especially for allergies or medical dietary needs. This site is not medical or dietary advice.</p>
      <h2 className="mt-8 text-2xl font-bold">No guarantees</h2>
      <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">Information is provided “as is” without guarantees of completeness or accuracy. No rankings, prices, or availability are promised.</p>
      
    </>
  );
}
