import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

type BaseProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type LinkProps = { href: string } & Omit<ComponentPropsWithoutRef<"a">, "href" | "className" | "children">;
type NativeButtonProps = { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

export type ButtonProps = BaseProps & (LinkProps | NativeButtonProps);

const variants: Record<Variant, string> = {
  // Black text on lime: 15.6:1. Lime is never used as text on light surfaces.
  primary: "bg-lime text-black hover:bg-fg hover:text-surface",
  secondary: "border border-fg/25 text-fg hover:border-fg hover:bg-fg hover:text-surface",
  ghost: "text-fg underline-offset-4 hover:underline",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-14 px-7 text-base",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-colors duration-(--duration-short) ease-out-expo disabled:pointer-events-none disabled:opacity-50";

function isLink(props: LinkProps | NativeButtonProps): props is LinkProps {
  return props.href !== undefined;
}

function isExternal(href: string) {
  return /^(https?:)?\/\//.test(href) || href.startsWith("mailto:");
}

/**
 * Renders next/link for internal routes, <a> for external URLs, <button> otherwise.
 * Only pass `href` when the destination is real and verified.
 */
export function Button({ variant = "primary", size = "md", className, children, ...rest }: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);
  const props = rest as LinkProps | NativeButtonProps;

  if (isLink(props)) {
    const { href, ...anchorProps } = props;
    if (!isExternal(href)) {
      return (
        <Link href={href} className={classes} {...anchorProps}>
          {children}
        </Link>
      );
    }
    const newTab = !href.startsWith("mailto:");
    return (
      <a
        href={href}
        className={classes}
        {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
        {...anchorProps}
      >
        {children}
        {newTab && <span className="sr-only"> (opens in new tab)</span>}
      </a>
    );
  }

  const { type = "button", ...buttonProps } = props;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
