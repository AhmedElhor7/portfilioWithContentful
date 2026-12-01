/** Supported interface languages. The first one is the default. */
export const LOCALES = ["en", "ar"] as const;

export type Locale = (typeof LOCALES)[number];

/** English stays at the unprefixed URLs; other locales live under `/{locale}`. */
export const DEFAULT_LOCALE: Locale = "en";

export type TextDirection = "ltr" | "rtl";

interface LocaleSettings {
  /** Name of the language in that language, used by the switcher. */
  nativeName: string;
  dir: TextDirection;
  /** Open Graph `og:locale` value. */
  openGraphLocale: string;
  /** BCP 47 tag used for speech recognition. */
  speechLang: string;
  /**
   * Contentful locale code. `null` means the space default locale, which keeps
   * the existing English requests unchanged.
   */
  contentfulLocale: string | null;
}

export const LOCALE_SETTINGS: Record<Locale, LocaleSettings> = {
  en: {
    nativeName: "English",
    dir: "ltr",
    openGraphLocale: "en_US",
    speechLang: "en-US",
    contentfulLocale: null,
  },
  ar: {
    nativeName: "العربية",
    dir: "rtl",
    openGraphLocale: "ar_AR",
    speechLang: "ar-EG",
    contentfulLocale: "ar",
  },
};

/**
 * @description Narrows an untrusted value to a supported locale.
 * @param value Route parameter, header value or request field.
 * @returns Whether the value is a supported locale.
 */
export function hasLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/**
 * @description Removes a leading locale segment from a pathname.
 * @param pathname A pathname such as `/ar` or `/ar/anything`.
 * @returns The pathname without the locale prefix, always starting with `/`.
 */
export function stripLocale(pathname: string): string {
  const [, first, ...rest] = pathname.split("/");

  if (hasLocale(first)) {
    return `/${rest.join("/")}`;
  }

  return pathname || "/";
}

/**
 * @description Prefixes an in-site href with the locale segment. The default
 * locale stays unprefixed, and hash-only or external hrefs are returned as is.
 * @param href An absolute in-site href such as `/`, `/#work` or `/page`.
 * @param locale Target locale.
 * @returns The localized href.
 */
export function localizeHref(href: string, locale: Locale): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;

  const hashIndex = href.indexOf("#");
  const path = hashIndex === -1 ? href : href.slice(0, hashIndex);
  const hash = hashIndex === -1 ? "" : href.slice(hashIndex);
  const basePath = stripLocale(path || "/");

  if (locale === DEFAULT_LOCALE) return `${basePath}${hash}`;

  const localizedPath = basePath === "/" ? `/${locale}` : `/${locale}${basePath}`;
  return `${localizedPath}${hash}`;
}

/**
 * @description Picks the interface locale from an `Accept-Language` header.
 * Only the first, highest-priority language is considered.
 * @param header Raw header value.
 * @returns The matching locale, or the default locale.
 */
export function localeFromAcceptLanguage(header: string | null): Locale {
  const primary = header?.split(",")[0]?.split(";")[0]?.trim().split("-")[0]?.toLowerCase();
  return hasLocale(primary) ? primary : DEFAULT_LOCALE;
}

/**
 * @description Replaces `{name}` placeholders in a dictionary message.
 * @param template Message with placeholders.
 * @param values Replacement values keyed by placeholder name.
 * @returns The formatted message.
 */
export function formatMessage(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
