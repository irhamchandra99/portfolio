"use client";

import { useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import * as m from "motion/react-m";
import { createContext, useContext, useEffect, useRef, type ComponentPropsWithoutRef } from "react";

const HeroScrollContext = createContext<MotionValue<number> | null>(null);

/**
 * Client shell of the Hero: exposes the section's scroll progress to ParallaxLayer
 * and HeroCurtain. Content is server-rendered. The entrance itself is CSS keyframes
 * (globals.css, `[data-hero-stage]`), so it starts at first paint instead of after
 * hydration; until Phase 7 it ran here with Motion's useAnimate.
 */
export function HeroStage({ children, ...props }: ComponentPropsWithoutRef<"section">) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // globals.css pauses the hero's looping animations while this attribute is present.
  useEffect(() => {
    const stage = ref.current;
    if (!stage) return;
    const observer = new IntersectionObserver(([entry]) => {
      stage.toggleAttribute("data-offscreen", !entry.isIntersecting);
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  return (
    <HeroScrollContext.Provider value={scrollYProgress}>
      {/* data-reveal-done may be added before hydration (src/lib/motion/ready.ts). */}
      <section ref={ref} data-hero-stage data-reveal-scope suppressHydrationWarning {...props}>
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
      // NavbarTheme treats the curtain as a dark region once it reaches the header.
      data-nav-theme="dark"
      className="pointer-events-none absolute inset-x-0 top-0 -bottom-0.5 z-10 origin-bottom bg-black"
      style={{ scaleY }}
    />
  );
}
