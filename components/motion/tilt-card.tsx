"use client";

import * as React from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { MOTION_SPRING, TILT_MAX_DEGREES } from "./defines";
import { useFinePointer } from "./use-fine-pointer";

type TiltCardProps = {
  children: React.ReactNode;
  className?: string;
};

/**
 * @description Tilts its content in 3D towards the pointer and settles back on
 * leave. Does nothing on touch devices or when reduced motion is preferred.
 * @param props Content and wrapper classes.
 * @returns The tilting wrapper.
 */
export function TiltCard({ children, className }: TiltCardProps) {
  const reducedMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const rotateX = useSpring(useMotionValue(0), MOTION_SPRING);
  const rotateY = useSpring(useMotionValue(0), MOTION_SPRING);
  const enabled = finePointer && !reducedMotion;

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(x * TILT_MAX_DEGREES * 2);
    rotateX.set(-y * TILT_MAX_DEGREES * 2);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  if (!enabled) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
        transformStyle: "preserve-3d",
      }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.div>
  );
}
