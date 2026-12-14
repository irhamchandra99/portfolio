import { cn } from "@/lib/cn";

/**
 * Decorative arrow that nudges in its direction when an ancestor with the `group`
 * class is hovered or keyboard-focused (Button and MagneticButton add `group`).
 */
type Direction = "down" | "up-right" | "right" | "left";

const nudge: Record<Direction, string> = {
  down: "group-hover:translate-y-0.5 group-focus-visible:translate-y-0.5",
  "up-right":
    "group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5",
  right: "group-hover:translate-x-1 group-focus-visible:translate-x-1",
  left: "group-hover:-translate-x-1 group-focus-visible:-translate-x-1",
};

const paths: Record<Direction, string> = {
  down: "M8 2.5v11m0 0 4.5-4.5M8 13.5 3.5 9",
  "up-right": "M4.5 11.5l7-7m0 0H5.5m6 0v6",
  right: "M2.5 8h11m0 0L9 3.5M13.5 8 9 12.5",
  left: "M13.5 8h-11m0 0L7 3.5M2.5 8 7 12.5",
};

export function ArrowIcon({ direction, className }: { direction: Direction; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={cn(
        "size-4 shrink-0 transition-transform duration-(--duration-short) ease-out-expo",
        nudge[direction],
        className,
      )}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[direction]} />
    </svg>
  );
}
