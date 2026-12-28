import Link from "next/link";
import { pageMetadata, jsonLd, breadcrumbLd, faqLd } from "../../lib/seo";
import Breadcrumbs from "../../components/Breadcrumbs";
import PageIntro from "../../components/PageIntro";
import { Icon } from "../../components/Icons";
import { PRODUCT_IMAGES } from "../../lib/menu/images";

export const metadata = pageMetadata({
  path: "/deals",
  image: PRODUCT_IMAGES.jr,
  title: "Whataburger Deals, Specials & App Rewards",
  description:
    "Check local Whataburger deals and Rewards offers. See More for $4 launch terms, A.1. Thick & Hearty starting prices and how to verify a coupon.",
});

const FAQS = [
  {
    q: "Where can I see Whataburger deals today?",
    a: "Sign in to the Whataburger app and select your restaurant. Check your Rewards offers and the local Whatadeals menu. Confirm the date, location and ordering method for any deal before checkout.",
  },
  {
    q: "How do I check a Whataburger coupon or promo code?",
    a: "Read the original offer’s expiration date, eligible items and how it must be redeemed. A printed coupon, a promo code and an app reward can have different terms. Check that the discount appears in your order total before paying.",
  },
  {
    q: "Does Whataburger have a daily Happy Hour?",
    a: "We could not verify a chainwide daily Happy Hour. Use the dates and hours shown for the specific offer in your Whataburger account.",
  },
  {
    q: "Can I use a coupon with Whataburger Rewards?",
    a: "Check the coupon’s terms for any limits on combining it with a Rewards redemption. Review the discount in your order total before paying.",
  },
];

