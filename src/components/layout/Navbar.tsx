import Link from "next/link";
import { navigation, site } from "@/content/site";
import { Container } from "./Container";
import { MobileMenu } from "./MobileMenu";

/** Server-rendered header; only the mobile menu toggle ships client JS. */
export function Navbar() {
  return (
    <header
      data-theme="canvas"
      // Opaque: at 90% over the dark sections the muted links fell to 4.4:1 (Phase 7 axe run).
      className="sticky top-0 z-50 border-b border-line bg-surface text-fg"
    >
      <Container className="relative flex h-(--header-height) items-center justify-between gap-6">
        <Link href="/" className="font-semibold tracking-tight">
          {site.shortName}
          <span aria-hidden className="text-blue">.</span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-fg-muted transition-colors duration-(--duration-micro) hover:text-fg"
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
