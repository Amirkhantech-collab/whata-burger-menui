import Link from "next/link";
import Breadcrumbs from "../../components/Breadcrumbs";
import { Icon } from "../../components/Icons";
import PageIntro from "../../components/PageIntro";
import { CATEGORY_IMAGES } from "../../lib/menu/images";
import { buildPriceRows } from "../../lib/menu/price-table";
import { breadcrumbLd, jsonLd, pageMetadata } from "../../lib/seo";

const crumbs = [{ name: "Home", path: "/" }, { name: "Whatameals", path: "/whatameals" }];
const image = CATEGORY_IMAGES.chicken;
const sampleKeys = ["whataburger:default", "fries:medium", "soft-drink:sprite:sprite-medium"];

export const metadata = pageMetadata({
  path: "/whatameals",
  title: "Whataburger Whatameals: Combos, Sizes & Prices",
  description: "Find out what comes in a Whatameal, how Jr. and Kids sizes differ, and how to compare a local combo price with the same items ordered separately.",
  image,
});

export default function WhatamealsPage() {
  const prices = buildPriceRows();
  const example = sampleKeys.flatMap(key => prices.filter(row => row.key === key));
  const total = example.reduce((cents, row) => cents + Math.round(row.priceUsd * 100), 0);

  return (
    <>
      {jsonLd(breadcrumbLd("/whatameals", crumbs))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Whatameals" }]} />
      <PageIntro title="Whataburger Whatameals" image={image}
        description="A Whatameal pairs an entrée with a side and a drink. Choose your restaurant and compare its combo price with the same entrée, side and drink ordered separately."
        actions={<><a href="#meal-types"><Icon name="menu" size={17} /> Compare meal types</a><Link href="/meal-calculator"><Icon name="calculator" size={17} /> Calculate item prices</Link></>} />

      <section id="meal-types" className="mt-5" aria-labelledby="meal-types-heading">
        <h2 id="meal-types-heading" className="text-xl font-bold">What comes in a regular, Jr. or Kids Whatameal?</h2>
        <dl className="mt-3 grid gap-3 md:grid-cols-3">
          <div className="surface-card p-4">
            <dt className="font-bold">Regular Whatameal</dt>
            <dd className="mt-1 text-sm leading-relaxed">Start with a burger or chicken entrée. Whataburger’s published menu shows medium fries and a drink as a common pairing. Confirm the choices shown for your entrée and location.</dd>
            <dd className="mt-2 text-sm"><a href="https://stories.whataburger.com/download/1207192/wat-22173-q3-2022-togomenu-sweetspicy-final.pdf#page=2" className="font-semibold text-orange-800 hover:underline">See Whataburger’s published menu</a></dd>
          </div>
          <div className="surface-card p-4">
            <dt className="font-bold">Jr. Whatameal</dt>
            <dd className="mt-1 text-sm leading-relaxed">Whataburger’s August 2026 update said All-Time Favorite and limited-time Jr. meals come with small fries and a small drink. Check your store for the specific sandwich and upgrade price.</dd>
            <dd className="mt-2 text-sm"><Link href="/deals#value-menu" className="font-semibold text-orange-800 hover:underline">See the More for $4 launch terms</Link></dd>
          </div>
          <div className="surface-card p-4">
            <dt className="font-bold">Kids Whatameal</dt>
            <dd className="mt-1 text-sm leading-relaxed">The announced kids’ lineup includes a child-size entrée, small fries or applesauce, a kids’ drink and a treat.</dd>
            <dd className="mt-2 text-sm"><Link href="/menu/kids" className="font-semibold text-orange-800 hover:underline">See kids’ entrée choices</Link></dd>
          </div>
        </dl>
      </section>

      {example.length === sampleKeys.length && (
        <section className="mt-6 surface-card surface-card--tint p-4 sm:p-5" aria-labelledby="meal-price-heading">
          <h2 id="meal-price-heading" className="text-xl font-bold">What does the same order cost as individual items?</h2>
          <p className="mt-2 text-sm">This example uses dated individual prices from Store #111 in Corpus Christi, TX. Compare it with the Whatameal price in your restaurant’s ordering screen before taxes and fees.</p>
          <dl className="my-3 max-w-xl text-sm">
            {example.map(row => (
              <div key={row.key} className="flex justify-between gap-4 border-b border-orange-200 py-2">
                <dt><Link href={row.href} className="font-semibold text-orange-800 hover:underline">{row.variantName ?? row.productName}</Link><span className="block text-xs text-stone-700">{row.configurationLabel} · <time dateTime={row.verifiedOn}>{row.verifiedOn}</time></span></dt>
                <dd className="font-semibold tabular-nums">${row.priceUsd.toFixed(2)}</dd>
              </div>
            ))}
            <div className="flex justify-between gap-4 pt-2 font-bold"><dt>Individual-item subtotal</dt><dd className="tabular-nums">${(total / 100).toFixed(2)}</dd></div>
          </dl>
          <Link href="/meal-calculator?item=whataburger%3Adefault" className="font-semibold text-orange-800 hover:underline">Start an estimate with the original Whataburger</Link>
        </section>
      )}
      <nav className="guide-links" aria-label="Related guides">
        <Link href="/menu/breakfast">Breakfast menu and hours <Icon name="arrow" size={17} /></Link>
        <Link href="/group-ordering">Order for a group <Icon name="arrow" size={17} /></Link>
        <a href="https://whataburger.com/menu">See local combos <Icon name="arrow" size={17} /></a>
      </nav>
    </>
  );
}
