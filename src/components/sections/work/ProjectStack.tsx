"use client";

import { useScroll, useTransform, type MotionValue } from "motion/react";
import * as m from "motion/react-m";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FocusEvent,
  type RefObject,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

/** Keep in sync with the `stack` custom variant in globals.css. */
const STACK_QUERY = "(min-width: 48rem) and (min-height: 45rem) and (prefers-reduced-motion: no-preference)";

/** Sticky top of card `index`: header height + STACK_TOP_REM + index × STACK_STEP_REM. */
const STACK_TOP_REM = 1.5;
const STACK_STEP_REM = 1.25;
/** Space kept free below a stuck card (mobile browser bars, rounding). */
const FIT_MARGIN_PX = 16;

function toPx(value: string, rem: number) {
  const number = parseFloat(value);
  if (Number.isNaN(number)) return 0;
  return value.trim().endsWith("rem") ? number * rem : number;
}

/**
 * True when every card that can be covered fits entirely in the viewport below its
 * sticky top. If not, the stack falls back to a plain list (data-stack="off"),
 * because a stuck card taller than the space left would hide its lower content,
 * including its links, until the next card covers it. The last card is never
 * covered, so its height does not matter.
 */
function useCardsFit(ref: RefObject<HTMLOListElement | null>) {
  const [fits, setFits] = useState(true);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;

    const measure = () => {
      const root = getComputedStyle(document.documentElement);
      const rem = parseFloat(root.fontSize);
      const header = toPx(root.getPropertyValue("--header-height"), rem);
      const viewport = Math.min(window.innerHeight, document.documentElement.clientHeight);
      const items = Array.from(list.children) as HTMLElement[];
      const next = items.slice(0, -1).every((item, index) => {
        const top = header + (STACK_TOP_REM + index * STACK_STEP_REM) * rem;
        return top + item.offsetHeight <= viewport - FIT_MARGIN_PX;
      });
      setFits(next);
    };

    // Fires once on observe, then whenever card heights change (fonts, images, width).
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    // Height-only viewport changes do not resize the list.
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [ref]);

  return fits;
}

type StackState = { progress: MotionValue<number>; total: number; enabled: boolean };

const StackContext = createContext<StackState | null>(null);

function subscribe(onChange: () => void) {
  const query = window.matchMedia(STACK_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** Matches the CSS `stack` variant; false on the server so SSR markup is the flat layout. */
function useStackEnabled() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(STACK_QUERY).matches,
    () => false,
  );
}

/**
 * Ordered list of sticky project cards. Stickiness is pure CSS (`stack:sticky`);
 * this component only adds scroll-linked depth (scale + dim) to cards that are
 * being covered, and keeps keyboard focus from landing on a covered card.
 */
export function ProjectStack({ total, className, children }: { total: number; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);
  const fits = useCardsFit(ref);
  const enabled = useStackEnabled() && fits;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // A focused link inside a card that a later card covers is scrolled back to the
  // card's own flow position, where nothing overlaps it (WCAG 2.4.11).
  const onFocus = (event: FocusEvent<HTMLOListElement>) => {
    const list = ref.current;
    const target = event.target as HTMLElement;
    const item = target.closest("li");
    if (!enabled || !list || !item) return;

    const items = Array.from(list.children) as HTMLElement[];
    const index = items.indexOf(item);
    const next = items[index + 1];
    if (!next || next.getBoundingClientRect().top >= target.getBoundingClientRect().bottom) return;

    let flowTop = list.getBoundingClientRect().top + window.scrollY;
    for (const previous of items.slice(0, index)) {
      flowTop += previous.offsetHeight + parseFloat(getComputedStyle(previous).marginBottom);
    }
    window.scrollTo({ top: flowTop - parseFloat(getComputedStyle(item).top) });
  };

  return (
    <StackContext.Provider value={{ progress: scrollYProgress, total, enabled }}>
      <ol ref={ref} onFocus={onFocus} data-stack={fits ? undefined : "off"} className={className}>
        {children}
      </ol>
    </StackContext.Provider>
  );
}

/**
 * One card slot. Later items paint above earlier ones by DOM order (no z-index needed).
 * The sticky offset steps down per card so the edge of each covered card stays visible.
 */
export function StackItem({ index, className, children }: { index: number; className?: string; children: ReactNode }) {
  const state = useContext(StackContext);
  if (!state) throw new Error("StackItem must be rendered inside ProjectStack");
  const { progress, total, enabled } = state;
  const depth = total - 1 - index;
  const range = [index / total, 1];
  const scale = useTransform(progress, range, [1, enabled ? 1 - depth * 0.05 : 1]);
  const dim = useTransform(progress, range, [0, enabled ? depth * 0.2 : 0]);

  return (
    <li
      className={cn("stack:sticky", className)}
      style={{ top: `calc(var(--header-height) + ${STACK_TOP_REM + index * STACK_STEP_REM}rem)` }}
    >
      <m.div className="relative origin-top overflow-hidden rounded-[1.75rem]" style={{ scale }}>
        {children}
        <m.div aria-hidden className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: dim }} />
      </m.div>
    </li>
  );
}
