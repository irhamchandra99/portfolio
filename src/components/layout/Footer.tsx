import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { navigation, site } from "@/content/site";
import { Container } from "./Container";

export function Footer() {
  const { github, email, linkedin } = site.links;
  const links = [
    { label: "GitHub", href: github },
    { label: "LinkedIn", href: linkedin },
    { label: "Email", href: email && `mailto:${email}` },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href));

  return (
    <footer data-theme="dark" className="bg-surface text-fg">
      <Container className="text-sm">
        <div className="flex flex-col gap-8 border-t border-line py-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-6">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-11 items-center text-fg-muted underline-offset-4 hover:text-fg hover:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            {/* Rotated "down" arrow: its hover nudge then points up as well. */}
            <a
              href="#main"
              className="group inline-flex min-h-11 w-fit items-center gap-2 font-medium underline-offset-4 hover:underline"
            >
              Back to top
              <ArrowIcon direction="down" className="rotate-180" />
            </a>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-fg-muted">
              © {site.copyrightYear} {site.name}
            </p>
            <ul className="flex gap-6">
              {links.map((link) => {
                const newTab = !link.href.startsWith("mailto:");
                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="inline-flex min-h-11 items-center underline-offset-4 hover:text-link hover:underline"
                      {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
                    >
                      {link.label}
                      {newTab && <span className="sr-only"> (opens in new tab)</span>}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Container>
    </footer>
  );
}
