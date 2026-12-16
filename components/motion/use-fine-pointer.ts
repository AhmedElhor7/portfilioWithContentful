"use client";

import * as React from "react";
import { FINE_POINTER_QUERY } from "./defines";

function subscribe(onChange: () => void): () => void {
  const query = window.matchMedia(FINE_POINTER_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getSnapshot(): boolean {
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

/**
 * @description Whether the device has a hovering, precise pointer (a mouse or
 * trackpad). Pointer-driven effects such as tilt, magnetism and the custom
 * cursor are gated on this so touch devices never run them.
 * @returns `true` on fine-pointer devices; always `false` during server rendering.
 */
export function useFinePointer(): boolean {
  return React.useSyncExternalStore(subscribe, getSnapshot, () => false);
}
