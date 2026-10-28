import { site } from "@/content/site";
import { Container } from "./Container";

export function Footer() {
  const { github, email, linkedin } = site.links;
  const links = [
    { label: "GitHub", href: github },
    { label: "LinkedIn", href: linkedin },
    { label: "Email", href: email && `mailto:${email}` },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href));

  return (
    <footer data-theme="dark" className="bg-surface py-10 text-fg">
      <Container className="flex flex-col gap-4 text-sm sm:flex-row sm:items-center sm:justify-between">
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
                  className="underline-offset-4 hover:text-link hover:underline"
                  {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
                >
                  {link.label}
                  {newTab && <span className="sr-only"> (opens in new tab)</span>}
                </a>
              </li>
            );
          })}
        </ul>
      </Container>
    </footer>
  );
}
