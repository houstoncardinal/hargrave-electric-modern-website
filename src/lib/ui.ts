/** Window event that opens the Contact page form (detail: optional inquiry type). */
export const OPEN_CONTACT_EVENT = "hargrave:contact";
/** Window event that opens the site-wide search. */
export const OPEN_SEARCH_EVENT = "hargrave:search";

/**
 * Opens the Contact page at its form from anywhere, with the inquiry type chosen. Safe to pass
 * directly as an onClick handler; only a string argument is treated as the inquiry type.
 */
export const openContact = (type?: unknown) =>
  window.dispatchEvent(
    new CustomEvent(OPEN_CONTACT_EVENT, { detail: typeof type === "string" ? type : undefined }),
  );

/** Opens the site-wide search. */
export const openSearch = () => window.dispatchEvent(new Event(OPEN_SEARCH_EVENT));
