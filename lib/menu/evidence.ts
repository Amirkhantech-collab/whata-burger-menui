import type { Evidence } from "./types";

/** The reference store for every location-scoped verification in this project. */
export const REFERENCE_STORE =
  "Whataburger #111, 1521 Airline Rd, Corpus Christi, TX 78412, USA";

/** The official menu entry point used for every 2026-11-22 verification session. */
export const OFFICIAL_MENU_URL = "https://whataburger.com/locations/111/menu";

/** The one category URL established verbatim during verification (Phase 4E–4I sessions). */
export const OFFICIAL_DRINKS_CATEGORY_URL =
  "https://whataburger.com/locations/111/menu/categories/drinks-and-shakes-8";

/**
 * Standard evidence record for a 2026-11-22 dialog-level verification at
 * Store #111. `sourceDetail` names the exact navigation path used.
 */
export function dialogEvidence(sourceDetail: string, sourceUrl: string | null = OFFICIAL_MENU_URL): Evidence {
  return {
    sourceType: "official-site-dialog",
    sourceDetail,
    sourceUrl,
    store: REFERENCE_STORE,
    verifiedOn: "2026-11-22",
  };
}

/** Evidence record for a header-level (no dialog) official page observation on 2026-11-22. */
export function pageEvidence(sourceDetail: string, sourceUrl: string | null = OFFICIAL_MENU_URL): Evidence {
  return {
    sourceType: "official-site-page",
    sourceDetail,
    sourceUrl,
    store: REFERENCE_STORE,
    verifiedOn: "2026-11-22",
  };
}

/** Evidence record for the 2026-10-21 official-app observations (price + calories only). */
export function appEvidence2026_10_21(sourceDetail: string): Evidence {
  return {
    sourceType: "official-app",
    sourceDetail,
    sourceUrl: null, // the app observation has no URL; marked missing rather than fabricated
    store: REFERENCE_STORE,
    verifiedOn: "2026-10-21",
  };
}
