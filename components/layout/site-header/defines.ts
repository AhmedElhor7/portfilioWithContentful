/**
 * Primary navigation. The hash targets stay on the single page, and each href
 * is prefixed with the active locale at render time. Labels come from the
 * `header.nav` dictionary entry with the same key.
 */
export const SITE_NAV_ITEMS = [
  { key: "home", href: "/" },
  { key: "work", href: "/#work" },
  { key: "contact", href: "/#contact" },
] as const;

/** Scroll distance, in pixels, before the header gains its border and blur. */
export const HEADER_SCROLL_THRESHOLD = 12;

/** Id shared by the mobile navigation container and the menu button. */
export const MOBILE_NAV_ID = "mobile-nav";
