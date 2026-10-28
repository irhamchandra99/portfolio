import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section, type SectionTheme } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { site } from "@/content/site";

// Phase 1 design-system preview. Replaced by the real Hero in Phase 2.

const swatches = [
  { name: "Electric Lime", token: "lime", value: "#8CFF00", className: "bg-lime text-black", note: "Fills and CTAs. Black text only." },
  { name: "Vivid Blue", token: "blue", value: "#0051FF", className: "bg-blue text-white", note: "Links on light. Large text only on black." },
  { name: "Black", token: "black", value: "#090909", className: "bg-black text-white", note: "Text and dark sections." },
  { name: "White", token: "white", value: "#FFFFFF", className: "bg-white text-black border border-line", note: "Primary surface." },
  { name: "Canvas", token: "canvas", value: "#FAFAF8", className: "bg-canvas text-black border border-line", note: "Page background." },
  { name: "Muted", token: "muted", value: "#666666", className: "bg-muted text-white", note: "Secondary text on light, 5.5:1." },
  { name: "Muted Dark", token: "muted-dark", value: "#A3A3A3", className: "bg-muted-dark text-black", note: "Secondary text on black, 7.9:1." },
];

const typeScale = [
  { label: "display", className: "text-display font-semibold", sample: "Display" },
  { label: "h1", className: "text-h1 font-semibold", sample: "Heading one" },
  { label: "h2", className: "text-h2 font-semibold", sample: "Heading two" },
  { label: "h3", className: "text-h3 font-medium", sample: "Heading three" },
  { label: "lead", className: "text-lead text-fg-muted", sample: "Lead paragraph for short introductions." },
  { label: "body", className: "text-base", sample: "Body copy stays readable and calm between motion moments." },
];

const upcoming: { id: string; title: string; theme: SectionTheme; phase: string }[] = [
  { id: "work", title: "Selected Work", theme: "dark", phase: "Phase 3" },
  { id: "about", title: "About", theme: "white", phase: "Phase 5" },
  { id: "journey", title: "Journey", theme: "canvas", phase: "Phase 5" },
  { id: "stack", title: "Stack", theme: "dark", phase: "Phase 5" },
  { id: "contact", title: "Contact", theme: "dark", phase: "Phase 5" },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-eyebrow text-fg-muted uppercase">{children}</p>;
}

export default function Home() {
  return (
    <>
      <Section spacing="compact" aria-labelledby="ds-title">
        <Container className="flex flex-col gap-6">
          <Eyebrow>Design system preview · Phase 1</Eyebrow>
          <h1 id="ds-title" className="max-w-4xl text-h1 font-semibold">
            Foundation for {site.name}&rsquo;s portfolio.
          </h1>
          <p className="max-w-2xl text-lead text-fg-muted">
            Temporary page showing tokens and base components. The real hero arrives in Phase 2.
          </p>
        </Container>
      </Section>

      <Section theme="white" spacing="compact" aria-labelledby="colors-title">
        <Container className="flex flex-col gap-8">
          <h2 id="colors-title" className="text-h3 font-medium">Color tokens</h2>
          <ul className="grid grid-cols-1 gap-4 xs:grid-cols-2 lg:grid-cols-4">
            {swatches.map((swatch) => (
              <li key={swatch.token} className="flex flex-col gap-2">
                <div className={`flex aspect-[4/3] items-end rounded-2xl p-4 ${swatch.className}`}>
                  <span className="font-mono text-xs">{swatch.value}</span>
                </div>
                <p className="font-medium">
                  {swatch.name} <code className="font-mono text-xs text-fg-muted">--color-{swatch.token}</code>
                </p>
                <p className="text-sm text-fg-muted">{swatch.note}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section spacing="compact" aria-labelledby="type-title">
        <Container className="flex flex-col gap-8">
          <h2 id="type-title" className="text-h3 font-medium">Type scale · Geist Sans / Geist Mono</h2>
          <dl className="flex flex-col divide-y divide-line">
            {typeScale.map((item) => (
              <div key={item.label} className="grid gap-2 py-6 sm:grid-cols-[8rem_1fr] sm:items-baseline">
                <dt className="font-mono text-eyebrow text-fg-muted uppercase">{item.label}</dt>
                <dd className={`min-w-0 break-words ${item.className}`}>{item.sample}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      {(["canvas", "dark"] as const).map((theme) => (
        <Section key={theme} theme={theme} spacing="compact" aria-labelledby={`components-${theme}`}>
          <Container className="flex flex-col gap-8">
            <h2 id={`components-${theme}`} className="text-h3 font-medium">
              Components · {theme} theme
            </h2>
            <div className="flex flex-wrap items-center gap-4">
              <Button href={site.links.github} size="lg">
                GitHub profile
              </Button>
              <Button href="/#work" variant="secondary" size="lg">
                Jump to Work
              </Button>
              <Button variant="ghost" disabled>
                Disabled ghost
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              <Tag>Next.js</Tag>
              <Tag>TypeScript</Tag>
              <Tag>Solidity</Tag>
              <Tag variant="accent">Top 10</Tag>
            </div>
            <p className="max-w-xl text-fg-muted">
              Muted text with an{" "}
              <Link href="/#about" className="text-link underline underline-offset-4">
                inline link
              </Link>{" "}
              using the section&rsquo;s link token.
            </p>
          </Container>
        </Section>
      ))}

      {upcoming.map((section) => (
        <Section
          key={section.id}
          id={section.id}
          theme={section.theme}
          spacing="compact"
          aria-labelledby={`${section.id}-title`}
        >
          <Container className="flex flex-col gap-3">
            <Eyebrow>Placeholder · {section.phase}</Eyebrow>
            <h2 id={`${section.id}-title`} className="text-h2 font-semibold">
              {section.title}
            </h2>
          </Container>
        </Section>
      ))}
    </>
  );
}
