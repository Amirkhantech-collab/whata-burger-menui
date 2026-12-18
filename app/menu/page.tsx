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
  title: "Browse Whataburger Menu Categories",
  description: "Find Whataburger burgers, breakfast, chicken, sides, shakes, desserts and kids’ meals by category or search for an item.",
});

export default function MenuHub() {
  return (
    <>
      {jsonLd(breadcrumbLd("/menu", [{ name: "Home", path: "/" }, { name: "Menu", path: "/menu" }]))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Menu" }]} />
      <h1 className="text-3xl font-extrabold tracking-tight text-charcoal md:text-4xl">Whataburger Menu</h1>
      <p className="mt-2 max-w-3xl leading-relaxed text-stone-600">
        Browse burgers, breakfast, chicken, sides, drinks, and more. Verified prices and nutrition include their source and check date.
      </p>
      <div className="mt-4">
        <SearchBox index={buildSearchIndex()} />
      </div>

      <section className="mt-7" aria-labelledby="all-cats">
        <h2 id="all-cats" className="sr-only">All menu categories</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => {
            const image = CATEGORY_IMAGES[c.slug];
            return (
              <Link key={c.slug} href={`/menu/${c.slug}`} className="group relative aspect-[16/10] overflow-hidden rounded-xl bg-gradient-to-br from-orange-900 to-stone-900 shadow-sm">
                {image && (
                  <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-300 group-hover:scale-105" />
                )}
                <span className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/20 to-transparent" aria-hidden="true" />
                <span className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <span className="block text-lg font-bold">{c.label}</span>
                  <span className="mt-1 line-clamp-2 block text-xs text-white/85 sm:text-sm">{c.blurb}</span>
                  <span className="mt-2 block text-xs font-semibold underline underline-offset-4">See menu</span>
                </span>
              </Link>
            );
          })}
          <Link href="/menu-prices" className="rounded-xl border border-orange-100 bg-white p-4 shadow-sm transition hover:border-orange-300">
            <h3 className="text-lg font-bold text-orange-800">Menu prices</h3>
            <p className="mt-1 text-sm text-stone-600">Browse verified prices and learn why they vary by location.</p>
          </Link>
          <Link href="/nutrition" className="rounded-xl border border-orange-100 bg-white p-4 shadow-sm transition hover:border-orange-300">
            <h3 className="text-lg font-bold text-orange-800">Nutrition</h3>
            <p className="mt-1 text-sm text-stone-600">Compare menu items using values verified from official sources.</p>
          </Link>
        </div>
      </section>
    </>
  );
}
