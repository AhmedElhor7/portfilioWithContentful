/** Anchor id for the opening section. */
export const HERO_SECTION_ID = "top";

/** Contentful Image API options for the portrait. Below the `lg` breakpoint it
 * spans the column up to 28rem; from `lg` it fills the hero's right column
 * (about 25rem at the widest shell). */
export const HERO_PROFILE_IMAGE = {
  renderedWidth: 480,
  quality: 74,
  sizes: "(min-width: 1024px) 25rem, min(28rem, 100vw)",
} as const;

/** Trailing headline words that get the neon gradient fill. */
export const HERO_HIGHLIGHT_WORDS = 2;
