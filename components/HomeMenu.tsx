import Image from "next/image";
import Link from "next/link";
import { MENU_ITEMS } from "../lib/menu-data";
import { CATEGORY_IMAGES, GUIDE_IMAGES, FAMILY_IMAGES, PRODUCT_IMAGES, type SiteImage } from "../lib/menu/images";
import type { PriceRow } from "../lib/menu/price-table";
import type { CategorySlug } from "../lib/site";
import { Icon } from "./Icons";
import MenuCard from "./MenuCard";

const salads = ["side-salad", "cobb-salad"];
const favorites = ["patty-melt", "sweet-spicy", "honey-bbq-strip"];

const sections: {
  id: string; name: string; heading: string; description: string; href: string; image: SiteImage;
  category?: CategorySlug; items?: string[]; servings?: string[];
}[] = [
  { id: "burgers", name: "Burgers", heading: "Whataburger Burgers", href: "/menu/burgers", image: CATEGORY_IMAGES.burgers, category: "burgers",
    description: "Compare the original Whataburger, Double and Triple Meat burgers, and smaller Jr. sandwiches." },
  { id: "chicken", name: "Chicken", heading: "Chicken Sandwiches, Strips & Wings", href: "/menu/chicken", image: CATEGORY_IMAGES.chicken, category: "chicken",
    description: "Browse grilled and crispy chicken sandwiches, strips, bites, wings, and wraps." },
  { id: "breakfast", name: "Breakfast", heading: "Whataburger Breakfast Menu", href: "/menu/breakfast", image: CATEGORY_IMAGES.breakfast, category: "breakfast",
    description: "The typical breakfast window is 11 p.m. to 11 a.m. local time. Check your restaurant for its exact hours." },
  { id: "sides", name: "Sides", heading: "Fries, Onion Rings & Sides", href: "/menu/sides", image: CATEGORY_IMAGES.sides, category: "sides",
    description: "See standard servings below. Open an item to compare individual sizes or see the Family Fry Box." },
  { id: "salads", name: "Salads", heading: "Whataburger Salads", href: "/menu/sides", image: PRODUCT_IMAGES["cobb-salad"], items: salads,
    description: "Compare the listed salad builds. Open each item to check which toppings and dressing are included." },
  { id: "desserts", name: "Desserts", heading: "Desserts & Sweets", href: "/menu/desserts", image: CATEGORY_IMAGES.desserts, items: ["cinnamon-roll"],
    description: "Check the cinnamon roll below, then see which pies, cookies and other treats have appeared on the menu." },
  { id: "kids", name: "Kids", heading: "Kids Whatameals", href: "/menu/kids", image: CATEGORY_IMAGES.kids,
    description: "The announced choices include the Justaburger, grilled cheese, 2-piece chicken strips, and 4-piece chicken bites. Check local meal prices and gift availability." },
  { id: "favorites", name: "Favorites", heading: "All-Time Favorites", href: "/menu#favorites", image: PRODUCT_IMAGES["patty-melt"], items: favorites,
    description: "Find the Patty Melt, Sweet & Spicy Bacon Burger and Honey BBQ Chicken Strip Sandwich." },
  { id: "group", name: "Group orders", heading: "Group Ordering & Burger Boxes", href: "/group-ordering", image: GUIDE_IMAGES.group,
    description: "See what comes in the ten-burger boxes and compare a local box quote with the cost of ordering ten burgers individually." },
  { id: "drinks", name: "Drinks", heading: "Drinks, Tea & Coffee", href: "/menu/drinks-shakes", image: CATEGORY_IMAGES["drinks-shakes"], category: "drinks-shakes",
    servings: ["soft-drink:sprite:sprite-medium", "soft-drink:soft-drink-sweet-tea:soft-drink-sweet-tea-medium", "soft-drink:soft-drink-unsweet-tea:soft-drink-unsweet-tea-medium"],
    description: "Compare drinks by flavor and serving size. These fountain drink and tea examples are medium servings." },
  { id: "shakes", name: "Shakes", heading: "Shakes & Malts", href: "/menu/drinks-shakes#shakes", image: FAMILY_IMAGES.shakes,
    servings: ["shakes:vanilla-shake:vanilla-shake-small", "shakes:chocolate-shake:chocolate-shake-small", "shakes:strawberry-shake:strawberry-shake-small"],
    description: "See three size-specific price examples below. Open the drinks menu to compare available shake and malt sizes." },
  { id: "lighter", name: "Lighter options", heading: "Lower-Calorie Menu Options", href: "/lighter-options", image: PRODUCT_IMAGES["grilled-chicken"],
    description: "Browse verified menu items at 500 calories or less and compare protein and sodium per serving." },
];

export default function HomeMenu({ prices }: { prices: PriceRow[] }) {
  return (
    <>
      <nav id="categories" className="catalog-categories" aria-labelledby="categories-title">
        <h2 id="categories-title">Browse by category</h2>
        <ul>
          {sections.map(section => (
            <li key={section.id}>
              <a href={`#menu-${section.id}`} className="surface-card card-link">
                <Image src={section.image.src} alt="" width={64} height={48} sizes="(max-width: 639px) 30vw, 44px" loading="lazy" />
                <span>{section.name}</span>
                <Icon name="chevron" size={14} />
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <aside className="reference-line" aria-label="Price reference">
        <Icon name="pin" size={16} />
        <span>Store #111, Corpus Christi, TX · Checked November 22, 2026 · Prices vary by location.</span>
        <Link className="font-semibold text-orange-800 hover:underline" prefetch={false} href="/sources-and-methodology">How we verify</Link>
      </aside>
      {sections.map(section => {
        const products = MENU_ITEMS.filter(item => item.pageHref && (section.items
          ? section.items.includes(item.id)
          : item.category === section.category && !salads.includes(item.id) && item.id !== "cinnamon-roll"));
        const servings = prices.filter(row => section.servings?.includes(row.key));
        return (
          <section key={section.id} id={`menu-${section.id}`} className="catalog-section" aria-labelledby={`title-${section.id}`}>
            <div className="catalog-section-heading">
              <div>
                <h2 id={`title-${section.id}`}>{section.heading}</h2>
                <p>{section.description}</p>
              </div>
              <Link prefetch={false} href={section.href}>View {section.name.toLowerCase()} <Icon name="arrow" size={16} /></Link>
            </div>
            {servings.length > 0 && (
              <dl className="catalog-servings">
                {servings.map(row => (
                  <div key={row.key} className="surface-card">
                    <dt><Link href={row.href}>{row.variantName ?? row.productName}</Link></dt>
                    <dd>{row.configurationLabel}{row.calories !== null && ` · ${row.calories} Cal`}</dd>
                    <dd><strong>${row.priceUsd.toFixed(2)}</strong></dd>
                  </div>
                ))}
              </dl>
            )}
            {products.length > 0 && (
              <div className="catalog-items">
                {products.map(item => <MenuCard key={item.id} item={item} compact />)}
              </div>
            )}
          </section>
        );
      })}
    </>
  );
}
