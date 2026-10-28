"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

const loadFeatures = () => import("@/lib/motion/features").then((mod) => mod.default);

/**
 * Root motion setup.
 * - reducedMotion="user": transforms are skipped when the OS asks for reduced motion.
 * - LazyMotion strict: use `m.*` from "motion/react-m", never the full `motion.*` bundle.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadFeatures} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  );
}
