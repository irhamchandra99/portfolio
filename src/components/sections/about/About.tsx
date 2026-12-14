import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { InViewReveal } from "@/components/motion/InViewReveal";
import { MaskedWords } from "@/components/ui/MaskedWords";
import { about } from "@/content/profile";

/**
 * 03 / About. Back to light after the black Work section. Typographic, no portrait
 * (no approved photo exists). The statement is the h2; the last word sits on lime,
 * the same treatment as "Exploring Web3." in the hero.
 */
export function About() {
  const [first, second, last] = about.statement;

  return (
    <Section id="about" theme="canvas" aria-labelledby="about-title">
      <Container>
        <InViewReveal amount={0.2} className="flex flex-col gap-16 sm:gap-24">
          <div className="relative flex flex-col gap-6">
            <p data-reveal="fade" className="flex items-center gap-2 font-mono text-eyebrow text-fg-muted uppercase">
              <span aria-hidden className="size-1.5 rounded-full bg-blue" />
              03 / About
            </p>
            <h2 id="about-title" className="text-display font-semibold uppercase">
              <MaskedWords text={`${first} ${second}`} />{" "}
              <span className="-my-[0.1em] inline-block overflow-hidden py-[0.1em] align-top">
                <span data-reveal="word" className="inline-block bg-lime px-[0.08em] text-black">
                  {last}
                </span>
              </span>
            </h2>
            {/* Oversized index: decoration only, the eyebrow above carries the number.
                Drawn as generated content so contrast checkers do not read it as text (Phase 7). */}
            <span
              aria-hidden
              className="pointer-events-none absolute -top-6 right-0 hidden text-[clamp(8rem,16vw,15rem)] leading-none font-semibold tracking-[-0.06em] text-line select-none before:content-['03'] lg:block"
            />
          </div>

          <div className="grid gap-10 border-t border-line pt-10 lg:grid-cols-12 lg:gap-6">
            <p data-reveal="rise" className="text-h3 font-medium text-balance lg:col-span-6">
              {about.lead}
            </p>
            <div className="flex flex-col gap-6 text-lg leading-relaxed text-fg-muted lg:col-span-5 lg:col-start-8">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph} data-reveal="rise">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <dl data-reveal="rise" className="grid gap-x-6 gap-y-8 xs:grid-cols-2 lg:grid-cols-4">
            {about.facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-2 border-t border-fg pt-4">
                <dt className="font-mono text-eyebrow text-fg-muted uppercase">{fact.label}</dt>
                <dd className="font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </InViewReveal>
      </Container>
    </Section>
  );
}
