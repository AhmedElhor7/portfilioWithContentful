"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type SpotlightProps = React.ComponentProps<"div"> & {
  /** Element to render; use `article` for cards. */
  as?: "div" | "article";
};

/**
 * @description Surface with a glow and border highlight that follow the mouse.
 * It writes `--mx` / `--my` and `data-spotlight-active`, which the `.spotlight`
 * helper in `styles/utilities.css` turns into the effect. Touch input is ignored.
 * @param props Wrapper element, classes and div attributes.
 * @returns The spotlight surface.
 */
export function Spotlight({
  as: Tag = "div",
  className,
  onPointerMove,
  onPointerLeave,
  children,
  ...props
}: SpotlightProps) {
  const frame = React.useRef<number | null>(null);

  React.useEffect(
    () => () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    },
    [],
  );

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event);
    if (event.pointerType === "touch") return;

    const element = event.currentTarget;
    const { clientX, clientY } = event;
    if (frame.current !== null) cancelAnimationFrame(frame.current);

    frame.current = requestAnimationFrame(() => {
      const rect = element.getBoundingClientRect();
      element.style.setProperty("--mx", `${clientX - rect.left}px`);
      element.style.setProperty("--my", `${clientY - rect.top}px`);
      element.dataset.spotlightActive = "true";
    });
  };

  const handleLeave = (event: React.PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(event);
    delete event.currentTarget.dataset.spotlightActive;
  };

  return (
    <Tag
      {...props}
      className={cn("spotlight", className)}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
    </Tag>
  );
}
