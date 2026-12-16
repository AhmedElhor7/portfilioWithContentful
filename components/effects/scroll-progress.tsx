"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/**
 * @description Thin neon bar across the top of the page that fills as the
 * visitor scrolls. Grows from the inline start, so it mirrors in RTL.
 * @returns The progress bar, hidden from assistive technology.
 */
export function ScrollProgress() {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    mass: 0.4,
  });

  return (
    <motion.div
      aria-hidden
      className="scroll-progress"
      style={{ scaleX: reducedMotion ? scrollYProgress : scaleX }}
    />
  );
}
