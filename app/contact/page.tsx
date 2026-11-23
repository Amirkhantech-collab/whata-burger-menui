import { pageMetadata, jsonLd, breadcrumbLd } from "../../lib/seo";
import Breadcrumbs from "../../components/Breadcrumbs";
import ContactForm from "../../components/ContactForm";

export const metadata = pageMetadata({ path: "/contact", title: "Contact the Whataburger Menu Guide", description: "Contact this independent Whataburger menu guide. This page uses a mailto-based form — no fake submission." });

export default function Page() {
  return (
    <>
      {jsonLd(breadcrumbLd("/contact", [{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]))}
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Contact" }]} />
      <h1 className="text-3xl font-extrabold md:text-4xl">Contact</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">Use the form below to report an error or suggest a correction. It opens your email app with your message addressed to the site — nothing is submitted to a server, and no message is sent until you send it from your email app.</p>
      <div className="mt-6 rounded-2xl border border-orange-100 bg-white p-6"><ContactForm /></div>
      <p className="mt-4 text-sm text-stone-600">Setup note for the site owner: replace the placeholder address in <code>lib/site.ts</code> (CONTACT_EMAIL) with a real monitored inbox before launch. See the README.</p>
      
    </>
  );
}
