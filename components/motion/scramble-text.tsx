"use client";

import * as React from "react";
import { useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { SCRAMBLE_DURATION_MS, SCRAMBLE_GLYPHS } from "./defines";

type ScrambleTextProps = {
  text: string;
  className?: string;
  duration?: number;
};

/** Scrambling only makes sense for plain Latin text; Arabic joins would break. */
const SCRAMBLEABLE = /^[\p{Script=Latin}\p{N}\p{P}\s]+$/u;

/**
 * @description Decodes a string from random glyphs into the real text, left to
 * right, the first time it scrolls into view. The real text always stays in the
 * DOM and keeps the layout, so the effect never shifts content or hides it from
 * assistive technology; the scrambled glyphs are an `aria-hidden` overlay.
 * Skipped for reduced motion and for non-Latin text.
 * @param props Text to show, classes and optional decode duration in milliseconds.
 * @returns The text with the decode effect.
 */
export function ScrambleText({
  text,
  className,
  duration = SCRAMBLE_DURATION_MS,
}: ScrambleTextProps) {
  const reducedMotion = useReducedMotion();
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [frame, setFrame] = React.useState<string | null>(null);
  const enabled = !reducedMotion && SCRAMBLEABLE.test(text);

  React.useEffect(() => {
    if (!enabled || !inView) return;

    const start = performance.now();
    let raf = 0;
    let last = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      if (progress >= 1) {
        setFrame(null);
        return;
      }

      if (now - last > 40) {
        last = now;
        const resolved = Math.floor(progress * text.length);
        setFrame(
          Array.from(text, (char, index) =>
            index < resolved || /\s/.test(char)
              ? char
              : SCRAMBLE_GLYPHS[
                  Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)
                ],
          ).join(""),
        );
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [enabled, inView, text, duration]);

  return (
    <span ref={ref} className={cn("relative block", className)}>
      <span className={frame === null ? undefined : "opacity-0"}>{text}</span>
      {frame === null ? null : (
        <span aria-hidden className="absolute inset-0 text-accent">
          {frame}
        </span>
      )}
    </span>
  );
}
