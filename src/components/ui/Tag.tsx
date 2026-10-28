import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type TagProps = {
  children: ReactNode;
  variant?: "default" | "accent";
  className?: string;
};

const variants = {
  default: "border border-line text-fg-muted",
  accent: "bg-lime text-black",
};

/** Non-interactive label for stack, status or category. */
export function Tag({ children, variant = "default", className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 font-mono text-xs leading-none tracking-wide",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
