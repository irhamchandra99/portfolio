"use client";

import { useTransform } from "motion/react";
import * as m from "motion/react-m";
import { Button, type ButtonProps } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { useMagnetic } from "@/lib/motion/useMagnetic";

type MagneticButtonProps = ButtonProps & {
  strength?: number;
  wrapperClassName?: string;
};

/**
 * Button with subtle cursor attraction. The outer span is the static hit area;
 * the button follows the pointer and its label travels a little further for depth.
 * Keyboard and touch use the plain button: focus and tap states come from Button.
 */
export function MagneticButton({ strength, wrapperClassName, className, children, ...props }: MagneticButtonProps) {
  const { ref, offset } = useMagnetic<HTMLSpanElement>({ strength });
  const labelX = useTransform(offset.x, (value) => value * 0.4);
  const labelY = useTransform(offset.y, (value) => value * 0.4);

  return (
    <span ref={ref} className={cn("inline-flex", wrapperClassName)}>
      <m.span className="inline-flex" style={{ x: offset.x, y: offset.y }}>
        <Button className={cn("group", className)} {...props}>
          <m.span className="inline-flex items-center gap-2" style={{ x: labelX, y: labelY }}>
            {children}
          </m.span>
        </Button>
      </m.span>
    </span>
  );
}
