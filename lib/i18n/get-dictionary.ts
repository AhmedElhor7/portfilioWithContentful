import { DEFAULT_LOCALE, type Locale } from "./config";
import { ar } from "./dictionaries/ar";
import { en, type Dictionary } from "./dictionaries/en";

const DICTIONARIES: Record<Locale, Dictionary> = { en, ar };

/**
 * @description Interface copy for a locale. Import this only from server code
 * (Server Components, route handlers, Contentful helpers) so client bundles do
 * not ship every language; Client Components read their dictionary from
 * `I18nProvider` instead.
 * @param locale Requested locale; defaults to English.
 * @returns The locale's dictionary.
 */
export function getDictionary(locale: Locale = DEFAULT_LOCALE): Dictionary {
  return DICTIONARIES[locale];
}

export type { Dictionary };
