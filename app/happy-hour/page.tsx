import Link from "next/link";
import Breadcrumbs from "../../components/Breadcrumbs";
import { Icon } from "../../components/Icons";
import PageIntro from "../../components/PageIntro";
import { CATEGORY_IMAGES } from "../../lib/menu/images";
import { breadcrumbLd, jsonLd, pageMetadata } from "../../lib/seo";

const image = CATEGORY_IMAGES["drinks-shakes"];
const source = "https://stories.whataburger.com/national-whataburger-day-2026/";
const crumbs = [{ name: "Home", path: "/" }, { name: "Happy Hour", path: "/happy-hour" }];

export const metadata = pageMetadata({
  path: "/happy-hour",
  title: "Whataburger Happy Hour: Offer Times and App Deals",
  description: "Find out how to check Whataburger Happy Hour-style offers. See examples of dated app promo hours and learn which terms to confirm at your location.",
  image,
});

const examples = [
  { date: "August 5", time: "6–11 a.m.", offer: "76¢ Taquito with Cheese" },
  { date: "August 8", time: "11 a.m.–8 p.m.", offer: "Buy one Whataburger, get one free" },
  { date: "August 19", time: "11 a.m.–4 p.m.", offer: "76¢ Big Ranch Wrap" },
];

export default function HappyHourPage() {
  return (
    <>
      {jsonLd(breadcrumbLd("/happy-hour", crumbs))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Happy Hour" }]} />
      <PageIntro title="Whataburger Happy Hour & Offer Times" image={image}
        description="There’s no verified chainwide daily Happy Hour schedule in this guide. Whataburger has run time-limited Rewards deals, so check the date, local time and terms shown in your account."
        actions={<><a href="https://whataburger.com/benefits"><Icon name="clock" size={17} /> Check official Rewards</a><Link href="/deals"><Icon name="tag" size={17} /> See deals and value menus</Link></>} />

      <section className="mt-5" aria-labelledby="past-hours">
        <h2 id="past-hours" className="text-xl font-bold">Past timed deals from August 2026</h2>
        <p className="mt-2 text-sm text-stone-700">These one-day offers were part of the 2026 birthday campaign. The dates, local hours and eligible items varied by offer.</p>
        <dl className="mt-3 grid gap-3 sm:grid-cols-3">
          {examples.map(({ date, time, offer }) => (
            <div key={date} className="surface-card p-4">
              <dt className="font-bold">{offer}</dt>
              <dd className="mt-1 text-sm text-stone-700">{date}, 2026 · {time}</dd>
            </div>
          ))}
        </dl>
        <a href={source} className="mt-2 inline-block text-sm font-semibold text-orange-800 hover:underline">See the official August 2026 promotion</a>
      </section>
      <section className="mt-6 surface-card surface-card--tint p-4 sm:p-5" aria-labelledby="offers-now">
        <h2 id="offers-now" className="text-xl font-bold">How to check an offer today</h2>
        <p className="mt-2 leading-relaxed">Sign in, select your restaurant, and open the offer terms. Look for the eligible item, the local redemption window, and whether you need to claim the offer or order through a specific channel. Check that the discount appears in your total before you pay.</p>
      </section>
    </>
  );
}
