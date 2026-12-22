import { describe, expect, it } from "vitest";
import {
  formatMessage,
  localeFromAcceptLanguage,
  LOCALE_SETTINGS,
  localizeHref,
  stripLocale,
} from "./config";

describe("i18n config", () => {
  it("keeps English unprefixed and prefixes Arabic, preserving the hash", () => {
    expect(localizeHref("/#work", "en")).toBe("/#work");
    expect(localizeHref("/#work", "ar")).toBe("/ar#work");
    expect(localizeHref("/ar/page", "en")).toBe("/page");
    expect(localizeHref("/", "ar")).toBe("/ar");
  });

  it("leaves external and hash-only hrefs untouched", () => {
    expect(localizeHref("https://github.com/x", "ar")).toBe("https://github.com/x");
    expect(localizeHref("#contact", "ar")).toBe("#contact");
  });

  it("strips a leading locale segment only", () => {
    expect(stripLocale("/ar")).toBe("/");
    expect(stripLocale("/ar/page")).toBe("/page");
    expect(stripLocale("/arabic")).toBe("/arabic");
  });

  it("reads the locale from Accept-Language and falls back to English", () => {
    expect(localeFromAcceptLanguage("ar")).toBe("ar");
    expect(localeFromAcceptLanguage("ar-EG,ar;q=0.9")).toBe("ar");
    expect(localeFromAcceptLanguage("fr-FR")).toBe("en");
    expect(localeFromAcceptLanguage(null)).toBe("en");
  });

  it("maps interface locales to the configured Contentful locales", () => {
    expect(LOCALE_SETTINGS.en.contentfulLocale).toBe("en-US");
    expect(LOCALE_SETTINGS.ar.contentfulLocale).toBe("ar-EG");
  });

  it("fills placeholders", () => {
    expect(formatMessage("{a} and {b}", { a: "x", b: "y" })).toBe("x and y");
  });
});
