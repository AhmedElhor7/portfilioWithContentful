"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { MOTION_EASE_OUT_EXPO, REVEAL_STAGGER } from "./defines";

type RevealItemProps = {
  children: React.ReactNode;
  className?: string;
  /** Position among siblings; later items start a little later. */
  index?: number;
  as?: "div" | "li";
};

/**
 * @description Fades and lifts one item into view the first time it scrolls in,
 * delayed by its position so grids and lists reveal as a staggered wave.
 * Renders a static element for reduced motion.
 * @param props Content, classes, sibling index and element type.
 * @returns The revealed element.
 */
export function RevealItem({
  children,
  className,
  index = 0,
  as = "div",
}: RevealItemProps) {
  const reducedMotion = useReducedMotion();
  const Tag = as === "li" ? motion.li : motion.div;

  if (reducedMotion) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.6,
        ease: MOTION_EASE_OUT_EXPO,
        delay: Math.min(index, 6) * REVEAL_STAGGER,
      }}
    >
      {children}
    </Tag>
  );
}
