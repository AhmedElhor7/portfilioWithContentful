/** Shared easing curve: a calm, decelerating "expo out". */
export const MOTION_EASE_OUT_EXPO: [number, number, number, number] = [
  0.16, 1, 0.3, 1,
];

/**
 * Motion's reduced-motion policy. `"user"` disables travel animations for
 * visitors who ask for reduced motion while keeping non-motion feedback.
 */
export const MOTION_REDUCED_POLICY = "user" as const;

/** Snappy spring used for hover and pointer-driven motion. */
export const MOTION_SPRING = {
  stiffness: 260,
  damping: 24,
  mass: 0.6,
} as const;

/** Softer spring for ambient followers such as the cursor ring. */
export const MOTION_SPRING_SOFT = {
  stiffness: 140,
  damping: 20,
  mass: 0.7,
} as const;

/** Maximum tilt in degrees for `TiltCard`. */
export const TILT_MAX_DEGREES = 7;

/** Fraction of the offset from its centre that a `Magnetic` element follows the pointer. */
export const MAGNETIC_STRENGTH = 0.28;

/** Delay between siblings revealed by `RevealItem`, in seconds. */
export const REVEAL_STAGGER = 0.07;

/** Characters shown while `ScrambleText` decodes. */
export const SCRAMBLE_GLYPHS = "01<>/\\_#$%&*+=?";

/** Total decode time for `ScrambleText`, in milliseconds. */
export const SCRAMBLE_DURATION_MS = 850;

/** Matches the fine, hovering pointers that get the cursor, tilt and magnetic effects. */
export const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
