import Link from "next/link";
import Breadcrumbs from "../../components/Breadcrumbs";
import { Icon } from "../../components/Icons";
import PageIntro from "../../components/PageIntro";
import { GUIDE_IMAGES } from "../../lib/menu/images";
import { breadcrumbLd, jsonLd, pageMetadata } from "../../lib/seo";

const buyUrl = "https://shop.whataburger.com/pages/gift-cards-1";
const helpUrl = "https://shop.whataburger.com/pages/gift-cards";
const crumbs = [{ name: "Home", path: "/" }, { name: "Gift cards", path: "/gift-cards" }];
const image = GUIDE_IMAGES.group;

export const metadata = pageMetadata({
  path: "/gift-cards",
  title: "Whataburger Gift Cards: Buy, Check Balance & Redeem",
  description: "Find official Whataburger links for digital and physical gift cards, check your balance, and see where to use restaurant gift cards or shop Whatastore merchandise.",
  image,
});

export default function GiftCardsPage() {
  return (
    <>
      {jsonLd(breadcrumbLd("/gift-cards", crumbs))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Gift cards" }]} />
      <PageIntro title="Whataburger Gift Cards" image={image}
        description="Send a digital gift card, buy a physical card, or check an existing balance through Whataburger. Restaurant gift cards cover food purchases at participating locations."
        actions={<><a href={buyUrl}><Icon name="tag" size={17} /> Buy from Whataburger</a><a href="#gift-balance"><Icon name="search" size={17} /> Check a balance</a></>} />

      <div className="mt-5 grid gap-3 md:grid-cols-3">
        <section className="surface-card p-4 sm:p-5">
          <h2 className="text-xl font-bold">Digital or physical card?</h2>
          <p className="mt-2 leading-relaxed">Digital gift cards are delivered by email. Physical cards can be purchased online or at participating Whataburger restaurants. Check the official order page for available designs and delivery options.</p>
        </section>
        <section id="gift-balance" className="surface-card surface-card--tint p-4 sm:p-5">
          <h2 className="text-xl font-bold">How to check your balance</h2>
          <p className="mt-2 leading-relaxed">Open the official gift card help page and select the link under Gift Card Balance. Enter card details only on Whataburger’s balance checker.</p>
          <a href={helpUrl} className="mt-2 inline-block font-semibold text-orange-800 hover:underline">Open official gift card help</a>
        </section>
        <section className="surface-card p-4 sm:p-5">
          <h2 className="text-xl font-bold">Use a gift card for food</h2>
          <p className="mt-2 leading-relaxed">Present the card at a participating restaurant, or add its funds to your Whataburger account to use on eligible online food orders. Whataburger’s help page explains how to add a card and where to get support.</p>
        </section>
      </div>
      <section className="mt-6 max-w-3xl" aria-labelledby="merchandise">
        <h2 id="merchandise" className="text-xl font-bold">Whataburger merchandise and gifts</h2>
        <p className="mt-2 leading-relaxed">For clothing, accessories or branded gifts, shop the <a href="https://shop.whataburger.com/" className="font-semibold text-orange-800 hover:underline">official Whatastore</a>. Use the store’s checkout options for merchandise. Restaurant gift cards apply to food purchases.</p>
      </section>
      <nav className="guide-links" aria-label="Related guides">
        <Link href="/locations">Find a restaurant <Icon name="arrow" size={17} /></Link>
        <Link href="/deals">See Whataburger deals and rewards <Icon name="arrow" size={17} /></Link>
      </nav>
    </>
  );
}
