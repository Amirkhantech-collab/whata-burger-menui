/**
 * Site imagery (Phase 7).
 *
 * Every image on this site is an AI-generated illustrative photograph
 * created for this guide — never an official Whataburger product
 * photograph, never a competitor's image, and never hotlinked. Images are
 * labelled illustrative wherever they appear, and the full inventory with
 * generation details lives in docs/verification/product-image-inventory.md.
 *
 * Products without an entry here deliberately show no photograph: an
 * inaccurate picture would be worse than none. As of Phase 8 every
 * publicly displayed standalone product and every family has an entry;
 * the only active records without one are the two that are never
 * displayed standalone (Family-Size Drink, deferred; the standalone
 * White Chocolate Raspberry Shake record, represented by the Shakes
 * family) — the imagery test enforces displayed-product coverage.
 */
export interface SiteImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const img = (file: string, alt: string, portrait = false): SiteImage => ({
  src: `/images/${file}`,
  alt,
  width: 1200,
  height: portrait ? 1800 : 800,
});

export const HERO_IMAGE: SiteImage = img(
  "hero-burger.jpg",
  "Illustrative photograph of a double cheeseburger with melted cheese, lettuce and tomato on a dark slate board"
);

export const GUIDE_IMAGES = {
  group: img("guide-group-ordering.jpg", "Illustration of wrapped burgers, fries, onion rings and toppings on a shared table"),
  sauces: img("guide-sauces.jpg", "Illustration of four dipping sauces with fries and onion rings"),
};

/** Category artwork, keyed by category slug (lib/site CATEGORIES). */
export const CATEGORY_IMAGES: Record<string, SiteImage> = {
  burgers: img("prod-double-burger.jpg", "Illustrative photograph of a double cheeseburger with melted cheese"),
  breakfast: img("cat-breakfast.jpg", "Illustrative photograph of a diner breakfast plate with a biscuit sandwich, eggs and hash browns"),
  chicken: img("cat-chicken.jpg", "Illustrative photograph of a crispy chicken sandwich with fries"),
  sides: img("cat-sides.jpg", "Illustrative photograph of french fries and onion rings with dipping sauces"),
  "drinks-shakes": img("cat-drinks.jpg", "Illustrative photograph of milkshakes, a soft drink and iced tea on a diner counter"),
  desserts: img("cat-desserts.jpg", "Illustrative photo of a hot apple pie, a chocolate chip cookie and a brownie on a tray"),
  kids: img("prod-jr-burger.jpg", "Illustrative junior burger and fries used as Kids category artwork; not a verified kids-meal listing"),
};

