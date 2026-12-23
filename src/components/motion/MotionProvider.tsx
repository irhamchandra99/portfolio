"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import { useEffect, type ReactNode } from "react";
import { READY_ATTR, resumeAfterLateHydration } from "@/lib/motion/ready";

const loadFeatures = () => import("@/lib/motion/features").then((mod) => mod.default);

/**
 * Root motion setup.
 * - reducedMotion="user": transforms are skipped when the OS asks for reduced motion.
 * - LazyMotion strict: use `m.*` from "motion/react-m", never the full `motion.*` bundle.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  // Tells the pre-paint fallback timer in layout.tsx that the app hydrated.
  useEffect(() => {
    document.documentElement.setAttribute(READY_ATTR, "");
    resumeAfterLateHydration();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadFeatures} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  );
}
