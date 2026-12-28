import Link from "next/link";
import { pageMetadata, jsonLd, breadcrumbLd, faqLd } from "../../lib/seo";
import { buildPriceRows } from "../../lib/menu/price-table";
import { FAMILY_IMAGES, PRODUCT_IMAGES } from "../../lib/menu/images";
import Breadcrumbs from "../../components/Breadcrumbs";
import Faq from "../../components/Faq";
import MealCalculator from "../../components/MealCalculator";
import PageIntro from "../../components/PageIntro";
import { Icon } from "../../components/Icons";
import { CATEGORY_IMAGES } from "../../lib/menu/images";

export const metadata = pageMetadata({
  path: "/meal-calculator",
  image: CATEGORY_IMAGES.chicken,
  title: "Whataburger Meal Calculator – Prices, Calories & Macros",
  description: "Build a Whataburger meal by item, size and quantity. Estimate the pre-tax cost and add calories, protein, carbs, fat and sodium using dated Corpus Christi prices.",
});

const questions = [
  { q: "Does the total include a Whatameal discount?", a: "The calculator adds individual items at their listed prices. To compare a bundle, select the same entrée, side and drink in the official app and check the offered meal price before tax." },
  { q: "Why are some nutrition totals unavailable?", a: "If any selected serving lacks a verified full nutrition panel, we leave the affected totals blank. A missing value could change the whole meal total. Remove the marked item to see the totals for the rest." },
  { q: "Can I include custom toppings or sauces?", a: "Each option uses the listed build and serving size. Only dips and toppings included in that build count toward the total. Check your customized order with the restaurant." },
];

const quickPicks = ["whataburger:default", "fries:medium", "soft-drink:sprite:sprite-medium", "patty-melt:default", "fries:small"];

export default function CalculatorPage() {
  const options = buildPriceRows().map(({ key, productId, productName, variantName, configurationLabel,
    priceUsd, calories, protein, carbs, fat, sodium, categoryLabel, terms, limitedTime }) => ({
      key, name: variantName || productName,
      size: configurationLabel.replace(/^Default build$|^Fixed single$/, "Standard").replace(/^Default build \((.+)\)$/, "$1"),
      image: (PRODUCT_IMAGES[productId] ?? FAMILY_IMAGES[productId]).src,
      priceUsd, calories, protein, carbs, fat, sodium, categoryLabel, terms, limitedTime,
    }));
  const order = (key: string) => quickPicks.includes(key) ? quickPicks.indexOf(key) : quickPicks.length;
  options.sort((a, b) => order(a.key) - order(b.key));
  return (
    <>
      {jsonLd(breadcrumbLd("/meal-calculator", [{ name: "Home", path: "/" }, { name: "Meal calculator", path: "/meal-calculator" }]))}
      {jsonLd(faqLd(questions))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Meal calculator" }]} />
      <PageIntro title="Whataburger Meal Calculator" image={CATEGORY_IMAGES.chicken}
        description="Choose an entrée, side and drink to estimate the total price and calories. Adjust the size or quantity to compare orders." />
      <p className="reference-line"><Icon name="pin" size={16} /> Store #111 · Corpus Christi, TX · November 22, 2026. Prices and availability vary by restaurant.</p>
      <MealCalculator options={options} />
      <nav className="guide-links" aria-label="Related guides">
        <Link href="/menu-prices">Print menu prices →</Link>
        <Link href="/nutrition">Compare nutrition →</Link>
        <Link href="/allergens">Check allergens →</Link>
      </nav>
      <section className="mt-10" aria-labelledby="faq">
        <div className="section-top"><h2 id="faq">Calculator questions</h2></div>
        <Faq faqs={questions} />
      </section>
    </>
  );
}
