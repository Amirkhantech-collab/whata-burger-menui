import { pageMetadata, jsonLd, breadcrumbLd } from "../../lib/seo";
import Breadcrumbs from "../../components/Breadcrumbs";
import Link from "next/link";

export const metadata = pageMetadata({ path: "/about", title: "About This Whataburger Menu Guide — Independent, Sourced, Useful", description: "Learn what this independent Whataburger menu guide is, how it is put together, and why it withholds unverified prices and nutrition." });

export default function Page() {
  return (
    <>
      {jsonLd(breadcrumbLd("/about", [{ name: "Home", path: "/" }, { name: "About This Guide", path: "/about" }]))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "About This Guide" }]} />
      <h1 className="text-3xl font-extrabold md:text-4xl">About This Guide</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">This is an independent guide to the Whataburger menu. It exists to help people browse categories, understand pricing, compare nutrition honestly, and check allergens safely — without pretending to be official and without publishing exact figures it cannot verify.</p>
      <h2 className="mt-8 text-2xl font-bold">Editorial approach</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-stone-600">
        <li>One page per distinct intent — no thin city, misspelling, or word-order pages.</li>
        <li>Original summaries, not copied competitor or official text.</li>
        <li>Numeric claims need a directly-read official source plus a check date, or they are labelled awaiting verification.</li>
        <li>Limited-time items are labelled as such with no invented end date.</li>
        <li>No invented reviews, visits, testimonials, credentials, or partnerships.</li>
      </ul>
      <p className="mt-6 text-sm text-stone-600">Read the full method on <Link href="/sources-and-methodology" className="font-semibold text-orange-700 hover:underline">Sources &amp; Methodology</Link>.</p>
      
    </>
  );
}
