"use client";

import {
  stagger,
  useAnimate,
  useReducedMotion,
  useScroll,
  useTransform,
  type AnimationSequence,
  type MotionValue,
} from "motion/react";
import * as m from "motion/react-m";
import { createContext, useContext, useEffect, type ComponentPropsWithoutRef, type RefObject } from "react";
import { canAnimateEntrance } from "@/lib/motion/ready";
import { duration, ease } from "@/lib/motion/tokens";

const HeroScrollContext = createContext<MotionValue<number> | null>(null);

function entranceSequence(compact: boolean): AnimationSequence {
  const wordStagger = compact ? 0.05 : 0.08;
  const reveal = compact ? 0.7 : 0.9;
  return [
    ["[data-reveal='eyebrow']", { opacity: [0, 1], y: [10, 0] }, { duration: duration.reveal, ease: ease.outExpo }],
    [
      "[data-reveal='word']",
      { y: ["110%", "0%"] },
      { duration: reveal, ease: ease.outExpo, delay: stagger(wordStagger), at: 0.15 },
    ],
    ["[data-reveal='highlight']", { scaleX: [0, 1] }, { duration: 0.7, ease: ease.inOutQuart, at: "-0.45" }],
    ["[data-reveal='accent-word']", { y: ["110%", "0%"] }, { duration: reveal, ease: ease.outExpo, at: "-0.35" }],
    ["[data-reveal='support']", { opacity: [0, 1], y: [16, 0] }, { duration: duration.reveal, ease: ease.outExpo, at: "-0.55" }],
    [
      "[data-reveal='cta']",
      { opacity: [0, 1], y: [14, 0] },
      { duration: duration.reveal, ease: ease.outExpo, delay: stagger(0.1), at: "-0.45" },
    ],
    ["[data-reveal='cue']", { opacity: [0, 1] }, { duration: duration.reveal, ease: ease.outExpo, at: "-0.2" }],
  ];
}

/**
 * Client shell of the Hero: runs the entrance once on mount and exposes the
 * section's scroll progress to ParallaxLayer children. Content is server-rendered.
 */
export function HeroStage({ children, ...props }: ComponentPropsWithoutRef<"section">) {
  const [scope, animate] = useAnimate<HTMLElement>();
  const { scrollYProgress } = useScroll({
    target: scope as RefObject<HTMLElement>,
    offset: ["start start", "end start"],
  });

  useEffect(() => {
    // No class: reduced motion, no-JS fallback already fired, or script blocked. Content is visible as-is.
    if (!canAnimateEntrance()) return;

    const compact = window.matchMedia("(max-width: 767px)").matches;
    const controls = animate(entranceSequence(compact));
    return () => controls.stop();
  }, [animate]);

  return (
    <HeroScrollContext.Provider value={scrollYProgress}>
      <section ref={scope} {...props}>
        {children}
      </section>
    </HeroScrollContext.Provider>
  );
}

type ParallaxLayerProps = ComponentPropsWithoutRef<"div"> & {
  /** Extra upward travel in px when the hero has fully scrolled out. */
  distance: number;
  /** Opacity reached at `fadeEnd` progress. */
  fadeTo?: number;
  fadeEnd?: number;
};

/** Scroll-linked exit motion. Native scrolling is untouched; only transform/opacity change. */
export function ParallaxLayer({ distance, fadeTo = 1, fadeEnd = 1, style, ...props }: ParallaxLayerProps) {
  const progress = useContext(HeroScrollContext);
  if (!progress) throw new Error("ParallaxLayer must be rendered inside HeroStage");
  const reduce = useReducedMotion();
  const y = useTransform(progress, [0, 1], [0, reduce ? 0 : -distance]);
  const opacity = useTransform(progress, [0, fadeEnd], [1, reduce ? 1 : fadeTo]);

  return <m.div style={{ ...style, y, opacity }} {...(props as ComponentPropsWithoutRef<typeof m.div>)} />;
}

/**
 * Hero → Work dark curtain. A black layer grows up from the hero's bottom edge,
 * which meets the black Work section, so the dark region appears to rise faster
 * than the page scrolls. It overlaps the Work edge by 2px so no sub-pixel seam shows.
 * scaleY only (compositor-friendly); stays at 0 for reduced motion.
 */
export function HeroCurtain() {
  const progress = useContext(HeroScrollContext);
  if (!progress) throw new Error("HeroCurtain must be rendered inside HeroStage");
  const reduce = useReducedMotion();
  const scaleY = useTransform(progress, [0.05, 0.75], [0, reduce ? 0 : 1]);

  return (
    <m.div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 -bottom-0.5 z-10 origin-bottom bg-black"
      style={{ scaleY }}
    />
  );
}
