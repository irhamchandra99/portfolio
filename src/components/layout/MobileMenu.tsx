"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { NavItem } from "@/content/site";

export function MobileMenu({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-11 items-center rounded-full border border-line px-4 font-mono text-xs tracking-wide uppercase motion-safe:transition-colors motion-safe:duration-(--duration-short)"
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav
        id={panelId}
        aria-label="Mobile"
        hidden={!open}
        // Inside the header, so it takes the header's current theme.
        className="absolute inset-x-0 top-full border-b border-line bg-surface"
      >
        <ul className="flex flex-col px-5 py-4">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-h3 font-medium decoration-link decoration-2 underline-offset-[0.2em] aria-[current]:underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
