# Product Image Inventory (Phase 7)

**Date:** December 18, 2026
**Rule for every image on this site:** AI-generated illustrative photography created for this guide. No official Whataburger photographs, no competitor images, no hotlinked files, no logos or branded packaging in any frame. Every image is captioned or alt-texted as illustrative, because none of them is an exact product photograph — the real products are sold in branded packaging this guide may not reproduce.

All files live in `public/images/` (self-hosted, served through Next.js image optimization). Source generations were 500 KB-class JPGs, resized to 1200 px on the long edge and recompressed at quality 80 (68–199 KB each).

## Site-wide images

| Used for | File | Source / method | License / usage basis | Exact or illustrative |
|---|---|---|---|---|
| Homepage hero | `hero-burger.jpg` | AI-generated for this project (media generation, Nov 23, 2026) | Original generated asset; no third-party rights | Illustrative |
| Category: Burgers | `prod-double-burger.jpg` | AI-generated for this project | Original generated asset | Illustrative |
| Category: Breakfast | `cat-breakfast.jpg` | AI-generated for this project | Original generated asset | Illustrative |
| Category: Chicken | `cat-chicken.jpg` | AI-generated for this project | Original generated asset | Illustrative |
| Category: Sides | `cat-sides.jpg` | AI-generated for this project | Original generated asset | Illustrative |
| Category: Drinks & Shakes | `cat-drinks.jpg` | AI-generated for this project | Original generated asset | Illustrative |
| Category: Desserts | `prod-cinnamon-roll.jpg` | Existing AI-generated item artwork, reused as category illustration | Original generated asset | Illustrative; does not imply a verified dessert listing |
| Category: Kids | `prod-jr-burger.jpg` | Existing AI-generated Jr. burger artwork, reused as category illustration | Original generated asset | Illustrative; does not imply a verified kids-meal listing |

## Product images (menu cards + product pages)

| Product (canonical id) | File | Source / method | License / usage basis | Exact or illustrative |
|---|---|---|---|---|
| Whataburger (`whataburger`) | `prod-classic-burger.jpg` | AI-generated for this project | Original generated asset | Illustrative |
| Double Meat Whataburger (`double-meat`) | `prod-double-burger.jpg` | AI-generated for this project | Original generated asset | Illustrative |
| Bacon & Cheese Whataburger (`bacon-cheese`) | `prod-bacon-cheese.jpg` | AI-generated for this project | Original generated asset | Illustrative |
| Whataburger Patty Melt (`patty-melt`) | `prod-patty-melt.jpg` | AI-generated for this project | Original generated asset | Illustrative |
| Breakfast on a Bun (`breakfast-on-a-bun`) | `prod-breakfast-bun.jpg` | AI-generated for this project | Original generated asset | Illustrative |
| Honey Butter Chicken Biscuit (`honey-butter`) | `prod-honey-biscuit.jpg` | AI-generated for this project | Original generated asset | Illustrative |
| Taquito with Cheese (`taquito-cheese`) | `prod-taquito.jpg` | AI-generated for this project | Original generated asset | Illustrative |
| Whatachick'n Strips 3 pcs (`strips-3`) | `prod-chicken-strips.jpg` | AI-generated for this project | Original generated asset | Illustrative |
| WhataWings 9 Piece (`wings-9`) | `prod-wings.jpg` | AI-generated for this project | Original generated asset | Illustrative |
| French Fries (`fries`) | `prod-fries.jpg` | AI-generated for this project | Original generated asset | Illustrative |
| Onion Rings (`onion-rings`) | `prod-onion-rings.jpg` | AI-generated for this project | Original generated asset | Illustrative |
| Garden Salad (`side-salad`) | `prod-garden-salad.jpg` | AI-generated for this project | Original generated asset | Illustrative |
| Craft Lemonade (`craft-lemonade`) | `prod-lemonade.jpg` | AI-generated for this project | Original generated asset | Illustrative |
| Iced Coffee (`iced-coffee`) | `prod-iced-coffee.jpg` | AI-generated for this project | Original generated asset | Illustrative |
| Shakes family (`shakes`) | `prod-shake.jpg` | AI-generated for this project | Original generated asset | Illustrative |

## Products deliberately without images

All other active products (35 standalone products and the Soft Drink and Tea families) show no photograph. Reasons, per product type: branded/packaged drinks (juices, milk) cannot be depicted without reproducing brand packaging; several chicken and burger variants look near-identical to imaged products, and reusing a near-identical photo for a different product would mislead; the remaining items await a future imagery pass held to the same standard. Their menu cards keep the typographic tile, and nothing on their pages implies a photograph exists.

