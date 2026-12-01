"use client";

import * as React from "react";
import { DEFAULT_LOCALE, LOCALE_SETTINGS, type Locale, type TextDirection } from "@/lib/i18n/config";
import { en, type Dictionary } from "@/lib/i18n/dictionaries/en";

interface I18nContextValue {
  locale: Locale;
  dir: TextDirection;
  dictionary: Dictionary;
}

const I18nContext = React.createContext<I18nContextValue>({
  locale: DEFAULT_LOCALE,
  dir: LOCALE_SETTINGS[DEFAULT_LOCALE].dir,
  dictionary: en,
});

/**
 * @description Shares the active locale and its dictionary with Client
 * Components. The server layout passes only the active dictionary, so the
 * browser never downloads other languages. Without a provider the context
 * falls back to English.
 * @param props Active locale, its dictionary and the subtree.
 * @returns The provider.
 */
export function I18nProvider({
  locale,
  dictionary,
  children,
}: {
  locale: Locale;
  dictionary: Dictionary;
  children: React.ReactNode;
}) {
  const value = React.useMemo(
    () => ({ locale, dir: LOCALE_SETTINGS[locale].dir, dictionary }),
    [locale, dictionary],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

/**
 * @description Reads the active locale, text direction and dictionary.
 * @returns The current i18n context.
 */
export function useI18n(): I18nContextValue {
  return React.useContext(I18nContext);
}
