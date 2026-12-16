import type { Metadata, Viewport } from "next";
import {
  IBM_Plex_Sans_Arabic,
  Inter,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { Chatbot } from "@/components/chatbot/chatbot";
import { AuroraBackground } from "@/components/effects/aurora-background";
import { CustomCursor } from "@/components/effects/custom-cursor";
import { ScrollProgress } from "@/components/effects/scroll-progress";
import { I18nProvider } from "@/components/i18n/i18n-provider";
import { MotionProvider } from "@/components/motion/motion-provider";
import { SiteHeader } from "@/components/layout/site-header/site-header";
import { SiteFooter } from "@/components/layout/site-footer/site-footer";
import { themeScript } from "@/components/layout/theme-script";
import {
  getProjects,
  getSiteSettings,
  resolveSiteDescription,
} from "@/lib/contentful/portfolio";
import {
  DEFAULT_LOCALE,
  hasLocale,
  LOCALE_SETTINGS,
  LOCALES,
  localizeHref,
  type Locale,
} from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { hasPublishedWork } from "@/lib/portfolio";
import { getSiteUrl } from "@/lib/site-url";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

/**
 * Typeface for Arabic-language content (see `globals.css`). It covers the
 * Latin names inside Arabic text too, and English pages never use it, so they
 * never download it.
 */
const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
  preload: false,
});

/** Both locales are prerendered; any other first segment is a 404. */
export const dynamicParams = false;

export function generateStaticParams(): { lang: Locale }[] {
  return LOCALES.map((lang) => ({ lang }));
}

/**
 * @description Reads and validates the locale route parameter.
 * @param params The `[lang]` route parameters.
 * @returns The supported locale.
 */
async function resolveLocale(
  params: Promise<{ lang: string }>,
): Promise<Locale> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return lang;
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const settings = await getSiteSettings(locale);
  const copy = getDictionary(locale).metadata;

  const siteUrl = getSiteUrl();
  const siteName = settings?.siteName || copy.fallbackSiteName;
  const professionalTitle = settings?.professionalTitle ?? "";
  const title = professionalTitle
    ? `${siteName} — ${professionalTitle}`
    : siteName;
  const description = resolveSiteDescription(settings);
  const ogImage = settings?.ogImage;

  return {
    ...(siteUrl ? { metadataBase: siteUrl } : {}),
    title: {
      default: title,
      template: `%s — ${siteName}`,
    },
    ...(description ? { description } : {}),
    keywords: [
      copy.keyword,
      professionalTitle || copy.fallbackRole,
      "react",
      "next.js",
      "angular",
      "typescript",
      "contentful",
    ],
    authors: [{ name: siteName }],
    ...(siteUrl
      ? {
          alternates: {
            canonical: localizeHref("/", locale),
            languages: {
              ...Object.fromEntries(
                LOCALES.map((lang) => [lang, localizeHref("/", lang)]),
              ),
              "x-default": localizeHref("/", DEFAULT_LOCALE),
            },
          },
        }
      : {}),
    openGraph: {
      type: "website",
      ...(siteUrl
        ? { url: new URL(localizeHref("/", locale), siteUrl).toString() }
        : {}),
      locale: LOCALE_SETTINGS[locale].openGraphLocale,
      alternateLocale: LOCALES.filter((lang) => lang !== locale).map(
        (lang) => LOCALE_SETTINGS[lang].openGraphLocale,
      ),
      title,
      ...(description ? { description } : {}),
      siteName,
      ...(ogImage
        ? {
            images: [
              {
                url: ogImage.url,
                width: ogImage.width,
                height: ogImage.height,
                alt: ogImage.alt,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: ogImage ? "summary_large_image" : "summary",
      title,
      ...(description ? { description } : {}),
      ...(ogImage ? { images: [ogImage.url] } : {}),
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f8fc" },
    { media: "(prefers-color-scheme: dark)", color: "#070b16" },
  ],
};

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const locale = await resolveLocale(params);
  const dictionary = getDictionary(locale);
  const [settings, projects] = await Promise.all([
    getSiteSettings(locale),
    getProjects(locale),
  ]);

  const siteName = settings?.siteName || "";
  const contactEmail = settings?.contactEmail || "";
  const gitHubUrl = settings?.gitHubUrl ?? null;
  const linkedInUrl = settings?.linkedInUrl ?? null;
  const hasWork = hasPublishedWork(projects);

  return (
    <html
      lang={locale}
      dir={LOCALE_SETTINGS[locale].dir}
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${ibmPlexSansArabic.variable} dark font-sans`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="grain flex min-h-dvh flex-col" suppressHydrationWarning>
        <I18nProvider locale={locale} dictionary={dictionary}>
          <MotionProvider>
            <a
              href="#main"
              className="bg-ink text-paper focus:ring-ring sr-only rounded-full px-4 py-2 font-mono text-[0.75rem] tracking-[0.1em] uppercase focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[100] focus:ring-2"
            >
              {dictionary.layout.skipToContent}
            </a>
            <AuroraBackground />
            <ScrollProgress />
            <CustomCursor />
            <SiteHeader siteName={siteName} hasWork={hasWork} />
            <main id="main" className="flex-1 overflow-x-clip">
              {children}
            </main>
            <SiteFooter
              siteName={siteName}
              contactEmail={contactEmail}
              gitHubUrl={gitHubUrl}
              linkedInUrl={linkedInUrl}
              locale={locale}
            />
            <Chatbot ownerName={siteName} />
          </MotionProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
