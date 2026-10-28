import { Container } from "@/components/layout/Container";
import { Section, type SectionTheme } from "@/components/layout/Section";
import { Hero } from "@/components/sections/hero/Hero";

// Placeholder anchors keep navigation targets valid until each section's phase.
const upcoming: { id: string; title: string; theme: SectionTheme; phase: string }[] = [
  { id: "work", title: "Selected Work", theme: "dark", phase: "Phase 3" },
  { id: "about", title: "About", theme: "white", phase: "Phase 5" },
  { id: "journey", title: "Journey", theme: "canvas", phase: "Phase 5" },
  { id: "stack", title: "Stack", theme: "dark", phase: "Phase 5" },
  { id: "contact", title: "Contact", theme: "dark", phase: "Phase 5" },
];

export default function Home() {
  return (
    <>
      <Hero />

      {upcoming.map((section) => (
        <Section
          key={section.id}
          id={section.id}
          theme={section.theme}
          spacing="compact"
          aria-labelledby={`${section.id}-title`}
        >
          <Container className="flex flex-col gap-3">
            <p className="font-mono text-eyebrow text-fg-muted uppercase">Placeholder · {section.phase}</p>
            <h2 id={`${section.id}-title`} className="text-h2 font-semibold">
              {section.title}
            </h2>
          </Container>
        </Section>
      ))}
    </>
  );
}
