import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-orange-100 bg-stone-950 text-stone-200">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <p className="text-lg font-bold text-white">Whataburger Menu Guide</p>
          <p className="mt-2 text-sm leading-relaxed">
            An independent guide to the Whataburger menu. Not affiliated with,
            endorsed by, or sponsored by Whataburger. Prices vary by location.
            Nutrition values are shown only when verified from an official source.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="font-semibold text-white">Explore</p>
          <ul className="mt-2 space-y-1 text-sm">
            <li><Link className="hover:underline" href="/menu">Full menu overview</Link></li>
            <li><Link className="hover:underline" href="/menu/burgers">Burgers</Link></li>
            <li><Link className="hover:underline" href="/menu/breakfast">Breakfast</Link></li>
            <li><Link className="hover:underline" href="/menu/chicken">Chicken</Link></li>
            <li><Link className="hover:underline" href="/menu/sides">Sides</Link></li>
            <li><Link className="hover:underline" href="/menu/drinks-shakes">Drinks &amp; Shakes</Link></li>
            <li><Link className="hover:underline" href="/locations">Locations — why prices &amp; hours vary</Link></li>
            <li><Link className="hover:underline" href="/menu-prices">Menu prices — how pricing works</Link></li>
            <li><Link className="hover:underline" href="/deals">Deals &amp; official offers</Link></li>
            <li><Link className="hover:underline" href="/nutrition">Nutrition comparisons</Link></li>
            <li><Link className="hover:underline" href="/allergens">Allergen guidance</Link></li>
          </ul>
        </nav>
        <nav aria-label="About this site">
          <p className="font-semibold text-white">About this site</p>
          <ul className="mt-2 space-y-1 text-sm">
            <li><Link className="hover:underline" href="/about">About</Link></li>
            <li><Link className="hover:underline" href="/sources-and-methodology">Sources &amp; methodology</Link></li>
            <li><Link className="hover:underline" href="/contact">Contact</Link></li>
            <li><Link className="hover:underline" href="/privacy">Privacy Policy</Link></li>
            <li><Link className="hover:underline" href="/disclaimer">Disclaimer</Link></li>
          </ul>
        </nav>
      </div>
      <p className="border-t border-stone-800 py-4 text-center text-xs">
        © 2026 Whataburger Menu Guide — independent, unofficial guide.
      </p>
    </footer>
  );
}
