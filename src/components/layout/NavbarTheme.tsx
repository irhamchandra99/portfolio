"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Keeps the site header in the theme of whatever sits directly under it.
 *
 * Source of truth is the existing `data-theme` on each page region (`#main > section`,
 * the footer) plus the Hero curtain (`data-nav-theme`), which turns the hero black
 * before the Work section arrives. One IntersectionObserver watches a 1px band at the
 * header's bottom edge; no scroll listener, no per-frame layout reads.
 *
 * The result is written to the header's own `data-theme` attribute, so the existing
 * token system recolours it, and to `aria-current` on the matching nav link. Nothing
 * here causes a React re-render. Before this runs, NavThemeHint (an inline script in
 * dark or blue page heroes) sets the first theme, so direct loads do not flash.
 */
const REGIONS = "#main > section[data-theme], footer[data-theme], [data-nav-theme]";

export function NavbarTheme() {
  const pathname = usePathname();

  useEffect(() => {
    const header = document.querySelector<HTMLElement>("[data-site-header]");
    if (!header) return;
    const links = [...header.querySelectorAll<HTMLAnchorElement>('a[href^="/#"]')];
    const regions = [...document.querySelectorAll<HTMLElement>(REGIONS)];
    const visible = new Set<HTMLElement>();
    let observer: IntersectionObserver | undefined;

    const apply = () => {
      // The last section in document order that touches the band (only one does, except
      // on an exact edge). The curtain wins only over its own section: its 2px overlap
      // into Work must not hide Work's active link.
      const section = regions.findLast((el) => !el.dataset.navTheme && visible.has(el));
      const curtain = regions.find(
        (el) => el.dataset.navTheme && visible.has(el) && section?.contains(el),
      );
      const active = curtain ?? section;
      if (!active) return;
      const theme = active.dataset.navTheme ?? active.dataset.theme ?? "canvas";
      if (header.dataset.theme !== theme) header.dataset.theme = theme;

      const sectionId = active.dataset.navTheme ? null : active.id;
      for (const link of links) {
        const current = sectionId !== null && sectionId !== "" && link.hash === `#${sectionId}`;
        if (current) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      }
    };

    const observe = () => {
      observer?.disconnect();
      visible.clear();
      const top = Math.round(header.getBoundingClientRect().bottom);
      const bottom = Math.max(window.innerHeight - top - 1, 0);
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const el = entry.target as HTMLElement;
            if (entry.isIntersecting) visible.add(el);
            else visible.delete(el);
          }
          apply();
        },
        { rootMargin: `-${top}px 0px -${bottom}px 0px` },
      );
      for (const el of regions) observer.observe(el);
    };

    observe();
    // One synchronous read so the header is right on the first frame after a client-side
    // navigation (the observer's first callback is async).
    const band = Math.round(header.getBoundingClientRect().bottom);
    for (const el of regions) {
      const rect = el.getBoundingClientRect();
      if (rect.top <= band && rect.bottom > band) visible.add(el);
    }
    apply();
    // The band is measured in px, so it is rebuilt when the viewport height changes.
    let lastHeight = window.innerHeight;
    const onResize = () => {
      if (window.innerHeight === lastHeight) return;
      lastHeight = window.innerHeight;
      observe();
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}
