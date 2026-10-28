import type { Transition } from "motion/react";

/** Durations in seconds. Keep in sync with CSS vars in globals.css. */
export const duration = {
  micro: 0.18,
  short: 0.26,
  reveal: 0.65,
  transition: 0.75,
} as const;

/** Cubic-bezier easings. Keep in sync with --ease-* in globals.css. */
export const ease = {
  outExpo: [0.16, 1, 0.3, 1],
  inOutQuart: [0.76, 0, 0.24, 1],
} as const satisfies Record<string, [number, number, number, number]>;

/** Springs for input-driven interactions (pointer, drag). */
export const spring = {
  magnetic: { type: "spring", stiffness: 260, damping: 18, mass: 0.4 },
  soft: { type: "spring", stiffness: 140, damping: 22, mass: 1 },
} as const satisfies Record<string, Transition>;

/** Delay between staggered children, in seconds. */
export const stagger = {
  tight: 0.04,
  base: 0.08,
  loose: 0.14,
} as const;
