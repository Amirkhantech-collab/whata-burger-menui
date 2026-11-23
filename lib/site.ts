export const SITE_NAME = "Whataburger Menu Guide";
export const SITE_TAGLINE = "An independent guide to the Whataburger menu";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://whataburger-menu-guide.example.com";
export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@example.com";

export function canonical(path: string) {
  const clean = path === "/" ? "" : path.replace(/\/$/, "");
  return `${SITE_URL}${clean}`;
}

export const CATEGORIES = [
  {
    slug: "burgers",
    label: "Burgers",
    blurb:
      "The core burger lineup: single, double, and triple builds plus cheese, bacon, jalapeño, and Texas-toast options.",
  },
  {
    slug: "breakfast",
    label: "Breakfast",
    blurb:
      "Morning items served in a reported late-night-to-morning window. Verify hours with your location.",
  },
  {
    slug: "chicken",
    label: "Chicken",
    blurb:
      "Crispy and grilled sandwiches, strips, bites, wings, and tacos.",
  },
  {
    slug: "sides",
    label: "Sides",
    blurb: "Fries, onion rings, and lighter sides to round out a meal.",
  },
  {
    slug: "drinks-shakes",
    label: "Drinks & Shakes",
    blurb: "Shakes, malts, soft drinks, tea, coffee, and other drinks.",
  },
  {
    slug: "desserts",
    label: "Desserts",
    blurb:
      "Sweet finishes and dessert-style items. Items are listed only after verification from an official source — none are published unverified.",
  },
  {
    slug: "kids",
    label: "Kids",
    blurb:
      "Kids and Jr. meal information for younger guests. Items are listed only after verification from an official source — none are published unverified.",
  },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];

export function categoryBySlug(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}
