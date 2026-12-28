import Link from "next/link";
import Breadcrumbs from "../../components/Breadcrumbs";
import { Icon } from "../../components/Icons";
import PageIntro from "../../components/PageIntro";
import { CATEGORY_IMAGES } from "../../lib/menu/images";
import { breadcrumbLd, jsonLd, pageMetadata } from "../../lib/seo";

const image = CATEGORY_IMAGES.kids;
const source = "https://stories.whataburger.com/kids-whatameal-refresh/";
const crumbs = [{ name: "Home", path: "/" }, { name: "Kids Whatameal refresh", path: "/kids-whatameal-2026" }];

export const metadata = pageMetadata({
  path: "/kids-whatameal-2026",
  title: "Whataburger Kids Whatameal 2026: New Box, Toys & Stickers",
  description: "See what changed in the May 2026 Kids Whatameal refresh, including activity boxes and the first sticker pack release. Check the kids’ menu for meal choices.",
  image,
});

export default function KidsRefreshPage() {
  return (
    <>
      {jsonLd(breadcrumbLd("/kids-whatameal-2026", crumbs))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Kids Whatameal refresh" }]} />
      <PageIntro title="Whataburger Kids Whatameal 2026 Refresh" image={image}
        description="On May 5, 2026, Whataburger introduced an activity box and a surprise with Kids Whatameals. The first release was a sticker pack, with five designs in the collection."
        actions={<Link href="/menu/kids"><Icon name="menu" size={17} /> Browse Kids Whatameals</Link>} />
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <section className="surface-card p-4 sm:p-5">
          <h2 className="text-xl font-bold">What changed with the box?</h2>
          <p className="mt-2 leading-relaxed">The redesigned packaging included activities such as games and mazes. Whataburger announced a surprise gift or toy with the meal and said it planned to release different gifts throughout the year.</p>
        </section>
        <section className="surface-card surface-card--tint p-4 sm:p-5">
          <h2 className="text-xl font-bold">Can you still get the sticker pack?</h2>
          <p className="mt-2 leading-relaxed">The stickers were the first announced gift. Ask your restaurant which surprise it is distributing before you order, especially if you’re looking for a specific pack or toy.</p>
        </section>
      </div>
      <section className="mt-6 max-w-3xl" aria-labelledby="what-stayed">
        <h2 id="what-stayed" className="text-xl font-bold">Which meals stayed on the kids’ menu?</h2>
        <p className="mt-2 leading-relaxed">The launch kept the Justaburger, grilled cheese, two chicken strips and four chicken bites as entrée options. It also described a side of small fries or applesauce, a drink and a treat. The <Link href="/menu/kids" className="font-semibold text-orange-800 hover:underline">kids’ menu guide</Link> lists the announced price range and where to check local selections.</p>
      </section>
      <nav className="guide-links" aria-label="Related guides">
        <a href={source}>Read Whataburger’s original announcement <Icon name="arrow" size={17} /></a>
        <Link href="/locations">Find your Whataburger <Icon name="arrow" size={17} /></Link>
      </nav>
    </>
  );
}
