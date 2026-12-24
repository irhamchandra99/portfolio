"use client";

import { useScroll, useTransform, type MotionValue } from "motion/react";
import * as m from "motion/react-m";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useSyncExternalStore,
  type FocusEvent,
  type RefObject,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

/** Keep in sync with the `stack` custom variant in globals.css. */
const STACK_QUERY = "(prefers-reduced-motion: no-preference)";

/** Sticky top of card `index`: header height + STACK_TOP_REM + index × STACK_STEP_REM. */
const STACK_TOP_REM = 1.5;
const STACK_STEP_REM = 1.25;
/** Space kept free below a stuck card that is taller than the space under the header. */
const FIT_MARGIN_REM = 1;

/**
 * Sticky top for a card. A card that fits below the header sticks at its stepped offset.
 * A taller card (phones, short laptops) sticks later, once its bottom edge is on screen,
 * so its links are always reachable before the next card covers it. `svh` keeps the value
 * stable while mobile browser bars collapse. Until `--card-height` is measured (or without
 * JS) the fallback is so large that the card simply scrolls with the page.
 */
function stickyTop(index: number) {
  const stepped = `calc(var(--header-height) + ${STACK_TOP_REM + index * STACK_STEP_REM}rem)`;
  return `min(${stepped}, calc(100svh - var(--card-height, 100000px) - ${FIT_MARGIN_REM}rem))`;
}

/** Publishes each card's layout height as `--card-height` on its list item. */
function useCardHeights(ref: RefObject<HTMLOListElement | null>) {
  useEffect(() => {
    const list = ref.current;
    if (!list) return;

    // Fires once per card on observe, then whenever a height changes (fonts, images, width).
    const observer = new ResizeObserver((entries) => {
      for (const { target } of entries) {
        const item = target as HTMLElement;
        item.style.setProperty("--card-height", `${item.offsetHeight}px`);
      }
    });
    for (const item of list.children) observer.observe(item);
    return () => observer.disconnect();
  }, [ref]);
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
  useCardHeights(ref);
  const enabled = useStackEnabled();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // A focused link that is off screen, or covered by a later card, is brought to the point
  // where its own card starts to stick: nothing overlaps it there (WCAG 2.4.11). The
  // browser's own focus scroll centers the link, which can leave it under the next card.
  const onFocus = (event: FocusEvent<HTMLOListElement>) => {
    const list = ref.current;
    const target = event.target as HTMLElement;
    const item = target.closest("li");
    if (!enabled || !list || !item) return;

    const items = Array.from(list.children) as HTMLElement[];
    const index = items.indexOf(item);
    const next = items[index + 1];
    if (!next) return;
    const { top, bottom } = target.getBoundingClientRect();
    const onScreen = top >= 0 && bottom <= window.innerHeight;
    if (onScreen && next.getBoundingClientRect().top >= bottom) return;

    let flowTop = list.getBoundingClientRect().top + window.scrollY;
    for (const previous of items.slice(0, index)) {
      flowTop += previous.offsetHeight + parseFloat(getComputedStyle(previous).marginBottom);
    }
    window.scrollTo({ top: flowTop - parseFloat(getComputedStyle(item).top) });
  };

  return (
    <StackContext.Provider value={{ progress: scrollYProgress, total, enabled }}>
      <ol ref={ref} onFocus={onFocus} className={className}>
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
      style={{ top: stickyTop(index) }}
    >
      <m.div className="relative origin-top overflow-hidden rounded-[1.75rem]" style={{ scale }}>
        {children}
        <m.div aria-hidden className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: dim }} />
      </m.div>
    </li>
  );
}