---

## Phase 8 addendum — complete coverage (November 23, 2026)

At the owner's direction, image coverage was completed. 36 further AI-generated illustrative photographs were created under the same rules (no text, logos, or branded packaging in any frame; spot-checked visually, including the unbranded Soft Drink cup and the pickles-only Signature sandwich, which matches its verified build). The Phase 7 reasoning above was revisited for the packaged drinks: they are now depicted as the drink itself in a plain glass (apple juice, orange juice, milk) — no packaging is shown or implied.

**Coverage after Phase 8 (audited from the canonical data):**

| Group | Displayed | With images | Coverage |
|---|---|---|---|
| Standalone products shown publicly (category cards + Drinks standalones) | 48 | 48 | 100% |
| Eligible product pages | 48 | 48 | 100% |
| Families (Soft Drink, Tea, Shakes) | 3 | 3 | 100% |
| Historical-only products | 6 | 0 | — (never displayed; correctly imageless) |
| Unverified (Green Chile Double) | 1 | 0 | — (no page; correctly imageless) |
| Non-displayed records (Family-Size Drink; standalone WCR Shake record) | 2 | 0 | — (represented via the Shakes family) |

**New files (all `public/images/`, AI-generated for this project, illustrative):** `prod-triple-burger.jpg` (Triple Meat), `prod-jalapeno-burger.jpg` (Jalapeño & Cheese), `prod-jr-burger.jpg` (Whataburger Jr.), `prod-double-jr.jpg` (Double Meat Jr.), `prod-avocado-burger.jpg` (Avocado Bacon Burger), `prod-sweet-spicy-burger.jpg` (Sweet & Spicy Bacon Burger), `prod-cinnamon-roll.jpg` (Cinnamon Roll), `prod-breakfast-platter.jpg` (Breakfast Platter), `prod-egg-biscuit.jpg` (Egg and Cheese Biscuit), `prod-breakfast-burger.jpg` (Breakfast Burger), `prod-pancakes.jpg` (Pancakes), `prod-hash-browns.jpg` (Hash Brown Sticks), `prod-biscuit-gravy.jpg` (Biscuit and Gravy), `prod-blaze-chicken.jpg` (Bacon Blaze Whatachick'n), `prod-grilled-chicken.jpg` (Grilled Chicken Sandwich), `prod-spicy-chicken.jpg` (Spicy Chicken Sandwich), `prod-bites.jpg` (Whatachick'n Bites 6 pcs), `prod-bites-9.jpg` (Whatachick'n Bites 9 pcs), `prod-signature-chicken.jpg` (Signature Whatachick'n), `prod-premium-chicken.jpg` (Premium Whatachick'n), `prod-buffalo-ranch-jr.jpg` (Buffalo Ranch Jr.), `prod-ranch-wrap.jpg` (Big Ranch Wrap), `prod-honey-bbq-strip.jpg` (Honey BBQ Chicken Strip Sandwich), `prod-honey-bbq-jr.jpg` (Honey BBQ Jr.), `prod-applesauce.jpg` (Applesauce), `prod-family-fry.jpg` (Family Fry Box), `prod-cobb-salad.jpg` (Cobb Salad), `prod-whatafresher.jpg` (Sleigh Berry Whatafresher), `prod-apple-juice.jpg` (Honest Apple Juice), `prod-orange-juice.jpg` (Simply Orange Juice), `prod-milk.jpg` (Milk), `prod-hot-coffee.jpg` (Hot Coffee), `prod-prickly-pear.jpg` (Prickly Pear Raspberry), `prod-flavored-coffee.jpg` (Flavored Hot Coffee), `fam-soft-drink.jpg` (Soft Drink family), `fam-iced-tea.jpg` (Tea family).

On December 18, 2026, the existing cinnamon-roll and Jr. burger illustrations were also assigned to the Desserts and Kids category cards. These categories still have no verified listings; the alt text explicitly avoids implying otherwise. No external images were downloaded and no new image files were added.

Total site imagery: **56 files** (1 hero, 7 category placements — 4 dedicated category images and 3 reuses of product images — 48 product files, and 3 family files). The imagery regression test enforces self-hosted, alt-texted files and coverage for every eligible product, current family, and category artwork.
