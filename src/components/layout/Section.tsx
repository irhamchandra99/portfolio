import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

export type SectionTheme = "canvas" | "white" | "dark" | "blue";

type SectionProps = ComponentPropsWithoutRef<"section"> & {
  theme?: SectionTheme;
  spacing?: "default" | "compact" | "none";
};

const spacings = {
  default: "py-24 sm:py-32 lg:py-40",
  compact: "py-16 sm:py-20",
  none: "",
};

/** Themed page region. `data-theme` swaps the semantic color tokens for its subtree. */
export function Section({
  theme = "canvas",
  spacing = "default",
  className,
  ...props
}: SectionProps) {
  return (
    <section
      data-theme={theme}
      className={cn("bg-surface text-fg", spacings[spacing], className)}
      {...props}
    />
  );
}
