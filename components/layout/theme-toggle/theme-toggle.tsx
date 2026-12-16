"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/components/i18n/i18n-provider";
import {
  readTheme,
  serverTheme,
  subscribeToTheme,
  syncTheme,
  writeTheme,
} from "@/components/layout/theme-store";
import { THEME_REVEAL_MS } from "./defines";
import type { ThemeToggleProps } from "./types";

/**
 * @description Toggles between the light and dark tokens. The theme is dark by
 * default; a toggle choice lasts for the visit, including across
 * language switches. The new theme reveals
 * as a circle from the button where View Transitions are supported. The
 * accessible name states the action, and the reveal and icon swap are skipped
 * when the visitor prefers reduced motion.
 * @param props Optional extra classes.
 * @returns The theme toggle button.
 */
export function ThemeToggle({ className }: ThemeToggleProps) {
  const theme = React.useSyncExternalStore(
    subscribeToTheme,
    readTheme,
    serverTheme,
  );
  const reducedMotion = useReducedMotion();
  const { locale, dictionary } = useI18n();
  const labels = dictionary.themeToggle;
  const isDark = theme === "dark";

  // Before paint, so switching language never flashes the other theme.
  React.useLayoutEffect(() => {
    syncTheme();
  }, [locale]);

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const next = isDark ? "light" : "dark";

    if (reducedMotion || typeof document.startViewTransition !== "function") {
      writeTheme(next);
      return;
    }

    // The new theme grows as a circle from the button; the browser snapshots both themes.
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y),
    );
    const root = document.documentElement;

    root.classList.add("theme-transition");
    const transition = document.startViewTransition(() => writeTheme(next));

    transition.ready
      .then(() =>
        root.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: THEME_REVEAL_MS,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        ),
      )
      .catch(() => {});
    transition.finished.finally(() =>
      root.classList.remove("theme-transition"),
    );
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? labels.toLight : labels.toDark}
      className={cn(
        "border-border text-ink-soft hover:border-accent hover:text-accent hover:shadow-glow",
        "relative grid size-9 place-items-center overflow-hidden rounded-full border",
        "transition-[color,border-color,box-shadow,transform] duration-300 outline-none active:scale-90",
        "focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className,
      )}
    >
      <AnimatePresence initial={false} mode="wait">
        <motion.span
          key={theme}
          initial={reducedMotion ? false : { y: 14, opacity: 0, rotate: -35 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={reducedMotion ? undefined : { y: -14, opacity: 0, rotate: 35 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="grid place-items-center"
        >
          {isDark ? (
            <Moon aria-hidden className="size-4" />
          ) : (
            <Sun aria-hidden className="size-4" />
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
