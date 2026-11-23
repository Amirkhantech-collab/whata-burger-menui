import Link from "next/link";
import Image from "next/image";
import { pageMetadata, jsonLd, breadcrumbLd } from "../../lib/seo";
import { CATEGORIES } from "../../lib/site";
import { buildSearchIndex } from "../../lib/menu/search-index";
import { CATEGORY_IMAGES } from "../../lib/menu/images";
import SearchBox from "../../components/SearchBox";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata = pageMetadata({
  path: "/menu",
  title: "Whataburger Menu — All Categories in an Independent Guide",
  description: "Browse every Whataburger menu category in one place: burgers, breakfast, chicken, sides, drinks and shakes, desserts and kids — with verified prices and nutrition where available.",
});

export default function MenuHub() {
  return (
    <>
      {jsonLd(breadcrumbLd("/menu", [{ name: "Home", path: "/" }, { name: "Menu", path: "/menu" }]))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Menu" }]} />
      <h1 className="text-3xl font-extrabold tracking-tight text-charcoal md:text-4xl">Whataburger Menu</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">
        Every category of the menu in one independent guide. Prices and nutrition are shown only when
        verified at our reference store — Whataburger #111 in Corpus Christi, TX — with the check date
        beside them. Anything not yet verified is labelled honestly instead of guessed.
      </p>
      <div className="mt-6">
        <SearchBox index={buildSearchIndex()} />
      </div>

      <section className="mt-10" aria-labelledby="all-cats">
        <h2 id="all-cats" className="sr-only">All menu categories</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => {
            const image = CATEGORY_IMAGES[c.slug];
            return (
              <Link key={c.slug} href={`/menu/${c.slug}`} className="group overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm transition hover:shadow-md">
                {image && (
                  <span className="relative block aspect-[16/8] w-full overflow-hidden">
                    <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-300 group-hover:scale-105" />
                  </span>
                )}
                <span className="block p-5">
                  <span className="text-lg font-bold text-orange-700">{c.label} →</span>
                  <span className="mt-1 block text-sm text-stone-600">{c.blurb}</span>
                </span>
              </Link>
            );
          })}
          <Link href="/menu-prices" className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm transition hover:shadow-md">
            <h3 className="text-lg font-bold text-orange-700">Menu Prices →</h3>
            <p className="mt-1 text-sm text-stone-600">How pricing works, what a Whatameal includes, and verified reference-store prices.</p>
          </Link>
          <Link href="/nutrition" className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm transition hover:shadow-md">
            <h3 className="text-lg font-bold text-orange-700">Nutrition →</h3>
            <p className="mt-1 text-sm text-stone-600">Compare verified nutrition values and learn how to check them officially.</p>
          </Link>
        </div>
      </section>

      <section className="mt-10 rounded-2xl bg-amber-50 p-6 text-sm leading-relaxed text-stone-700">
        <h2 className="font-bold text-charcoal">How to read the prices on this site</h2>
        <p className="mt-2">
          Prices vary by location, so this guide never publishes a single nationwide price. Verified prices
          are labelled with the store and date they were checked —{" "}
          <Link href="/locations" className="font-semibold text-orange-700 hover:underline">see why prices and hours vary by location</Link>{" "}
          and how we verify on the <Link href="/sources-and-methodology" className="font-semibold text-orange-700 hover:underline">Sources &amp; Methodology</Link> page.
        </p>
      </section>
    </>
  );
}
