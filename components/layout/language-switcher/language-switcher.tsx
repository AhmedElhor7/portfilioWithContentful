"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/components/i18n/i18n-provider";
import {
  formatMessage,
  LOCALE_SETTINGS,
  localizeHref,
} from "@/lib/i18n/config";
import { cn } from "@/lib/utils";
import { LANGUAGE_SWITCHER_TARGETS } from "./defines";
import type { LanguageSwitcherProps } from "./types";

/**
 * @description Links to the same page in the other language. The visible text
 * is the target language's own name, marked with its `lang` so screen readers
 * pronounce it correctly. Language changes intentionally remove the current
 * in-page anchor so the translated page opens at the top.
 * @param props Optional extra classes.
 * @returns The language switch link.
 */
export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const { locale, dictionary } = useI18n();
  const pathname = usePathname() ?? "/";
  const target = LANGUAGE_SWITCHER_TARGETS[locale];
  const targetSettings = LOCALE_SETTINGS[target];
  const href = localizeHref(pathname, target);

  React.useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [locale]);

  const scrollToTop = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  };

  return (
    <Link
      href={href}
      hrefLang={target}
      onClick={scrollToTop}
      aria-label={formatMessage(dictionary.languageSwitcher.switchTo, {
        language: targetSettings.nativeName,
      })}
      className={cn(
        "border-border text-ink-soft hover:border-accent hover:text-accent hover:shadow-glow",
        "grid h-9 place-items-center rounded-full border px-3 text-[0.8125rem] leading-none",
        "transition-[color,border-color,box-shadow,transform] duration-300 outline-none active:scale-95",
        "focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className,
      )}
    >
      <span lang={target} dir={targetSettings.dir}>
        {targetSettings.nativeName}
      </span>
    </Link>
  );
}
