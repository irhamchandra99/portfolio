import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { InViewReveal } from "@/components/motion/InViewReveal";
import { stack } from "@/content/profile";
import { SectionIntro } from "../SectionIntro";

/**
 * 05 / Stack. Dark. Three clearly separated kinds of entry: used in projects
 * (with where the evidence is), learning now, exploring. No levels or percentages.
 * Hover only tints an item lime; nothing is hidden behind hover.
 */
export function Stack() {
  return (
    <Section id="stack" theme="dark" aria-labelledby="stack-title">
      <Container className="flex flex-col gap-16 sm:gap-24">
        <InViewReveal amount={0.3}>
          <SectionIntro
            id="stack-title"
            index="05"
            label="Stack"
            words="Tools I’ve"
            accent={{ text: "shipped with.", className: "text-lime" }}
            aside="Grouped by role. Everything under “Used in projects” appears in the code of the projects above."
          />
        </InViewReveal>

        <InViewReveal amount={0.15} className="flex flex-col gap-6">
          <h3 data-reveal="fade" className="font-mono text-eyebrow text-fg-muted uppercase">
            Used in projects
          </h3>
          <ul className="grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
            {stack.used.map((group) => (
              <li key={group.label} data-reveal="rise" className="flex flex-col gap-8 bg-black p-6 sm:p-8">
                <div className="flex flex-col gap-2">
                  <h4 className="text-h3 font-semibold">{group.label}</h4>
                  <p className="text-sm text-fg-muted">{group.note}</p>
                </div>
                <ul className="mt-auto flex flex-wrap gap-x-5 gap-y-2 sm:flex-col sm:gap-1">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="text-lg font-medium transition-colors duration-(--duration-micro) hover:text-lime sm:border-t sm:border-line sm:pt-2 sm:text-xl"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </InViewReveal>

        <InViewReveal amount={0.3} className="grid gap-10 border-t border-line pt-10 md:grid-cols-12 md:gap-6">
          <div data-reveal="rise" className="flex flex-col gap-5 md:col-span-5">
            <h3 className="flex items-center gap-2 font-mono text-eyebrow uppercase">
              <span aria-hidden className="size-1.5 rounded-full bg-lime" />
              Learning now
            </h3>
            <ul className="flex flex-col gap-1 text-h2 font-semibold">
              {stack.learning.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div data-reveal="rise" className="flex flex-col gap-5 md:col-span-4">
            <h3 className="font-mono text-eyebrow text-fg-muted uppercase">Exploring</h3>
            <ul className="flex flex-col gap-2 text-xl font-medium text-fg-muted">
              {stack.exploring.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div data-reveal="rise" className="flex flex-col gap-5 md:col-span-3">
            <h3 className="font-mono text-eyebrow text-fg-muted uppercase">Coursework</h3>
            <ul className="flex flex-wrap gap-2">
              {stack.coursework.map((item) => (
                <li key={item} className="rounded-full border border-line px-3 py-1.5 font-mono text-xs leading-none">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </InViewReveal>
      </Container>
    </Section>
  );
}
