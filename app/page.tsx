import Link from "next/link";
import Image from "next/image";
import { pageMetadata, jsonLd, breadcrumbLd, faqLd } from "../lib/seo";
import { CATEGORIES, canonical, SITE_NAME } from "../lib/site";
import { MENU_ITEMS } from "../lib/menu-data";
import { buildSearchIndex } from "../lib/menu/search-index";
import { HERO_IMAGE, CATEGORY_IMAGES } from "../lib/menu/images";
import SearchBox from "../components/SearchBox";
import MenuCard from "../components/MenuCard";
import Faq from "../components/Faq";

export const metadata = pageMetadata({
  path: "/",
  title: "Whataburger Menu with Prices & Calories",
  description: "Browse the Whataburger menu, compare verified prices and calories, and find breakfast hours in this independent guide.",
});

const FAQS = [
  { q: "Is this the official Whataburger website?", a: "No. This is an independent Whataburger menu guide, not affiliated with the company. Use the official site or app to place an order." },
  { q: "Are these Whataburger menu prices exact?", a: "Each listed price is tied to the reference store and check date shown on this site. Prices can differ at other restaurants." },
  { q: "When is Whataburger breakfast served?", a: "Reported hours are 11 PM to 11 AM, but hours vary by location. Confirm with your restaurant before you go." },
  { q: "How are nutrition values checked?", a: "Only values checked against official Whataburger sources are shown. Unverified values are labelled; see the Nutrition and Sources & Methodology pages for details." },
  { q: "How do I check allergens?", a: "Use Whataburger’s official allergen information and ask your restaurant about ingredients and cross-contact." },
];

export default function Home() {
  const featured = MENU_ITEMS.filter((i) => i.featured);
  return (
    <>
      {jsonLd({ "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, url: canonical("/") })}
      {jsonLd(breadcrumbLd("/", [{ name: "Home", path: "/" }]))}
      {jsonLd(faqLd(FAQS))}

      <section
        className="relative left-1/2 -mt-6 mb-6 flex min-h-[calc(100svh-9.5rem)] w-screen -translate-x-1/2 items-center overflow-hidden bg-stone-950 md:min-h-[calc(100svh-4rem)]"
        aria-labelledby="hero-h"
      >
        <Image
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_center] md:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-950/55 to-stone-950/10" aria-hidden="true" />
        <div className="relative mx-auto flex w-full max-w-7xl justify-start px-4 py-12 sm:px-8 md:px-10 lg:px-12">
          <div className="w-full max-w-[740px] md:w-[60%]">
          <h1 id="hero-h" className="whitespace-nowrap text-[clamp(1.125rem,4.2vw,3.2rem)] font-extrabold leading-tight tracking-tight text-white">
            Whataburger Menu Guide
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone-100 sm:text-base">
            Explore the Whataburger menu, find verified prices, and check nutrition details—all in one place.
          </p>
          <div className="mt-5 grid grid-cols-3 items-stretch gap-2 sm:max-w-xl sm:gap-3">
            <SearchBox index={buildSearchIndex()} />
            <Link href="/menu" className="flex min-h-11 items-center justify-center rounded-lg bg-orange-600 px-2 py-2 text-center text-xs font-bold text-white transition hover:bg-orange-700 sm:px-4 sm:text-sm">
              Browse menu
            </Link>
            <Link href="/menu-prices" className="flex min-h-11 items-center justify-center rounded-lg border border-white/40 bg-white/10 px-2 py-2 text-center text-xs font-bold text-white backdrop-blur transition hover:bg-white/20 sm:px-4 sm:text-sm">
              Menu prices
            </Link>
          </div>
          </div>
        </div>
      </section>

      <aside className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-lg border border-orange-100 bg-white px-4 py-3 text-xs text-stone-600 sm:text-sm" aria-label="Price reference">
        <span>Price reference: <strong className="text-charcoal">Whataburger #111, Corpus Christi, TX</strong></span>
        <span>Checked November 22, 2026 · Prices vary by location</span>
        <Link href="/sources-and-methodology" className="font-semibold text-orange-800 hover:underline">How we verify</Link>
      </aside>

      <section className="mt-8" aria-labelledby="cats">
        <div className="flex items-end justify-between gap-4">
          <h2 id="cats" className="text-xl font-bold sm:text-2xl">Browse the menu</h2>
          <Link href="/menu" className="shrink-0 text-sm font-semibold text-orange-800 hover:underline">All categories</Link>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
        </div>
      </section>

      <section className="mt-8" aria-labelledby="featured">
        <h2 id="featured" className="text-xl font-bold sm:text-2xl">Featured menu items</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((i) => <MenuCard key={i.id} item={i} />)}
        </div>
      </section>

      <nav className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-y border-orange-100 py-3 text-sm" aria-label="Helpful guides">
        <Link href="/nutrition" className="font-semibold text-orange-800 hover:underline">Nutrition guide</Link>
        <Link href="/allergens" className="font-semibold text-orange-800 hover:underline">Allergen guidance</Link>
        <Link href="/menu/breakfast" className="font-semibold text-orange-800 hover:underline">Breakfast menu &amp; hours</Link>
        <Link href="/deals" className="font-semibold text-orange-800 hover:underline">Whatadeals &amp; Rewards</Link>
      </nav>

      <section className="mt-8" aria-labelledby="faq">
        <h2 id="faq" className="text-xl font-bold sm:text-2xl">Frequently asked questions</h2>
        <div className="mt-3"><Faq faqs={FAQS} /></div>
      </section>
    </>
  );
}
