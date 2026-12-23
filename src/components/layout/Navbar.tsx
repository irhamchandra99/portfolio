import Link from "next/link";
import { navigation, site } from "@/content/site";
import { Container } from "./Container";
import { MobileMenu } from "./MobileMenu";
import { NavbarTheme } from "./NavbarTheme";

/**
 * Server-rendered header. Client JS: the mobile menu toggle, and NavbarTheme, which
 * swaps the header's `data-theme` to match the section under it (Phase 6).
 */
export function Navbar() {
  return (
    <header
      data-theme="canvas"
      data-site-header
      // NavThemeHint / NavbarTheme change data-theme on the client by design.
      suppressHydrationWarning
      // Opaque: at 90% over the dark sections the muted links fell to 4.4:1 (Phase 7 axe run).
      className="sticky top-0 z-50 border-b border-line bg-surface text-fg motion-safe:transition-[background-color,border-color,color] motion-safe:duration-(--duration-short)"
    >
      <NavbarTheme />
      <Container className="relative flex h-(--header-height) items-center justify-between gap-6">
        <Link href="/" className="font-semibold tracking-tight">
          {site.shortName}
          <span aria-hidden className="text-link">.</span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  // Current section: full-contrast text plus an underline in the accent, so it is not colour alone.
                  className="text-fg-muted decoration-link decoration-2 underline-offset-[0.4em] transition-colors duration-(--duration-micro) hover:text-fg aria-[current]:text-fg aria-[current]:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-11 items-center text-sm font-medium underline-offset-4 hover:underline sm:inline-flex"
          >
            GitHub<span className="sr-only"> (opens in new tab)</span>
          </a>
          <MobileMenu items={navigation} />
        </div>
      </Container>
    </header>
  );
}
