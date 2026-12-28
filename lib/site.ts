export const SITE_NAME = "Whataburger Menu Guide";
export const SITE_TAGLINE = "An independent guide to the Whataburger menu";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://whataburger-menu-guide.example.com";
export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "";

export function canonical(path: string) {
  const clean = path === "/" ? "" : path.replace(/\/$/, "");
  const suffix = process.env.HOSTINGER_EXPORT === "1" ? "/" : "";
  return `${SITE_URL}${clean}${suffix}`;
}

export const CATEGORIES = [
  {
    slug: "burgers",
    label: "Burgers",
    blurb:
      "Single, double and triple burgers, bacon cheeseburgers and patty melts.",
  },
  {
    slug: "breakfast",
    label: "Breakfast",
    blurb:
      "Biscuits, taquitos, platters, pancakes, and breakfast sandwiches.",
  },
  {
    slug: "chicken",
    label: "Chicken",
    blurb:
      "Crispy and grilled sandwiches, strips, bites, wings, and wraps.",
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
      "Explore cinnamon rolls, shakes and other sweet options listed in the guide.",
  },
  {
    slug: "kids",
    label: "Kids",
    blurb: "Kids Whatameal options, sides, and drinks.",
  },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];

export function categoryBySlug(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}
