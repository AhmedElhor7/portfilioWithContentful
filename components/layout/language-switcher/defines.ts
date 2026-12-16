import type { Locale } from "@/lib/i18n/config";

/** The language offered by the switcher for each active locale. */
export const LANGUAGE_SWITCHER_TARGETS: Record<Locale, Locale> = {
  en: "ar",
  ar: "en",
};
