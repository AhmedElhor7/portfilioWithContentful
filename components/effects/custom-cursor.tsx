"use client";

import * as React from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { MOTION_SPRING, MOTION_SPRING_SOFT } from "@/components/motion/defines";
import { useFinePointer } from "@/components/motion/use-fine-pointer";

const INTERACTIVE =
  "a, button, [role='button'], summary, label[for], input[type='submit']";
const NATIVE_CURSOR = "input, textarea, select, [contenteditable='true']";

/**
 * @description Neon dot with a trailing ring that grows over interactive
 * elements. Rendered only for fine pointers without reduced motion; the system
 * cursor stays visible so nothing depends on this layer, and it is restored
 * over text fields.
 * @returns The cursor layers, or nothing on touch devices.
 */
export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const active = finePointer && !reducedMotion;
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const dotX = useSpring(x, MOTION_SPRING);
  const dotY = useSpring(y, MOTION_SPRING);
  const ringX = useSpring(x, MOTION_SPRING_SOFT);
  const ringY = useSpring(y, MOTION_SPRING_SOFT);
  const [hovering, setHovering] = React.useState(false);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    if (!active) return;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);

      const target = event.target instanceof Element ? event.target : null;
      setHovering(
        Boolean(target?.closest(INTERACTIVE)) &&
          !target?.closest(NATIVE_CURSOR),
      );
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [active, x, y]);

  if (!active) return null;

  return (
    <div
      aria-hidden
      style={{ opacity: visible ? 1 : 0, transition: "opacity 0.3s" }}
    >
      <motion.div
        className="cursor-ring"
        data-hovering={hovering}
        style={{ x: ringX, y: ringY }}
      />
      <motion.div className="cursor-dot" style={{ x: dotX, y: dotY }} />
    </div>
  );
}
