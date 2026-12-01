import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, hasLocale, stripLocale } from "@/lib/i18n/config";

/**
 * @description Maps URLs to the `[lang]` route segment. English keeps its
 * existing unprefixed URLs (rewritten internally to `/en`), `/en/...` redirects
 * to the unprefixed URL so each page has one address, and other locales such as
 * `/ar` pass through.
 * @param request The incoming request.
 * @returns A rewrite, a redirect, or `undefined` to continue.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [, first] = pathname.split("/");

  if (first === DEFAULT_LOCALE) {
    const url = request.nextUrl.clone();
    url.pathname = stripLocale(pathname);
    return NextResponse.redirect(url, 308);
  }

  if (hasLocale(first)) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip API routes, Next.js internals and files such as favicon.ico,
  // robots.txt and sitemap.xml.
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
