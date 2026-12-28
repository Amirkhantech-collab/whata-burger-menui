import { ACTIVE_PRODUCTS, isNutritionPublishable, isPricePublishable, type Configuration } from "./index";
import { isEligibleForProductPage, productPagePath } from "./product-pages";
import { CATEGORY_IMAGES, FAMILY_IMAGES, PRODUCT_IMAGES } from "./images";
import { CATEGORIES } from "../site";

export interface SearchEntry {
  key: string;
  label: string;
  detail: string;
  href: string;
  terms: string;
  image?: string;
  price?: string;
  calories?: string;
  sizes?: Record<string, { price: string; calories?: string }>;
}

function range(values: number[], format: (value: number) => string) {
  const low = Math.min(...values);
  const high = Math.max(...values);
  return low === high ? format(low) : format(low) + "–" + format(high);
}

// Show a size-specific quote only if exactly one priced build matches.
function sizeQuotes(configs: Configuration[]) {
  const sizes: NonNullable<SearchEntry["sizes"]> = {};
  for (const size of ["kids", "small", "medium", "large"]) {
    const matches = configs.filter(c => isPricePublishable(c) && c.label.toLowerCase().startsWith(size));
    if (matches.length !== 1) continue;
    const [config] = matches;
    const cal = isNutritionPublishable(config) ? config.nutrition?.calories : null;
    sizes[size] = { price: "$" + config.priceUsd!.toFixed(2), ...(cal != null && { calories: cal + " Cal" }) };
  }
  return Object.keys(sizes).length ? { sizes } : {};
}

// Keep ranges tied to the same dated configurations. Never combine flavors.
function figures(configs: Configuration[]) {
  const priced = configs.filter(isPricePublishable);
  if (!priced.length) return {};
  const price = range(priced.map(c => c.priceUsd!), value => "$" + value.toFixed(2));
  const sizes = sizeQuotes(priced);
  if (!priced.every(c => isNutritionPublishable(c) && c.nutrition?.calories != null)) return { price, ...sizes };
  return { price, ...sizes, calories: range(priced.map(c => c.nutrition!.calories!), String) + " Cal" };
}

const extra: Record<string, string> = {
  breakfast: "hours time morning late night",
  kids: "justaburger grilled cheese kids meal whatameal",
  desserts: "hot apple pie chocolate chip cookie brownie sweets snacks",
  sides: "salads", "drinks-shakes": "beverages soda malts",
  "soft-drink": "soda pop", "coca-cola-classic": "coke",
  "wings-9": "wings", "hash-browns": "hash browns",
};

export function buildSearchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = CATEGORIES.map(c => ({
    key: "category-" + c.slug, label: c.label, detail: "Menu category",
    href: "/menu/" + c.slug, image: CATEGORY_IMAGES[c.slug].src, terms: c.label + " menu " + (extra[c.slug] ?? ""),
  }));
  for (const p of ACTIVE_PRODUCTS) {
    if (p.listingStatus !== "current" || (!isEligibleForProductPage(p) && p.kind !== "family")) continue;
    const category = CATEGORIES.find(c => c.slug === p.category)!.label;
    const image = (PRODUCT_IMAGES[p.id] ?? FAMILY_IMAGES[p.id])?.src;
    const href = p.kind === "family" ? "/menu/" + p.category + "#" + p.id : productPagePath(p);
    entries.push({
      key: p.id, label: p.name, detail: p.limitedTime ? "Limited time" : category, href, image,
      terms: [p.name, ...(p.aliases ?? []), category, extra[p.id], ...(p.configurations ?? []).filter(isPricePublishable).map(c => c.label)].join(" "),
      ...figures(p.configurations ?? []),
    });
    for (const v of p.variants ?? []) {
      // Choose the picker with the widest priced size selection for shared teas.
      const other = entries.find(entry => entry.label === v.name);
      if (p.id === "tea" && other) {
        const soft = ACTIVE_PRODUCTS.find(item => item.id === "soft-drink")?.variants?.find(item => item.name === v.name);
        if (soft && soft.configurations.filter(isPricePublishable).length >= v.configurations.filter(isPricePublishable).length) continue;
        entries.splice(entries.indexOf(other), 1);
      }
      entries.push({
        key: p.id + ":" + v.id, label: v.name, detail: v.id.startsWith("white-chocolate-raspberry-") ? "Limited time" : p.name, image,
        href: "/menu/" + p.category + "#" + p.id + "-" + v.id,
        terms: [v.name, ...(v.aliases ?? []), p.name, extra[v.id], ...v.configurations.filter(isPricePublishable).map(c => c.label)].join(" "),
        ...figures(v.configurations),
      });
    }
  }
  for (const [href, label, detail, aliases] of [
    ["/menu", "Full menu", "Browse every category", ""],
    ["/lunch-dinner", "Lunch & dinner", "Entrée prices and ordering hours", "whataburger lunch dinner evening menu whatacatch fish sandwich platter"],
    ["/meal-calculator", "Meal calculator", "Add up prices and nutrition", "calories total cost macros combo build"],
    ["/menu-prices", "Menu prices", "Compare or print the menu", "cost pdf download printable value"],
    ["/locations", "Locations & hours", "Search by city or ZIP", "near me address drive thru stores open now restaurant"],
    ["/deals", "Whatadeals & rewards", "Offers and limited-time items", "coupons deals discounts value"],
    ["/deals#a1", "A.1. Thick & Hearty", "Limited-time announcement", "a1 thick hearty burger chicken wrap fries brown butter toffee iced coffee shake"],
    ["/nutrition", "Compare nutrition", "See items side by side", "calories carbs protein sodium"],
    ["/allergens", "Allergen guide", "Check ingredients", "allergies allergy gluten milk soy wheat"],
    ["/group-ordering", "Group ordering", "Burger boxes and sides", "whataburger party family catering ten 10 pack burger box double meat box"],
    ["/whatameals", "Whatameal combos", "Regular, Jr. and Kids meals", "whataburger combo size price meal deals whatameal whatameals"],
    ["/sauces", "Sauces & condiments", "Dips and sauce choices", "whataburger sauce ketchup creamy pepper honey bbq honey butter mustard jalapeno ranch"],
    ["/lighter-options", "Lower-calorie options", "Menu items at 500 calories or less", "whataburger lower calorie lighter smaller salad under low 500 cal nutrition protein"],
    ["/gift-cards", "Gift cards", "Buy or check a balance", "whataburger gift card balance digital egift merchandise whatastore"],
    ["/bacon-wrangler", "Bacon Wrangler", "August 2026 seasonal announcement", "whataburger bacon wrangler double chicken past limited time price"],
    ["/happy-hour", "Happy Hour", "Offer times and app deals", "whataburger happy hour drink deal time prices rewards 76 cents discounts"],
    ["/secret-menu", "Secret menu", "Custom order ideas", "whataburger secret menu hacks custom ordering ingredients swaps"],
    ["/kids-whatameal-2026", "Kids Whatameal refresh", "2026 box, toys and sticker packs", "whataburger kids meal 2026 toy toys gifts sticker stickers new box"],
    ["/first-order", "What to order first", "Compare four first orders", "whataburger what to order at first time beginner newcomer best first order"],
    ["/shakes-and-malts", "Shakes & malts", "Compare flavors and small prices", "whataburger shake malt vs difference small chocolate strawberry vanilla"],
    ["/menu#favorites", "Favorites & Jr. meals", "Explore menu picks", "all time favorites junior"],
  ]) entries.push({ key: href, label, detail, href, terms: label + " " + aliases });
  return entries;
}
