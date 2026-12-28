import Link from "next/link";
import { Brand } from "./Icons";

const columns = [
  { name: "Explore", links: [
    ["/menu", "Full menu"], ["/menu-prices", "Menu prices"], ["/menu/breakfast", "Breakfast hours"],
    ["/meal-calculator", "Meal calculator"], ["/whatameals", "Whatameal combos"], ["/sauces", "Sauces & condiments"],
    ["/group-ordering", "Group ordering"], ["/lunch-dinner", "Lunch & dinner"], ["/nutrition", "Nutrition"], ["/allergens", "Allergens"], ["/deals", "Deals"], ["/gift-cards", "Gift cards"], ["/locations", "Locations"],
  ] },
  { name: "About the guide", links: [
    ["/about", "About us"], ["/sources-and-methodology", "Sources & methodology"],
    ["/contact", "Contact"], ["/privacy", "Privacy policy"], ["/disclaimer", "Disclaimer"],
  ] },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-width grid gap-6 py-8 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr]">
        <div className="max-w-sm sm:col-span-2 md:col-span-1">
          <Link href="/" prefetch={false}><Brand /></Link>
          <p className="mt-3 text-sm leading-relaxed">
            An independent guide to Whataburger prices and nutrition. Prices vary by restaurant.
            Food images are illustrations.
          </p>
        </div>
        {columns.map(column => (
          <nav key={column.name} aria-label={column.name}>
            <p className="font-bold text-white">{column.name}</p>
            <ul className="mt-3 space-y-2 text-sm">
              {column.links.map(([url, label]) => (
                <li key={url}><Link className="hover:underline" prefetch={false} href={url}>{label}</Link></li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <p className="site-width border-t border-white/20 py-3 text-xs">© 2026 Whataburger Menu Guide</p>
    </footer>
  );
}
