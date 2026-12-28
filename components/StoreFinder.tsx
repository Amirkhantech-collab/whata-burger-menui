"use client";

import { Icon } from "./Icons";

export default function StoreFinder() {
  return (
    <form className="store-finder" role="search" aria-label="Find a restaurant" onSubmit={event => {
      event.preventDefault();
      const location = (event.currentTarget.elements.namedItem("place") as HTMLInputElement).value.trim();
      const target = new URL("https://locations.whataburger.com/");
      target.search = new URLSearchParams({ q: location, qp: location, l: "en" }).toString();
      window.location.assign(target.href);
    }}>
      <label htmlFor="place">City and state or ZIP code</label>
      <div>
        <input id="place" type="search" placeholder="Corpus Christi, TX or 78412" required
          autoComplete="off" maxLength={80} pattern=".*\S.*" aria-describedby="place-note" />
        <button type="submit"><Icon name="pin" size={18}/> Find restaurants</button>
      </div>
      <p id="place-note">Opens Whataburger’s official finder with your search. This guide never requests GPS access.</p>
    </form>
  );
}
