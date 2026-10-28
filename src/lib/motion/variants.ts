import type { Variants } from "motion/react";
import { duration, ease, stagger } from "./tokens";

/**
 * Shared variants. Only opacity and transform are animated.
 * Use them below the fold; above-the-fold text must stay visible
 * in server-rendered HTML (no hidden initial state before hydration).
 */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.reveal, ease: ease.outExpo },
  },
};

export const fade: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: duration.reveal, ease: ease.outExpo },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: stagger.base } },
};
