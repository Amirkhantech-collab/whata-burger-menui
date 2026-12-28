import Link from "next/link";
import Image from "next/image";
import { pageMetadata, jsonLd, faqLd } from "../lib/seo";
import { canonical, SITE_NAME } from "../lib/site";
import { buildPriceRows } from "../lib/menu/price-table";
import { CATEGORY_IMAGES, FAMILY_IMAGES, HERO_IMAGE, PRODUCT_IMAGES } from "../lib/menu/images";
import { Icon } from "../components/Icons";
import HomeMenu from "../components/HomeMenu";
import QuickMealCalculator from "../components/QuickMealCalculator";
import Faq from "../components/Faq";

export const metadata = pageMetadata({
  path: "/",
  title: "Whataburger Menu with Prices & Calories",
  description: "Browse Whataburger burgers, breakfast, Whatameals and shakes. Compare prices and calories, print the price list, and check local hours and deals.",
});

const FAQS = [
  { q: "Is this the official Whataburger website?", a: "No. This independent menu guide has no affiliation with Whataburger. To place an order, use the official website or app." },
  { q: "How do I find the Whataburger menu and prices near me?", a: "Use the restaurant finder to search by city or ZIP code. Select a store and open its ordering menu. The prices in this guide were checked at Store #111 in Corpus Christi, Texas. Your store’s prices and fees may differ." },
  { q: "What time does Whataburger stop serving breakfast?", a: "The usual breakfast window runs from 11 p.m. to 11 a.m. local time. Check your location before heading out for a taquito, Breakfast on a Bun or Honey Butter Chicken Biscuit." },
  { q: "Where do the calorie counts come from?", a: "We use the nutrition information in Whataburger’s menu. Each item page lists the serving options, source and date checked." },
  { q: "How can I estimate the price of a whole meal?", a: "Use the meal calculator to select an entrée, side and drink by size. It adds the individual prices before taxes and fees. Check the official ordering menu for bundle discounts." },
  { q: "Can I save the Whataburger menu with prices as a PDF?", a: "Open Menu Prices, choose a category or filter by price and calories, then select Print / Save PDF. Choose Save as PDF in your browser to keep the matching menu items, sizes, prices and check dates." },
  { q: "What’s included in a Kids Whatameal?", a: "Whataburger’s 2026 kids’ menu announcement lists an entrée, fries or applesauce, a drink, a treat and a surprise gift. Check your restaurant for the current choices." },
  { q: "How do I check allergens?", a: "Consult Whataburger’s official allergen information and ask your restaurant about ingredients and cross-contact before ordering." },
];

