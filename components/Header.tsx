import Link from "next/link";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/locations", label: "Locations" },
  { href: "/menu-prices", label: "Prices" },
  { href: "/nutrition", label: "Nutrition" },
  { href: "/sources-and-methodology", label: "Sources & Methodology" },
  { href: "/about", label: "About" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-orange-100 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3">
        <Link href="/" className="text-xl font-extrabold tracking-tight text-orange-700">
          Whataburger <span className="text-charcoal">Menu Guide</span>
        </Link>
        <span className="rounded-full bg-orange-100 px-2 py-0.5 text-xs font-semibold text-orange-800">
          Independent guide — not official
        </span>
        <nav aria-label="Primary" className="ml-auto flex flex-wrap gap-1 text-sm font-medium">
          {NAV.map((n) => (
            <Link key={n.href} className="rounded px-2 py-1 hover:bg-orange-100" href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
