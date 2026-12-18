import Link from "next/link";
import { pageMetadata, jsonLd, breadcrumbLd, faqLd } from "../../lib/seo";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata = pageMetadata({
  path: "/deals",
  title: "Whataburger Deals, Whatadeals & App Rewards",
  description:
    "See what Whataburger announced for More for $4, how the Rewards sign-up offer works, and where to check local app deals and coupons.",
});

const FAQS = [
  {
    q: "Where can I check current Whataburger deals?",
    a: "Check Whataburger's official benefits page, app, and current company announcements. Confirm the offer's dates, eligibility, location, and ordering requirements before you order.",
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
      <h1 className="text-3xl font-extrabold tracking-tight text-charcoal md:text-4xl">
        Whataburger Deals, Coupons &amp; Offers
      </h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">
        Check the Whataburger app for Rewards offers and your selected restaurant’s
        menu for Whatadeals. App offers can depend on your account. Value-menu
        prices and participation can vary by restaurant.
      </p>

      <aside
        className="mt-4 rounded-lg border border-orange-200 bg-orange-50 px-4 py-3 text-sm leading-relaxed text-stone-700"
        aria-label="Offer verification note"
      >
        <strong className="text-charcoal">Public sources reviewed December 19, 2026.</strong>{" "}
        Open your account and select a restaurant to see the offers available to you.
      </aside>

      <section className="mt-8" aria-labelledby="official-sources">
        <h2 id="official-sources" className="text-xl font-bold text-charcoal">
          Where to check current Whataburger offers
        </h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <article className="rounded-xl border border-orange-100 bg-white p-5">
            <h3 className="font-bold text-charcoal">Free Whataburger sign-up reward</h3>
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
          <article className="rounded-xl border border-orange-100 bg-white p-5">
            <h3 className="font-bold text-charcoal">Official announcements</h3>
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

      <section className="mt-8 rounded-xl border border-orange-100 bg-white p-5" aria-labelledby="offer-checklist">
        <h2 id="offer-checklist" className="text-xl font-bold text-charcoal">
          Check these details before you order
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-stone-600">
          <li>Start and end dates, plus any time-of-day limits.</li>
          <li>Eligible items, minimum purchase, and redemption limits.</li>
          <li>Participating restaurant and eligible order channel.</li>
          <li>Whether you need to sign in, claim, or apply the offer first.</li>
          <li>Whether the offer can be combined with a Rewards redemption or another promotion.</li>
        </ul>
      </section>

      <section className="mt-8 rounded-xl bg-amber-50 p-5" aria-labelledby="value-menu">
        <h2 id="value-menu" className="text-lg font-bold text-charcoal">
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
      </nav>
    </>
  );
}
