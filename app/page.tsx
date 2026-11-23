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
  title: "Whataburger Menu Guide — Burgers, Breakfast, Chicken, Sides & Drinks",
  description: "Browse the Whataburger menu by category with an independent guide: burgers, breakfast, chicken, sides, drinks and shakes, plus honest pricing and nutrition guidance. Not official.",
});

const FAQS = [
  { q: "Is this the official Whataburger website?", a: "No. This is an independent guide. It is not affiliated with, endorsed by, or sponsored by Whataburger. For ordering, use the official Whataburger site or app." },
  { q: "Are the prices on this site exact?", a: "Prices shown here were verified at one reference store — Whataburger #111 in Corpus Christi, TX — on the date printed beside each price. Prices vary by location, so your store may charge differently; this guide never publishes a single nationwide price as if it applied everywhere." },
  { q: "Where do the nutrition values come from?", a: "Each value shown was read from the official Whataburger nutrition information for our reference store and carries its check date. Values that have not been verified that way are withheld and labelled as awaiting verification rather than guessed — third-party sites publish conflicting figures for the same items." },
  { q: "When is breakfast served?", a: "Breakfast is reported as served daily from 11 PM to 11 AM. Hours can vary by location, so verify with your restaurant before you go." },
  { q: "How do I check allergens?", a: "Use the official Whataburger allergen tool and confirm with your restaurant, especially for cross-contact. See the Allergens page for what to ask." },
];

