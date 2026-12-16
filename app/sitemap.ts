import type { MetadataRoute } from "next";
import { LOCALES, localizeHref } from "@/lib/i18n/config";
import { getSiteUrl } from "@/lib/site-url";

/**
 * @description Minimal sitemap for this single-page portfolio: one homepage
 * entry per language, each listing its translations. Returns no entries when
 * the deployment URL is not configured, matching the rule `getSiteUrl` already
 * follows elsewhere: never publish a placeholder host (such as `localhost`).
 * @returns The sitemap entries, or an empty list when the site URL is unset.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  if (!siteUrl) return [];

  const urlFor = (locale: (typeof LOCALES)[number]) => new URL(localizeHref("/", locale), siteUrl).toString();
  const languages = Object.fromEntries(LOCALES.map((locale) => [locale, urlFor(locale)]));
  const lastModified = new Date();

  return LOCALES.map((locale) => ({
    url: urlFor(locale),
    lastModified,
    changeFrequency: "monthly",
    priority: 1,
    alternates: { languages },
  }));
}
