"use client";

import { stagger, useAnimate, useInView, type AnimationSequence } from "motion/react";
import { useEffect, type ComponentPropsWithoutRef } from "react";
import { SCOPE_ATTR, canAnimateEntrance } from "@/lib/motion/ready";
import { duration, ease } from "@/lib/motion/tokens";

type InViewRevealProps = ComponentPropsWithoutRef<"div"> & {
  /** Fraction of the wrapper that must be visible before the reveal starts. */
  amount?: number;
};

/**
 * Plays a one-time entrance for `[data-reveal]` descendants when the wrapper enters
 * the viewport: "fade" (opacity), "word" (masked slide-up, staggered), "rise"
 * (opacity + lift, staggered). Start states live in globals.css under `.motion-ok`,
 * so content is visible without JS and with reduced motion. Do not nest.
 */
export function InViewReveal({ amount = 0.35, ...props }: InViewRevealProps) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const inView = useInView(scope, { once: true, amount });

  useEffect(() => {
    const root = scope.current;
    if (!inView || !canAnimateEntrance(root)) return;
    const has = (selector: string) => root.querySelector(selector) !== null;
    const sequence: AnimationSequence = [];

    if (has("[data-reveal='fade']")) {
      sequence.push(["[data-reveal='fade']", { opacity: [0, 1] }, { duration: duration.reveal, ease: ease.outExpo }]);
    }
    if (has("[data-reveal='word']")) {
      sequence.push([
        "[data-reveal='word']",
        { y: ["110%", "0%"] },
        { duration: 0.9, ease: ease.outExpo, delay: stagger(0.08), at: sequence.length ? "-0.45" : 0 },
      ]);
    }
    if (has("[data-reveal='rise']")) {
      sequence.push([
        "[data-reveal='rise']",
        { opacity: [0, 1], y: [32, 0] },
        { duration: duration.transition, ease: ease.outExpo, delay: stagger(0.1), at: sequence.length ? "-0.5" : 0 },
      ]);
    }
    if (!sequence.length) return;

    const controls = animate(sequence);
    return () => controls.stop();
  }, [inView, animate, scope]);

  // DONE_ATTR may be added before this element hydrates (see resumeAfterLateHydration).
  return <div ref={scope} {...{ [SCOPE_ATTR]: "" }} suppressHydrationWarning {...props} />;
}
