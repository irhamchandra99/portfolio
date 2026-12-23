import type { SectionTheme } from "./Section";

/**
 * Sets the header's theme while the page is still parsing, for pages that open on a
 * dark or blue section, so the first paint does not show a light header over them.
 * Rendered at the top of that section: the header is already in the DOM by then.
 * NavbarTheme takes over after hydration. A CSS `:root:has()` rule did the same job
 * but made every DOM change re-check the whole document (TBT +250 ms, measured).
 */
export function NavThemeHint({ theme }: { theme: SectionTheme }) {
  if (theme === "canvas") return null;
  return (
    <script
      // Static string built from a closed set of theme names, never from user input.
      dangerouslySetInnerHTML={{
        __html: `document.querySelector("[data-site-header]")?.setAttribute("data-theme",${JSON.stringify(theme)})`,
      }}
    />
  );
}
