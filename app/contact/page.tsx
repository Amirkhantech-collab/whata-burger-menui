import { pageMetadata, jsonLd, breadcrumbLd } from "../../lib/seo";
import Breadcrumbs from "../../components/Breadcrumbs";
import { CONTACT_EMAIL } from "../../lib/site";
import ContactForm from "../../components/ContactForm";

export const metadata = pageMetadata({ path: "/contact", title: "Contact the Whataburger Menu Guide", description: "Report a correction or suggest an item for this independent Whataburger menu guide using your email app." });

export default function Page() {
  return (
    <>
      {jsonLd(breadcrumbLd("/contact", [{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Contact" }]} />
      <h1 className="text-3xl font-extrabold md:text-4xl">Contact</h1>
      {CONTACT_EMAIL && CONTACT_EMAIL !== "hello@example.com" ? (
        <>
          <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">
            Email <a className="font-semibold text-orange-800 underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or use the form to draft a correction.
          </p>
          <div className="mt-6 max-w-3xl surface-card p-6"><ContactForm /></div>
        </>
      ) : (
        <p className="mt-3 max-w-3xl text-stone-600">The guide’s mailbox is being set up. For help with orders, please contact <a className="underline" href="https://whataburger.com/">Whataburger directly</a>.</p>
      )}
      
    </>
  );
}
