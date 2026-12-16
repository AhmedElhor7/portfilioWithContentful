"use client";

import * as React from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { cn } from "@/lib/utils";
import { MAGNETIC_STRENGTH, MOTION_SPRING } from "./defines";
import { useFinePointer } from "./use-fine-pointer";

type MagneticProps = {
  children: React.ReactNode;
  className?: string;
};

/**
 * @description Pulls its content slightly towards the pointer while it hovers
 * and springs back on leave. Inert on touch devices and for reduced motion.
 * @param props Content and wrapper classes.
 * @returns The magnetic wrapper.
 */
export function Magnetic({ children, className }: MagneticProps) {
  const reducedMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const x = useSpring(useMotionValue(0), MOTION_SPRING);
  const y = useSpring(useMotionValue(0), MOTION_SPRING);

  if (!finePointer || reducedMotion) {
    return <span className={cn("inline-block", className)}>{children}</span>;
  }

  const handleMove = (event: React.PointerEvent<HTMLSpanElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * MAGNETIC_STRENGTH);
    y.set((event.clientY - (rect.top + rect.height / 2)) * MAGNETIC_STRENGTH);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      className={cn("inline-block", className)}
      style={{ x, y }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.span>
  );
}
