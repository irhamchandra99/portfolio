"use client";

import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";

/**
 * Timeline rail. A static hairline is always there (no JS, reduced motion); a blue
 * line on top grows with native scroll progress through the list. Decorative only:
 * order is carried by the numbered list items.
 */
export function JourneyLine() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0, 1]);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-px bg-line">
      <m.div className="absolute inset-0 origin-top bg-blue" style={{ scaleY }} />
    </div>
  );
}
