"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { Code, Menu, X } from "lucide-react";
import { useI18n } from "@/components/i18n/i18n-provider";
import { LanguageSwitcher } from "@/components/layout/language-switcher/language-switcher";
import { ThemeToggle } from "@/components/layout/theme-toggle/theme-toggle";
import { formatMessage, localizeHref, stripLocale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";
import {
  HEADER_SCROLL_THRESHOLD,
  MOBILE_NAV_ID,
  SITE_NAV_ITEMS,
} from "./defines";
import type { SiteHeaderProps } from "./types";

/**
 * @description Compares a locale-free pathname with a locale-free nav href.
 * @param pathname Current pathname without the locale prefix.
 * @param href Nav href from `SITE_NAV_ITEMS`.
 * @returns Whether the item represents the current page.
 */
function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  if (href.startsWith("/#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * @description Sticky site header with the primary navigation, language
 * switcher, theme toggle and a mobile menu. The collapsed menu is inert so keyboard users cannot tab into it.
 * @param props Site name from Contentful and whether a Work section is published.
 * @returns The header landmark.
 */
export function SiteHeader({ siteName = "", hasWork = true }: SiteHeaderProps) {
  const { locale, dir, dictionary } = useI18n();
  const copy = dictionary.header;
  const pathname = stripLocale(usePathname() ?? "/");
  const reducedMotion = useReducedMotion();
  // The mobile links slide in from the inline start, which is the right in RTL.
  const menuOffset = dir === "rtl" ? 12 : -12;
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const toggleRef = React.useRef<HTMLButtonElement>(null);
  const { scrollY } = useScroll();
  const navItems = React.useMemo(
    () =>
      SITE_NAV_ITEMS.filter((item) => hasWork || item.key !== "work").map(
        (item) => ({
          ...item,
          label: copy.nav[item.key],
          localizedHref: localizeHref(item.href, locale),
        }),
      ),
    [copy, hasWork, locale],
  );

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > HEADER_SCROLL_THRESHOLD);
  });

  React.useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      toggleRef.current?.focus();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-500",
        // Hairline neon underline that fades in once the page scrolls.
        "after:pointer-events-none after:absolute after:inset-x-0 after:bottom-[-1px] after:h-px after:bg-[image:var(--gradient-neon)] after:transition-opacity after:duration-500",
        scrolled || menuOpen
          ? "glass border-border shadow-lift after:opacity-50"
          : "border-transparent after:opacity-0",
      )}
    >
      <div className="shell flex h-16 items-center justify-between gap-6">
        <Link
          href={localizeHref("/", locale)}
          aria-label={
            siteName
              ? formatMessage(copy.homeWithName, { name: siteName })
              : copy.home
          }
          className="group flex items-center gap-2 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/45"
        >
          <span className="font-display text-[1.05rem] leading-none font-semibold tracking-[-0.02em]">
            {siteName}
          </span>
          <Code
            aria-hidden
            className="text-accent size-5 shrink-1 drop-shadow-[0_0_6px_var(--accent)] transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110"
          />
        </Link>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label={copy.primaryNav}
        >
          {navItems.map((item) => {
            const active = isActive(pathname, item.href);

            return (
              <Link
                key={item.key}
                href={item.localizedHref}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-3.5 py-2 font-mono text-[0.75rem] tracking-[0.1em] uppercase transition-colors duration-300",
                  "focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none",
                  active
                    ? "text-accent"
                    : "text-muted-foreground hover:text-ink",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="bg-accent/10 ring-accent/30 absolute inset-0 -z-10 rounded-full shadow-glow ring-1"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls={MOBILE_NAV_ID}
            aria-label={menuOpen ? copy.closeMenu : copy.openMenu}
            className={cn(
              "border-border text-ink hover:border-accent hover:text-accent grid size-9 place-items-center rounded-full border active:scale-90",
              "transition-colors duration-300 outline-none md:hidden",
              "focus-visible:ring-2 focus-visible:ring-ring/45",
            )}
          >
            {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      <motion.div
        id={MOBILE_NAV_ID}
        initial={false}
        animate={{ height: menuOpen ? "auto" : 0, opacity: menuOpen ? 1 : 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        inert={!menuOpen}
        aria-hidden={!menuOpen}
        className="overflow-hidden md:hidden"
      >
        <nav
          className="shell flex flex-col gap-1 py-4"
          aria-label={copy.mobileNav}
        >
          {navItems.map((item, index) => (
            <motion.div
              key={item.key}
              initial={reducedMotion ? false : { opacity: 0, x: menuOffset }}
              animate={{
                opacity: menuOpen ? 1 : 0,
                x: menuOpen ? 0 : menuOffset,
              }}
              transition={{
                duration: 0.35,
                delay: menuOpen ? index * 0.05 : 0,
              }}
            >
              <Link
                href={item.localizedHref}
                onClick={() => setMenuOpen(false)}
                aria-current={
                  isActive(pathname, item.href) ? "page" : undefined
                }
                className={cn(
                  "font-display text-[1.6rem] tracking-[-0.02em] transition-colors",
                  isActive(pathname, item.href)
                    ? "text-accent"
                    : "text-ink hover:text-accent",
                )}
              >
                {item.label}
              </Link>
            </motion.div>
          ))}
        </nav>
      </motion.div>
    </header>
  );
}
