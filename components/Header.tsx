"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { SearchEntry } from "../lib/menu/search-index";
import { CATEGORIES, type CategorySlug } from "../lib/site";
import SearchBox from "./SearchBox";
import { Brand, Icon, type IconName } from "./Icons";

const links = [
  ["/", "Home"], ["/menu", "Menu"], ["/menu-prices", "Prices"],
  ["/nutrition", "Nutrition"], ["/deals", "Deals"], ["/locations", "Locations"],
];

const guides = [
  ["/menu-prices", "Menu prices", "tag"],
  ["/meal-calculator", "Meal calculator", "calculator"],
  ["/first-order", "What to order first", "book"],
  ["/shakes-and-malts", "Shakes & malts", "shake"],
  ["/whatameals", "Whatameal combos", "tray"],
  ["/group-ordering", "Group ordering", "group"],
  ["/sauces", "Sauces & condiments", "sauce"],
  ["/secret-menu", "Secret menu", "spark"],
] as const;

const categoryIcons = {
  burgers: "burger",
  breakfast: "sunrise",
  chicken: "chicken",
  sides: "fries",
  "drinks-shakes": "drink",
  desserts: "dessert",
  kids: "kids",
} satisfies Record<CategorySlug, IconName>;

export default function Header({ index }: { index: SearchEntry[] }) {
  const path = usePathname().replace(/\/$/, "") || "/";
  const [open, setOpen] = useState<"navigation" | "search" | null>(null);
  const navButton = useRef<HTMLButtonElement>(null);
  const searchButton = useRef<HTMLButtonElement>(null);
  const categories = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function dismissHoveredMenu(event: KeyboardEvent) {
      // A pointer can open the dropdown while keyboard focus is elsewhere.
      if (event.key === "Escape" && categories.current?.open) categories.current.open = false;
    }
    document.addEventListener("keydown", dismissHoveredMenu);
    return () => document.removeEventListener("keydown", dismissHoveredMenu);
  }, []);

  function close() {
    setOpen(null);
    if (categories.current) categories.current.open = false;
  }

  return (
    <header className="site-header"
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) close(); }}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        if (categories.current?.open) {
          categories.current.open = false;
          categories.current.querySelector("summary")?.focus();
        } else {
          if (open) (open === "search" ? searchButton : navButton).current?.focus();
          close();
        }
      }}>
      <div className="site-width header-row">
        <Link prefetch={false} onClick={close} href="/" aria-label="Whataburger Menu Guide home"><Brand /></Link>
        <nav aria-label="Primary" id="primary-nav" data-open={open === "navigation"}
          onBlur={(e) => {
            if (categories.current && !categories.current.contains(e.relatedTarget)) categories.current.open = false;
          }}>
          {links.map(([url, label]) => url === "/menu" ? (
            <details key={url} ref={categories} className="categories-dropdown"
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse" && window.matchMedia("(min-width: 951px) and (hover: hover)").matches) {
                  event.currentTarget.open = true;
                }
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === "mouse" && window.matchMedia("(min-width: 951px) and (hover: hover)").matches &&
                    !event.currentTarget.querySelector(".menu-dropdown-content a:focus")) {
                  event.currentTarget.open = false;
                }
              }}>
              <summary className={path === url || path.startsWith("/menu/") ? "active" : ""}>
                Menu <Icon name="chevron" size={15} />
              </summary>
              <div className="menu-dropdown-content">
                <div>
                  <p>Categories</p>
                  <Link prefetch={false} href="/menu" onClick={close}>
                    <Icon name="menu" size={17} /> Full menu
                  </Link>
                  {CATEGORIES.map(c => (
                    <Link prefetch={false} key={c.slug} href={`/menu/${c.slug}`} onClick={close}>
                      <Icon name={categoryIcons[c.slug]} size={17} /> <span>{c.label}</span>
                    </Link>
                  ))}
                </div>
                <div>
                  <p>Ordering guides</p>
                  {guides.map(([href, name, icon]) => (
                    <Link prefetch={false} key={href} href={href} onClick={close}>
                      <Icon name={icon} size={17} /> <span>{name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </details>
          ) : (
            <Link key={url} prefetch={false} href={url} aria-current={url === path ? "page" : undefined} onClick={close}>
              {label}
            </Link>
          ))}
        </nav>
        <button type="button" className="mobile-toggle ml-auto" aria-label="Search menu" ref={searchButton}
          aria-expanded={open === "search"} aria-controls="header-search"
          onClick={() => {
            if (open === "search") return close();
            setOpen("search");
            requestAnimationFrame(() => document.getElementById("menu-search")?.focus());
          }}>
          <Icon name={open === "search" ? "close" : "search"} size={23}/>
        </button>
        <button type="button" className="mobile-toggle" aria-label="Navigation" ref={navButton}
          aria-controls="primary-nav" aria-expanded={open === "navigation"}
          onClick={() => setOpen(open === "navigation" ? null : "navigation")}>
          <Icon name={open === "navigation" ? "close" : "menu"} size={26}/>
        </button>
        <div id="header-search" data-open={open === "search"}>
          <SearchBox key={path} index={index} onSelect={close} />
        </div>
      </div>
    </header>
  );
}
