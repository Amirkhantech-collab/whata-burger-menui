const paths = {
  calculator: <><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 7h8M8 12h.2M12 12h.2M16 12h.2M8 17h.2M12 17h.2M16 17h.2"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  search: <><circle cx="10.5" cy="10.5" r="7" /><path d="m16 16 5 5" /></>,
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  close: <path d="m5 5 14 14M5 19 19 5" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  arrow: <path d="M3.5 12h17m-7-7 7 7-7 7" />,
  tag: <><path d="M3 4a1 1 0 0 1 1-1h8l9 9-9 9-9-9z" /><circle cx="8.4" cy="8.4" r="1" /></>,
  pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></>,
  flame: <path d="M12 22a8 8 0 0 1-8-8c0-3 1.5-5 4-8 0 3 1 4 2 5 2-2 3.5-5 3-9 4 3 7 8 7 12a8 8 0 0 1-8 8Z" />,
  print: <><path d="M6 8V3h12v5M6 17H3v-6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6h-3"/><path d="M6 14h12v7H6zm11-3h1"/></>,
  info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></>,
  burger: <><path d="M4 10a8 6 0 0 1 16 0H4Zm-1 4h18M4 18h16l-1 2H5l-1-2Z"/><path d="M9 7h.01m3-1h.01m3 1h.01"/></>,
  chicken: <path d="M13 4a6 6 0 0 1 8 6c0 3.7-3 6-6.3 6-.8 0-1.6.3-2.1.9l-3.3 3.3a2 2 0 1 1-2.8-2.8 2 2 0 1 1-2.8-2.8l3.3-3.3c.6-.5.9-1.3.9-2.1 0-2.5 2.1-4.6 5.1-5.2Z"/>,
  sunrise: <><path d="M3 18h18M6 15a6 6 0 0 1 12 0M12 3v3M4 7l2 2m14-2-2 2"/></>,
  fries: <><path d="M5 11h14l-1 9H6l-1-9ZM7 11 6 5m4 6V3m4 8 1-7m2 7 2-5"/></>,
  drink: <><path d="M6 8h12l-2 13H8L6 8ZM5 8h14M12 8l2-5h4"/></>,
  dessert: <><circle cx="12" cy="12" r="8"/><path d="M9 8h.01m5 1h.01m-4 4h.01m5 2h.01m-6 1h.01"/></>,
  kids: <><path d="M5 9h14l1 11H4L5 9Zm3 0V7a4 4 0 0 1 8 0v2M9 15q3 3 6 0"/><path d="M9 12h.01m6 0h.01"/></>,
  book: <path d="M12 6v14m0-14C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Z"/>,
  shake: <><path d="M7 9h10l-2 11H9L7 9Zm5 0 2-6h3M6 9h12M10 14h4"/></>,
  tray: <><path d="M3 16h18m-16-1a7 7 0 0 1 14 0m-7-7V6m-8 13h16"/></>,
  group: <><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2m1-15a3 3 0 0 1 0 6m3 9v-2a6 6 0 0 0-2-4.5"/></>,
  sauce: <><path d="M12 3c2 3 6 7 6 11a6 6 0 1 1-12 0c0-4 4-8 6-11Z"/><path d="M9 15c0 1.6 1.4 3 3 3"/></>,
  spark: <><path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8L12 3Zm6 13v4m-2-2h4"/></>,
};

export type IconName = keyof typeof paths;

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

export function Brand() {
  return (
    <span className="brand">
      <svg aria-hidden="true" width="48" height="46" viewBox="0 0 54 52" fill="currentColor">
        <path d="M4 19C4 10 14 3 27 3s23 7 23 16c0 1.3-1 2-2.5 2h-41C5 21 4 20.3 4 19Z" />
        <path d="M15 13l2-1m9-3h2m9 3 2 1" stroke="var(--cream)" strokeWidth="2.7" strokeLinecap="round" />
        <path d="M4 26c6-5 10 5 17 0s11 5 17 0 8 2 12 0" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
        <rect x="2" y="31" width="50" height="7" rx="3.5" />
        <path d="M4 41h46c0 5-3 8-8 8H12c-5 0-8-3-8-8Z" />
      </svg>
      <span>Whataburger <span>Menu Guide</span></span>
    </span>
  );
}