export default function DealsPage() {
  return (
    <>
      {jsonLd(
        breadcrumbLd("/deals", [
          { name: "Home", path: "/" },
          { name: "Deals & Offers", path: "/deals" },
        ]),
      )}
      {jsonLd(faqLd(FAQS))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Deals & Offers" }]} />
      <PageIntro title="Whataburger Deals & Specials" image={PRODUCT_IMAGES.jr} tone="dark"
        description="Find announced Whatadeals, limited-time menu specials and the Rewards sign-up offer. Select your restaurant in the Whataburger app to check today’s deals and your account offers."
        actions={<>
          <a href="#value-menu"><Icon name="tag" size={17} /> Whatadeals</a>
          <a href="#official-sources"><Icon name="info" size={17} /> App rewards</a>
        </>} />

      <aside
        className="reference-line"
        aria-label="Offer verification note"
      >
        <Icon name="clock" size={16} />
        <span>Offer sources reviewed December 29, 2026. Confirm availability with your restaurant.</span>
      </aside>

      <section id="a1" className="mt-5" aria-labelledby="a1-title">
        <h2 id="a1-title" className="text-2xl font-bold">A.1. Thick &amp; Hearty Burger and toffee specials</h2>
        <p className="mt-2 max-w-3xl text-stone-600">
          Whataburger announced a limited run starting <strong>December 29, 2026</strong>.
          These are advertised starting prices. Check your restaurant for participation and local prices.
        </p>
        <dl className="offer-grid">
          {[
            ["A.1. Burger", "$9.99"], ["A.1. Jr. Burger", "$7.99"],
            ["A.1. Chicken Sandwich", "$7.99"], ["A.1. Jr. Chicken Sandwich", "$6.00"],
            ["A.1. Burger Wrap", "$4.00"], ["A.1. Fries", "$4.59"],
            ["Brown Butter Toffee Shake", "$3.99"], ["Toffee Iced Coffee · 16 oz", "$2.99"],
            ["Toffee Iced Coffee · 20 oz", "$3.49"],
          ].map(([name, price]) => <div key={name} className="surface-card"><dt>{name}</dt><dd>From {price}</dd></div>)}
        </dl>
        <a className="font-semibold text-orange-800 hover:underline" href="https://stories.whataburger.com/return-of-the-a1-thick-hearty-burger/">See Whataburger’s launch announcement ↗</a>
      </section>

      <section className="mt-6" aria-labelledby="official-sources">
        <h2 id="official-sources" className="flex items-center gap-2 text-xl font-bold text-charcoal">
          <Icon name="pin" />
          Where to check local Whataburger deals and app rewards
        </h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <article className="surface-card p-5">
            <h3 className="flex items-center gap-3 text-lg font-bold"><span className="card-icon"><Icon name="tag" size={18} /></span>Free burger with Whataburger Rewards sign-up</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              Whataburger advertises a free Whataburger for new Rewards members.
              Create an account through the app and check the reward for its
              expiration date and redemption instructions.
            </p>
            <a
              href="https://whataburger.com/benefits"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block font-semibold text-orange-800 hover:underline"
            >
              Open official benefits and Rewards
            </a>
            <a
              href="https://stories.whataburger.com/press-kit"
              className="mt-2 block text-sm font-semibold text-orange-800 hover:underline"
            >
              See Whataburger’s sign-up offer details
            </a>
          </article>
          <article className="surface-card p-5">
            <h3 className="flex items-center gap-3 text-lg font-bold"><span className="card-icon"><Icon name="book" size={18} /></span>Official announcements</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              The newsroom publishes limited-time promotions and seasonal menu
              launches. Use the announcement to check the dates and terms, then
              look up the offer at your selected restaurant.
            </p>
            <a
              href="https://stories.whataburger.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block font-semibold text-orange-800 hover:underline"
            >
              Browse Whataburger Stories
            </a>
          </article>
        </div>
      </section>

      <section className="mt-6 surface-card p-4" aria-labelledby="offer-checklist">
        <h2 id="offer-checklist" className="text-xl font-bold text-charcoal">
          What to check before using a coupon or app offer
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-stone-600">
          <li>Start and end dates, plus any time-of-day limits.</li>
          <li>Eligible items, minimum purchase, and redemption limits.</li>
          <li>Participating restaurant and eligible order channel.</li>
          <li>Whether you need to sign in, claim, or apply the offer first.</li>
          <li>Whether the offer can be combined with a Rewards redemption or another promotion.</li>
        </ul>
      </section>

      <section className="mt-6 surface-card surface-card--tint p-4 sm:p-5" aria-labelledby="value-menu">
        <h2 id="value-menu" className="flex items-center gap-2 text-xl font-bold text-charcoal">
          <Icon name="tag" />
          Whatadeals and the More for $4 menu
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-stone-700">
          Whataburger announced four $4 entrées on August 18, 2026, with the
          option to add small fries and a drink for $3 more at launch.
          Select a restaurant to check which items and prices it offers today.
        </p>
        <ul className="mt-3 grid list-disc gap-x-6 gap-y-1 pl-5 text-sm text-stone-700 sm:grid-cols-2">
          <li>Bacon &amp; Cheese Whataburger Jr.</li>
          <li>Patty Melt Jr.</li>
          <li>Honey BBQ Chicken Strip Sandwich Jr.</li>
          <li>Buffalo Ranch Chicken Strip Sandwich Jr.</li>
        </ul>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          <a
            href="https://stories.whataburger.com/value-more-for-4/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-orange-800 hover:underline"
          >
            Read the More for $4 announcement
          </a>
          <a href="https://whataburger.com/menu" className="font-semibold text-orange-800 hover:underline">
            Check your restaurant’s menu
          </a>
        </p>
      </section>

      <section className="mt-8" aria-labelledby="deals-faq">
        <h2 id="deals-faq" className="text-xl font-bold text-charcoal">
          Whataburger deals FAQ
        </h2>
        <div className="mt-3 space-y-4">
          {FAQS.map(({ q, a }) => (
            <article key={q}>
              <h3 className="font-semibold text-charcoal">{q}</h3>
              <p className="mt-1 text-sm leading-relaxed text-stone-600">{a}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="seasonal-archive" className="mt-6 surface-card p-4" aria-labelledby="seasonal-title">
        <h2 id="seasonal-title" className="text-xl font-bold">Past seasonal specials</h2>
        <p className="mt-2 text-sm leading-relaxed text-stone-700">Whataburger announced the Bacon Wrangler Double and Bacon Wrangler Chicken for August 18, 2026. Check the current restaurant menu if you’re looking for a return.</p>
        <Link href="/bacon-wrangler" className="mt-2 inline-block text-sm font-semibold text-orange-800 hover:underline">Compare the Bacon Wrangler launch builds and prices</Link>
      </section>

      <nav className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t border-orange-100 pt-4 text-sm" aria-label="Related guides">
        <Link href="/menu-prices" className="font-semibold text-orange-800 hover:underline">
          Whataburger menu prices
        </Link>
        <Link href="/locations" className="font-semibold text-orange-800 hover:underline">
          Find your location
        </Link>
        <Link href="/menu" className="font-semibold text-orange-800 hover:underline">
          Browse the menu
        </Link>
        <Link href="/gift-cards" className="font-semibold text-orange-800 hover:underline">
          Gift cards and balance help
        </Link>
        <Link href="/happy-hour" className="font-semibold text-orange-800 hover:underline">
          Happy Hour and offer times
        </Link>
      </nav>
    </>
  );
}