/** Product artwork, keyed by canonical product id (lib/menu data files). */
export const PRODUCT_IMAGES: Record<string, SiteImage> = {
  whataburger: img("prod-classic-burger.jpg", "Illustrative photograph of a classic single cheeseburger with lettuce and tomato"),
  "double-meat": img("prod-double-burger.jpg", "Illustrative photograph of a double cheeseburger with melted cheese"),
  "triple-meat": img("prod-triple-burger.jpg", "Illustrative photograph of a triple cheeseburger with three beef patties and melted cheese"),
  "jalapeno-cheese": img("prod-jalapeno-burger.jpg", "Illustrative photograph of a cheeseburger topped with sliced jalapeno peppers"),
  "bacon-cheese": img("prod-bacon-cheese.jpg", "Illustrative photograph of a bacon cheeseburger with melted cheese"),
  "patty-melt": img("prod-patty-melt.jpg", "Illustrative photograph of a patty melt with grilled onions on toasted bread"),
  jr: img("prod-jr-burger.jpg", "Illustrative photograph of a smaller junior cheeseburger with fries"),
  "double-jr": img("prod-double-jr.jpg", "Illustrative photograph of a compact double junior cheeseburger"),
  "avocado-bacon": img("prod-avocado-burger.jpg", "Illustrative photograph of a cheeseburger with avocado slices and bacon"),
  "sweet-spicy": img("prod-sweet-spicy-burger.jpg", "Illustrative photograph of a bacon burger with a glossy sweet and spicy glaze"),
  "breakfast-on-a-bun": img("prod-breakfast-bun.jpg", "Illustrative photograph of an egg and sausage breakfast sandwich"),
  "honey-butter": img("prod-honey-biscuit.jpg", "Illustrative photograph of a crispy chicken biscuit with honey butter glaze"),
  "taquito-cheese": img("prod-taquito.jpg", "Illustrative photograph of rolled breakfast taquitos with egg and cheese"),
  "cinnamon-roll": img("prod-cinnamon-roll.jpg", "Illustrative photograph of a cinnamon roll with white icing"),
  "breakfast-platter": img("prod-breakfast-platter.jpg", "Illustrative photograph of a breakfast platter with eggs, bacon, hash browns and a biscuit"),
  "egg-cheese-biscuit": img("prod-egg-biscuit.jpg", "Illustrative photograph of an egg and cheese biscuit sandwich"),
  "breakfast-burger": img("prod-breakfast-burger.jpg", "Illustrative photograph of a burger topped with a fried egg and bacon"),
  pancakes: img("prod-pancakes.jpg", "Illustrative photograph of a stack of pancakes with butter and maple syrup"),
  "hash-browns": img("prod-hash-browns.jpg", "Illustrative photograph of golden hash brown sticks"),
  "biscuit-gravy": img("prod-biscuit-gravy.jpg", "Illustrative photograph of biscuits covered in sausage gravy"),
  "bacon-blaze-whatachickn": img("prod-blaze-chicken.jpg", "Illustrative photograph of a spicy crispy chicken sandwich with bacon and a fiery glaze"),
  "grilled-chicken": img("prod-grilled-chicken.jpg", "Illustrative photograph of a grilled chicken sandwich with lettuce and tomato"),
  "spicy-chicken": img("prod-spicy-chicken.jpg", "Illustrative photograph of a crispy spicy chicken sandwich"),
  "strips-3": img("prod-chicken-strips.jpg", "Illustrative photograph of crispy chicken strips with a cup of gravy"),
  "wings-9": img("prod-wings.jpg", "Illustrative photograph of buffalo chicken wings with ranch dip and celery"),
  "bites-6": img("prod-bites.jpg", "Illustrative photograph of crispy chicken bites with a cup of gravy"),
  "bites-9": img("prod-bites-9.jpg", "Illustrative photograph of a large basket of crispy chicken bites with dipping sauces"),
  "signature-whatachickn": img("prod-signature-chicken.jpg", "Illustrative photograph of a crispy chicken sandwich with pickles only"),
  "premium-whatachickn": img("prod-premium-chicken.jpg", "Illustrative photograph of a crispy chicken sandwich with lettuce, tomato and pickles"),
  "buffalo-ranch-jr": img("prod-buffalo-ranch-jr.jpg", "Illustrative photograph of a small chicken strip sandwich with buffalo ranch sauce"),
  "big-ranch-wrap": img("prod-ranch-wrap.jpg", "Illustrative photograph of a grilled chicken ranch wrap cut in half"),
  "honey-bbq-strip": img("prod-honey-bbq-strip.jpg", "Illustrative photograph of a chicken strip sandwich with honey barbecue glaze"),
  "honey-bbq-jr": img("prod-honey-bbq-jr.jpg", "Illustrative photograph of a smaller junior chicken strip sandwich with honey barbecue glaze"),
  fries: img("prod-fries.jpg", "Illustrative photograph of golden french fries in a paper tray"),
  "onion-rings": img("prod-onion-rings.jpg", "Illustrative photograph of golden crispy onion rings"),
  applesauce: img("prod-applesauce.jpg", "Illustrative photograph of a cup of applesauce with a fresh apple"),
  "family-fry-box": img("prod-family-fry.jpg", "Illustrative photograph of a large sharing tray of french fries with dipping cups"),
  "side-salad": img("prod-garden-salad.jpg", "Illustrative photograph of a garden salad with grilled chicken"),
  "cobb-salad": img("prod-cobb-salad.jpg", "Illustrative photograph of a cobb salad with chicken, egg, bacon and avocado"),
  "sleigh-berry-whatafresher": img("prod-whatafresher.jpg", "Illustrative photograph of a berry refresher drink topped with whipped cream"),
  "honest-apple-juice": img("prod-apple-juice.jpg", "Illustrative photograph of a glass of apple juice beside a fresh apple"),
  "orange-juice": img("prod-orange-juice.jpg", "Illustrative photograph of a glass of orange juice beside a halved orange"),
  milk: img("prod-milk.jpg", "Illustrative photograph of a tall glass of cold milk"),
  "craft-lemonade": img("prod-lemonade.jpg", "Illustrative photograph of a glass of fresh lemonade with ice and lemon slices"),
  coffee: img("prod-hot-coffee.jpg", "Illustrative photograph of a mug of black coffee with steam"),
  "prickly-pear-raspberry": img("prod-prickly-pear.jpg", "Illustrative photograph of a pink prickly pear and raspberry drink with fresh raspberries"),
  "iced-coffee": img("prod-iced-coffee.jpg", "Illustrative photograph of a glass of iced coffee with cream", true),
  "flavored-hot-coffee": img("prod-flavored-coffee.jpg", "Illustrative photograph of a mug of coffee with whipped cream and caramel drizzle"),
};

/** Family artwork, keyed by family product id. */
export const FAMILY_IMAGES: Record<string, SiteImage> = {
  "soft-drink": img("fam-soft-drink.jpg", "Illustrative photograph of a large unbranded cup of cola with ice"),
  tea: img("fam-iced-tea.jpg", "Illustrative photograph of a tall glass of iced tea with a lemon wedge"),
  shakes: img("prod-shake.jpg", "Illustrative photograph of a vanilla milkshake with whipped cream", true),
};

export const ILLUSTRATIVE_CAPTION =
  "Illustrative photo (AI-generated for this guide) — not an official Whataburger product photograph.";
