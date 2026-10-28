"use client";

import { useMotionValue, useReducedMotion, useSpring, type MotionValue } from "motion/react";
import { useEffect, useRef } from "react";
import { spring } from "./tokens";

type MagneticOptions = {
  /** Fraction of the pointer offset applied to the element. */
  strength?: number;
  /** Maximum travel in px on each axis. */
  max?: number;
};

export type MagneticOffset = { x: MotionValue<number>; y: MotionValue<number> };

const clamp = (value: number, max: number) => Math.min(max, Math.max(-max, value));

/**
 * Spring-follow attraction toward the pointer.
 * Attach `ref` to a static hit area and apply `offset` to a child, so the
 * measured box never moves and no feedback loop or layout shift occurs.
 * Inactive for touch / coarse pointers and reduced motion.
 */
export function useMagnetic<T extends HTMLElement>({ strength = 0.3, max = 10 }: MagneticOptions = {}) {
  const ref = useRef<T>(null);
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, spring.magnetic);
  const y = useSpring(rawY, spring.magnetic);

  useEffect(() => {
    const element = ref.current;
    if (!element || reduce) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = element.getBoundingClientRect();
      rawX.set(clamp((event.clientX - (rect.left + rect.width / 2)) * strength, max));
      rawY.set(clamp((event.clientY - (rect.top + rect.height / 2)) * strength, max));
    };
    const reset = () => {
      rawX.set(0);
      rawY.set(0);
    };

    element.addEventListener("pointermove", onMove);
    element.addEventListener("pointerleave", reset);
    return () => {
      element.removeEventListener("pointermove", onMove);
      element.removeEventListener("pointerleave", reset);
      reset();
    };
  }, [reduce, strength, max, rawX, rawY]);

  return { ref, offset: { x, y } satisfies MagneticOffset };
}
