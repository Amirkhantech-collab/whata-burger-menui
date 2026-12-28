import { pageMetadata, jsonLd, breadcrumbLd } from "../../lib/seo";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata = pageMetadata({ path: "/privacy", title: "Privacy Policy — Whataburger Menu Guide", description: "Privacy policy for this independent Whataburger menu guide, matching its actual functionality." });

export default function Page() {
  return (
    <>
      {jsonLd(breadcrumbLd("/privacy", [{ name: "Home", path: "/" }, { name: "Privacy Policy", path: "/privacy" }]))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Privacy Policy" }]} />
      <h1 className="text-3xl font-extrabold md:text-4xl">Privacy Policy</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">This site is a static informational guide. It does not run accounts, does not collect form submissions on a server, and the contact form only opens your own email app.</p>
      <h2 className="mt-8 text-2xl font-bold">What is collected</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-stone-600">
        <li>Menu searches, price filters, nutrition comparisons and meal calculations run in your browser.</li>
        <li>When you select Find restaurants, your browser opens Whataburger’s official location finder with the city or ZIP code in the URL. This guide does not request your device location.</li>
        <li>Standard hosting logs (such as IP address and pages requested) may be kept by the hosting provider. Check the host’s privacy documentation for details.</li>
        <li>If you email the site, your email and message are handled by your email provider and the site’s inbox.</li>
      </ul>
      <h2 className="mt-8 text-2xl font-bold">Cookies</h2>
      <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">This site does not set advertising or tracking cookies itself. The hosting provider may set strictly necessary cookies for delivery and security.</p>
      
    </>
  );
}
