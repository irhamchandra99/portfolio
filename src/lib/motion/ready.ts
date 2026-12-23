/**
 * Contract with the pre-paint script in layout.tsx.
 * - MOTION_CLASS on <html>: JS is running and motion is allowed, so entrance start
 *   states in globals.css (`.motion-ok [data-reveal]`) may hide content.
 * - READY_ATTR on <html>: the app hydrated. If it is missing after 2.5s the script
 *   removes MOTION_CLASS so content never stays hidden, and sets FALLBACK_ATTR.
 * - FALLBACK_ATTR on <html>: the timer fired. When the app does hydrate later,
 *   MotionProvider marks every reveal scope already on or above the screen with
 *   DONE_ATTR and turns MOTION_CLASS back on, so sections further down still animate
 *   (before Phase 7 follow-up, one slow hydration disabled every reveal for the visit).
 * - SCOPE_ATTR: a reveal scope (InViewReveal root, Hero stage).
 */
export const MOTION_CLASS = "motion-ok";
export const READY_ATTR = "data-motion-ready";
export const FALLBACK_ATTR = "data-motion-fallback";
export const SCOPE_ATTR = "data-reveal-scope";
export const DONE_ATTR = "data-reveal-done";

/** True when an entrance may run for `scope`. False means its content is already final. */
export function canAnimateEntrance(scope?: Element | null) {
  if (!document.documentElement.classList.contains(MOTION_CLASS)) return false;
  return !scope?.closest(`[${DONE_ATTR}]`);
}

/**
 * Called once after hydration. If the fallback timer already showed everything, keep
 * what is on or above the screen as it is and re-enable entrances for the rest.
 */
export function resumeAfterLateHydration() {
  const root = document.documentElement;
  if (!root.hasAttribute(FALLBACK_ATTR)) return;
  root.removeAttribute(FALLBACK_ATTR);
  if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
  // Mark first, then re-add the class in the same task: no frame paints in between.
  for (const scope of document.querySelectorAll(`[${SCOPE_ATTR}]`)) {
    if (scope.getBoundingClientRect().top < window.innerHeight) scope.setAttribute(DONE_ATTR, "");
  }
  root.classList.add(MOTION_CLASS);
}