export default function Home() {
  const rows = buildPriceRows();
  const options = rows.map(row => ({
    key: row.key, name: row.variantName ?? row.productName,
    size: row.configurationLabel.replace(/^Default build$|^Fixed single$/, "Standard").replace(/^Default build \((.+)\)$/, "$1"),
    categoryLabel: row.categoryLabel, limitedTime: row.limitedTime, priceUsd: row.priceUsd,
    calories: row.calories, protein: row.protein, carbs: row.carbs, fat: row.fat, sodium: row.sodium,
  }));
  return (
    <>
      {jsonLd({ "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, url: canonical("/") })}
      {jsonLd(faqLd(FAQS))}
      <section className="catalog-intro photo-hero" aria-labelledby="home-title">
        <div className="catalog-backdrop photo-hero-media">
          <Image src={HERO_IMAGE.src} alt="" fill preload sizes="100vw" />
        </div>
        <div className="photo-hero-copy site-width">
          <h1 id="home-title">Whataburger Menu with Prices &amp; Calories</h1>
          <p>Compare menu prices for the original Whataburger, Patty Melt, breakfast taquitos, chicken strips, fries and shakes. Add an entrée, side and drink to see the calories, protein and estimated cost of your order. Check your restaurant for local prices, breakfast hours and deals.</p>
          <div className="catalog-intro-actions">
            <a href="#categories" className="action-primary">Browse the menu <Icon name="arrow" size={17} /></a>
            <Link prefetch={false} href="/menu-prices#price-table-heading"><Icon name="print" size={18} /> Print or save prices as PDF</Link>
          </div>
        </div>
      </section>

      <section id="nutrition-calculator" className="surface-card quick-meal" aria-labelledby="quick-meal-title">
        <h2 id="quick-meal-title"><Icon name="calculator" size={24} /> Whataburger Nutrition Calculator</h2>
        <p>Choose each item and serving size to add up calories, protein, carbs, fat, sodium and individual prices.</p>
        <QuickMealCalculator options={options} />
      </section>

      <HomeMenu prices={rows} />

      <section className="mt-7" aria-labelledby="ordering-articles">
        <h2 id="ordering-articles" className="text-xl font-bold">What to order at Whataburger</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Link href="/first-order" className="surface-card card-link guide-card guide-card--photo">
            <Image src={PRODUCT_IMAGES.whataburger.src} alt="" width={100} height={87} sizes="(min-width: 1430px) 100px, (min-width: 915px) 7vw, 64px" />
            <span>
              <strong>Ordering at Whataburger for the first time</strong>
              <small>Compare the original burger, Patty Melt and chicken sandwich.</small>
            </span>
            <span className="card-arrow"><Icon name="arrow" size={16} /></span>
          </Link>
          <Link href="/shakes-and-malts" className="surface-card card-link guide-card guide-card--photo">
            <Image src={FAMILY_IMAGES.shakes.src} alt="" width={100} height={87} sizes="(min-width: 1430px) 100px, (min-width: 915px) 7vw, 64px" />
            <span>
              <strong>Whataburger shakes and malts</strong>
              <small>Compare vanilla, chocolate and strawberry by size, price and calories.</small>
            </span>
            <span className="card-arrow"><Icon name="arrow" size={16} /></span>
          </Link>
          <Link href="/menu/breakfast" className="surface-card card-link guide-card guide-card--photo">
            <Image src={CATEGORY_IMAGES.breakfast.src} alt="" width={100} height={87} sizes="(min-width: 1430px) 100px, (min-width: 915px) 7vw, 64px" />
            <span>
              <strong>Whataburger breakfast menu and hours</strong>
              <small>Check breakfast times and compare biscuits, taquitos and Breakfast on a Bun.</small>
            </span>
            <span className="card-arrow"><Icon name="arrow" size={16} /></span>
          </Link>
          <Link href="/whatameals" className="surface-card card-link guide-card guide-card--photo">
            <Image src={CATEGORY_IMAGES.kids.src} alt="" width={100} height={87} sizes="(min-width: 1430px) 100px, (min-width: 915px) 7vw, 64px" />
            <span>
              <strong>Whatameal combos and kids’ meals</strong>
              <small>See what comes with regular, Jr. and Kids Whatameals before comparing combo prices.</small>
            </span>
            <span className="card-arrow"><Icon name="arrow" size={16} /></span>
          </Link>
        </div>
      </section>

      <nav className="guide-links" aria-label="Helpful guides">
        <Link prefetch={false} href="/locations"><Icon name="pin" size={18} /> Find a Whataburger near you</Link>
        <Link prefetch={false} href="/allergens"><Icon name="info" size={18} /> Menu allergen guide</Link>
        <Link prefetch={false} href="/deals"><Icon name="tag" size={18} /> Whataburger deals &amp; app rewards</Link>
        <Link prefetch={false} href="/secret-menu"><Icon name="menu" size={18} /> Secret menu &amp; custom orders</Link>
      </nav>

      <section className="mt-8" aria-labelledby="faq">
        <div className="section-top"><h2 id="faq">Frequently asked questions</h2></div>
        <Faq faqs={FAQS} />
      </section>
    </>
  );
}
