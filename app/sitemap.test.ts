import { afterEach, describe, expect, it, vi } from "vitest";
import sitemap from "./sitemap";

describe("sitemap", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("returns no entries when the site URL is not configured", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");

    expect(sitemap()).toEqual([]);
  });

  it("lists the homepage in every language when the site URL is configured", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://example.com");

    const entries = sitemap();
    const languages = { en: "https://example.com/", ar: "https://example.com/ar" };

    expect(entries).toHaveLength(2);
    expect(entries[0]).toMatchObject({ url: "https://example.com/", priority: 1, alternates: { languages } });
    expect(entries[1]).toMatchObject({ url: "https://example.com/ar", priority: 1, alternates: { languages } });
    expect(entries[0]?.lastModified).toBeInstanceOf(Date);
  });
});
