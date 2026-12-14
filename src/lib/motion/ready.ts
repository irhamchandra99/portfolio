/**
 * Contract with the pre-paint script in layout.tsx.
 * - MOTION_CLASS on <html>: JS is running and motion is allowed, so entrance start
 *   states in globals.css (`.motion-ok [data-reveal]`) may hide content.
 * - READY_ATTR on <html>: the app hydrated. If it is missing after 2.5s the script
 *   removes MOTION_CLASS so content never stays hidden.
 */
export const MOTION_CLASS = "motion-ok";
export const READY_ATTR = "data-motion-ready";

/** True when an entrance may run. False means content is already in its final state. */
export function canAnimateEntrance() {
  return document.documentElement.classList.contains(MOTION_CLASS);
}
