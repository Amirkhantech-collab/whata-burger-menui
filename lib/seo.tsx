import type { Metadata } from "next";
import { canonical, SITE_NAME, SITE_URL } from "./site";
import { HERO_IMAGE, type SiteImage } from "./menu/images";

export function pageMetadata(opts: {
  path: string;
  title: string;
  description: string;
  image?: SiteImage;
}): Metadata {
  const image = opts.image ?? HERO_IMAGE;
  const url = SITE_URL + image.src;
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: canonical(opts.path) },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: canonical(opts.path),
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
      images: [{ url, alt: image.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [{ url, alt: image.alt }],
    },
    robots: { index: true, follow: true },
  };
}

export function jsonLd(obj: unknown) {
  // The only dangerouslySetInnerHTML in the application. The payload is
  // first-party structured data built from our own verified records (no
  // user input exists on this site); "<" is escaped to < so a
  // string value can never terminate the script element (Phase 6B-5).
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(obj).replace(/</g, "\\u003c") }}
    />
  );
}

export function breadcrumbLd(path: string, crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: canonical(c.path),
    })),
  };
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