export default function Home() {
  const featured = MENU_ITEMS.filter((i) => i.featured);
  return (
    <>
      {jsonLd({ "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, url: canonical("/") })}
      {jsonLd(breadcrumbLd("/", [{ name: "Home", path: "/" }]))}
      {jsonLd(faqLd(FAQS))}

      {/* Photographic hero. The photograph is an AI-generated illustration
          created for this guide — not an official Whataburger photo. */}
      <section className="relative overflow-hidden rounded-3xl bg-stone-950 shadow-md md:flex md:min-h-[560px] md:items-center" aria-labelledby="hero-h">
        <Image
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          fill
          priority
          sizes="(min-width: 1152px) 1152px, 100vw"
          className="object-cover object-[72%_center] opacity-90 md:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-950/60 to-stone-950/10" aria-hidden="true" />
        <div className="relative px-6 py-12 md:px-10 md:py-16">
          <p className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-amber-200 ring-1 ring-white/25 backdrop-blur">
            Independent menu guide — not the official site
          </p>
          <h1 id="hero-h" className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">
            Whataburger Menu Guide
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-stone-200">
            Browse burgers, breakfast, chicken, sides, and drinks — with prices and nutrition
            verified at a named reference store, each with its check date. If a value isn&apos;t
            verified, this guide says so instead of guessing.
          </p>
          <div className="mt-7 max-w-xl rounded-2xl bg-white p-3 shadow-lg">
            <SearchBox index={buildSearchIndex()} />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/menu" className="rounded-full bg-orange-700 px-6 py-3 text-sm font-bold text-white shadow hover:bg-orange-800">
              Explore the full menu →
            </Link>
            <Link href="/menu-prices" className="rounded-full bg-white/10 px-6 py-3 text-sm font-bold text-white ring-1 ring-white/40 backdrop-blur hover:bg-white/20">
              See verified prices
            </Link>
          </div>
          <p className="mt-5 max-w-xl text-sm text-stone-300">
            Prices vary by location. Nutrition values appear only when verified from an official
            source. Hero photograph is an illustration generated for this guide.
          </p>
        </div>
      </section>

      <section className="mt-8 rounded-2xl bg-amber-50 p-6 text-sm leading-relaxed text-stone-700" aria-labelledby="ref-store-home">
        <h2 id="ref-store-home" className="font-bold text-charcoal">Reference store &amp; pricing disclosure</h2>
        <p className="mt-2 max-w-3xl">
          Verified prices and nutrition on this site come from <strong>Whataburger #111, 1521 Airline Rd, Corpus Christi, TX</strong>,
          last fully checked on <strong>November 22, 2026</strong> in the official online menu. They are one store&apos;s
          figures on one date — useful as a sourced reference, not a promise about any other location.{" "}
          <Link href="/locations" className="font-semibold text-orange-700 hover:underline">Why prices &amp; hours vary by store →</Link>{" "}
          · <Link href="/sources-and-methodology" className="font-semibold text-orange-700 hover:underline">How we verify →</Link>
        </p>
      </section>

      <section className="mt-12" aria-labelledby="cats">
        <h2 id="cats" className="text-2xl font-bold">Browse by category</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
            <p className="mt-1 text-sm text-stone-600">How pricing works, what a Whatameal includes, and why exact prices vary.</p>
          </Link>
        </div>
      </section>

      <section className="mt-12" aria-labelledby="featured">
        <h2 id="featured" className="text-2xl font-bold">Featured verified menu items</h2>
        <p className="mt-1 text-sm text-stone-600">A small useful starting set, each verified at our reference store — not a measured sales ranking.</p>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((i) => <MenuCard key={i.id} item={i} />)}
        </div>
      </section>

      <section className="mt-12" aria-labelledby="breakfast">
        <div className="grid overflow-hidden rounded-3xl border border-orange-100 bg-surface shadow-sm md:grid-cols-2">
          <div className="relative min-h-64">
            <Image
              src={CATEGORY_IMAGES.breakfast.src}
              alt={CATEGORY_IMAGES.breakfast.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="p-6 md:p-8">
            <h2 id="breakfast" className="text-2xl font-bold text-charcoal">Breakfast at Whataburger</h2>
            <p className="mt-3 leading-relaxed text-secondary">
              Breakfast is a separate menu window from the all-day menu — biscuits, taquitos,
              platters, pancakes and breakfast sandwiches, including the Breakfast on a Bun,
              Honey Butter Chicken Biscuit and Taquito with Cheese already covered in this guide.
            </p>
            <p className="mt-3 leading-relaxed text-secondary">
              It is reported as served daily from 11 PM to 11 AM, but hours vary by location —
              always verify with your restaurant before you go, especially for late-night visits.
            </p>
            <dl className="mt-5 space-y-3 rounded-2xl bg-cream p-5 text-sm">
              <div>
                <dt className="font-semibold text-charcoal">Reported hours</dt>
                <dd className="mt-0.5 text-secondary">11 PM – 11 AM daily (reported — verify with your location)</dd>
              </div>
              <div>
                <dt className="font-semibold text-charcoal">Start with</dt>
                <dd className="mt-0.5 text-secondary">Biscuits, taquitos, platters, pancakes and breakfast sandwiches</dd>
              </div>
              <div>
                <dt className="font-semibold text-charcoal">Prices &amp; nutrition</dt>
                <dd className="mt-0.5 text-secondary">Prices vary by location; nutrition is shown only when verified</dd>
              </div>
            </dl>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/menu/breakfast" className="inline-block rounded-full bg-orange-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-800">Explore the breakfast menu →</Link>
              <Link href="/allergens" className="inline-block rounded-full border border-orange-200 px-5 py-2.5 text-sm font-semibold text-orange-700 hover:bg-orange-50">Allergen guidance →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-12" aria-labelledby="verify">
        <h2 id="verify" className="text-2xl font-bold">How menu information is verified here</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-widest text-orange-700">Step 1</p>
            <h3 className="mt-2 font-bold text-charcoal">Read at the official source</h3>
            <p className="mt-1 text-sm leading-relaxed text-stone-600">Every price and nutrition value is read from the official Whataburger menu for one named reference store — never copied from other menu sites, which routinely disagree with each other.</p>
          </div>
          <div className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-widest text-orange-700">Step 2</p>
            <h3 className="mt-2 font-bold text-charcoal">Recorded field by field</h3>
            <p className="mt-1 text-sm leading-relaxed text-stone-600">Price, calories, allergens and ingredients are each verified separately, with the check date stored beside them. A verified price never drags unverified nutrition along with it.</p>
          </div>
          <div className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-widest text-orange-700">Step 3</p>
            <h3 className="mt-2 font-bold text-charcoal">Withheld when unverified</h3>
            <p className="mt-1 text-sm leading-relaxed text-stone-600">Anything that hasn&apos;t been checked that way is labelled “not yet verified” and left blank — no estimates, no borrowed figures, no filler.</p>
          </div>
        </div>
        <p className="mt-4 text-sm">
          <Link href="/sources-and-methodology" className="font-semibold text-orange-700 hover:underline">Read the full Sources &amp; Methodology →</Link>
        </p>
      </section>

      <section className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-orange-100 bg-white p-6">
          <h2 className="text-xl font-bold">Menu price overview</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">This guide publishes prices verified at its reference store (Whataburger #111, Corpus Christi, TX) with their check dates — never a nationwide price list, because prices vary by location. A Whatameal generally pairs a main item with fries and a drink; size, add-ons, delivery, and tax change the total.</p>
          <Link href="/menu-prices" className="mt-3 inline-block font-semibold text-orange-700 hover:underline">Read the pricing guide →</Link>
        </div>
        <div className="rounded-2xl border border-orange-100 bg-white p-6">
          <h2 className="text-xl font-bold">Nutrition &amp; calories</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">Compare up to 3 items and learn how to verify nutrition from official sources. Values are shown only when verified — otherwise the tool honestly says “Awaiting verification”.</p>
          <Link href="/nutrition" className="mt-3 inline-block font-semibold text-orange-700 hover:underline">Compare nutrition →</Link>
        </div>
      </section>

      <section className="mt-12 rounded-2xl border border-orange-100 bg-white p-6">
        <h2 className="text-xl font-bold">Ordering guidance</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-stone-600">
          <li>Decide the category first (burger, chicken, breakfast, side, drink), then compare builds within it.</li>
          <li>Check breakfast hours with your location — the reported window is 11 PM to 11 AM.</li>
          <li>Confirm the total in the official app or in-store before ordering; prices and availability vary.</li>
          <li>For allergens, use the official allergen tool and ask the restaurant about preparation and cross-contact.</li>
        </ul>
      </section>

      <section className="mt-12" aria-labelledby="faq">
        <h2 id="faq" className="text-2xl font-bold">Frequently asked questions</h2>
        <div className="mt-4"><Faq faqs={FAQS} /></div>
      </section>

      <section className="mt-12 rounded-2xl bg-amber-50 p-6 text-sm leading-relaxed text-stone-700">
        <h2 className="font-bold">Disclaimer</h2>
        <p className="mt-2">Independent, unofficial guide. Not affiliated with Whataburger. Menu availability, prices, and nutrition can change. Verify current details with the official Whataburger site, app, or your restaurant. See the full <Link href="/disclaimer" className="font-semibold text-orange-700 hover:underline">Disclaimer</Link> and <Link href="/sources-and-methodology" className="font-semibold text-orange-700 hover:underline">Sources &amp; Methodology</Link>.</p>
      </section>
    </>
  );
}
