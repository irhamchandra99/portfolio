import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { InViewReveal } from "@/components/motion/InViewReveal";
import type { CaseStudy, Project } from "@/content/types";
import { EvidenceList, SectionHeading, pad } from "./parts";

type Props = { project: Project; study: CaseStudy };

/** 01 — What it is, the problem, who it is for, and the approach in one paragraph each. */
export function OverviewSection({ study }: Props) {
  const items = [
    { term: "What it is", text: study.overview.what },
    { term: "The problem", text: study.overview.problem },
    { term: "Who it is for", text: study.overview.audience },
    { term: "How it works", text: study.overview.approach },
  ];
  return (
    <Section theme="white" aria-labelledby="overview-title">
      <Container>
        <InViewReveal amount={0.15} className="flex flex-col gap-14 sm:gap-20">
          <SectionHeading id="overview-title" index={1} label="Overview">
            The project in four answers.
          </SectionHeading>
          <dl className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:ml-[calc(25%+0.375rem)] lg:w-[calc(75%-0.375rem)]">
            {items.map((item) => (
              <div key={item.term} data-reveal="rise" className="flex flex-col gap-3 border-t border-line pt-5">
                <dt className="font-mono text-eyebrow text-fg-muted uppercase">{item.term}</dt>
                <dd className="text-lg leading-relaxed">{item.text}</dd>
              </div>
            ))}
          </dl>
        </InViewReveal>
      </Container>
    </Section>
  );
}

/**
 * 02 — Execution sequence as an ordered list. Read top-to-bottom on mobile and
 * row by row on wider screens; the step numbers carry the order, the arrows only echo it.
 */
export function FlowSection({ study }: Props) {
  return (
    <Section theme="dark" aria-labelledby="flow-title">
      <Container>
        <InViewReveal amount={0.1} className="flex flex-col gap-14 sm:gap-20">
          <SectionHeading id="flow-title" index={2} label="How it works" aside={study.flow.intro}>
            From request to result, step by step.
          </SectionHeading>
          <ol className="grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line md:grid-cols-2 xl:grid-cols-3">
            {study.flow.steps.map((step, index) => (
              <li key={step.title} data-reveal="rise" className="flex flex-col gap-5 bg-black p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 font-mono text-eyebrow uppercase">
                  <span className="text-lime">{pad(index + 1)}</span>
                  <span className="rounded-full border border-line px-3 py-1.5 text-fg-muted">{step.actor}</span>
                </div>
                <h3 className="text-h3 font-semibold">
                  {step.title}
                  {index < study.flow.steps.length - 1 && (
                    <span aria-hidden className="ml-2 text-fg-muted">
                      →
                    </span>
                  )}
                </h3>
                <p className="leading-relaxed text-fg-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </InViewReveal>
      </Container>
    </Section>
  );
}

/** 03 — Implemented features only, each linked to the code that implements it. */
export function FeaturesSection({ project, study }: Props) {
  return (
    <Section theme="canvas" aria-labelledby="features-title">
      <Container>
        <InViewReveal amount={0.1} className="flex flex-col gap-14 sm:gap-20">
          <SectionHeading
            id="features-title"
            index={3}
            label="Key features"
            aside="Implemented in the repository today. Each item links to the source that backs it."
          >
            What is actually built.
          </SectionHeading>
          <ul className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:ml-[calc(25%+0.375rem)] lg:w-[calc(75%-0.375rem)]">
            {study.features.map((feature) => (
              <li key={feature.name} data-reveal="rise" className="flex flex-col gap-3 border-t border-line pt-5">
                <h3 className="text-h3 font-semibold">{feature.name}</h3>
                <p className="leading-relaxed text-fg-muted">{feature.body}</p>
                <EvidenceList repositoryUrl={project.repositoryUrl} items={feature.evidence} />
              </li>
            ))}
          </ul>
        </InViewReveal>
      </Container>
    </Section>
  );
}

/** 04 + 05 — Stack groups, then decisions with their trade-offs. */
export function EngineeringSection({ project, study }: Props) {
  return (
    <Section theme="white" aria-labelledby="stack-title">
      <Container className="flex flex-col gap-24 sm:gap-32">
        <InViewReveal amount={0.15} className="flex flex-col gap-14 sm:gap-20">
          <SectionHeading id="stack-title" index={4} label="Technology">
            The stack, grouped by role.
          </SectionHeading>
          <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:ml-[calc(25%+0.375rem)] lg:w-[calc(75%-0.375rem)] lg:grid-cols-3">
            {study.stack.map((group) => (
              <div key={group.label} data-reveal="rise" className="flex flex-col gap-4 border-t border-line pt-5">
                <dt className="font-mono text-eyebrow text-fg-muted uppercase">{group.label}</dt>
                <dd>
                  <ul className="flex flex-col gap-1.5 text-lg font-medium">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </InViewReveal>

        <InViewReveal amount={0.1} className="flex flex-col gap-14 sm:gap-20">
          <SectionHeading
            id="decisions-title"
            index={5}
            label="Decisions"
            aside="Taken from the code and the project's own documentation. Trade-offs are stated where they follow from the implementation."
          >
            Technical decisions and their costs.
          </SectionHeading>
          <ol className="flex flex-col lg:ml-[calc(25%+0.375rem)] lg:w-[calc(75%-0.375rem)]">
            {study.decisions.map((decision, index) => (
              <li
                key={decision.title}
                data-reveal="rise"
                className="grid gap-4 border-t border-line py-8 sm:grid-cols-[3rem_1fr] sm:gap-6"
              >
                <span aria-hidden className="font-mono text-eyebrow text-fg-muted">
                  {pad(index + 1)}
                </span>
                <div className="flex flex-col gap-3">
                  <h3 className="text-h3 font-semibold">{decision.title}</h3>
                  <p className="leading-relaxed">{decision.body}</p>
                  {decision.tradeoff && (
                    <p className="border-l-2 border-blue pl-4 leading-relaxed text-fg-muted">
                      <span className="font-mono text-eyebrow text-fg uppercase">Trade-off · </span>
                      {decision.tradeoff}
                    </p>
                  )}
                  {decision.evidence && (
                    <EvidenceList repositoryUrl={project.repositoryUrl} items={decision.evidence} />
                  )}
                </div>
              </li>
            ))}
          </ol>
        </InViewReveal>
      </Container>
    </Section>
  );
}

/** 06 — Gallery of authentic captures. Rendered only when images exist. */
export function GallerySection({ study }: Props) {
  if (!study.gallery?.length) return null;
  return (
    <Section theme="canvas" aria-labelledby="gallery-title">
      <Container>
        <InViewReveal amount={0.1} className="flex flex-col gap-14 sm:gap-20">
          <SectionHeading id="gallery-title" index={6} label="Gallery">
            Screens, as captured.
          </SectionHeading>
          <div className="grid gap-10 lg:grid-cols-2">
            {study.gallery.map((image) => (
              <figure key={image.source} data-reveal="rise" className="flex flex-col gap-3">
                <div className="overflow-hidden rounded-[1.25rem] border border-line bg-black">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    placeholder="blur"
                    sizes="(min-width: 1024px) 38rem, 100vw"
                    className="aspect-[16/10] h-auto w-full object-cover object-top"
                  />
                </div>
                {image.caption && (
                  <figcaption className="font-mono text-eyebrow leading-relaxed text-fg-muted uppercase">
                    {image.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </InViewReveal>
      </Container>
    </Section>
  );
}

/** Status and limits: what is not built, not deployed, or not verifiable. */
export function LimitsSection({ study, index }: Props & { index: number }) {
  return (
    <Section theme="canvas" spacing="compact" aria-labelledby="limits-title" className="border-t border-line">
      <Container>
        <InViewReveal amount={0.2} className="flex flex-col gap-10">
          <SectionHeading id="limits-title" index={index} label="Status & limits">
            What this is not, yet.
          </SectionHeading>
          <ul className="flex flex-col lg:ml-[calc(25%+0.375rem)] lg:w-[calc(75%-0.375rem)]">
            {study.limits.map((limit) => (
              <li key={limit} data-reveal="rise" className="flex gap-4 border-t border-line py-5 leading-relaxed">
                <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-blue" />
                {limit}
              </li>
            ))}
          </ul>
        </InViewReveal>
      </Container>
    </Section>
  );
}

/**
 * Personal contribution. Rendered only for projects whose role the owner has stated.
 * The role is the owner's statement; the second column is limited to what the
 * repository's commit history shows, and says so.
 */
export function ContributionSection({ study, index }: Props & { index: number }) {
  const contribution = study.contribution;
  if (!contribution) return null;
  const columns = [
    { term: "My role", items: contribution.statements },
    { term: "From the commit history", items: contribution.fromRepository },
  ];
  return (
    <Section theme="white" spacing="compact" aria-labelledby="contribution-title">
      <Container>
        <InViewReveal amount={0.2} className="flex flex-col gap-10">
          <SectionHeading id="contribution-title" index={index} label="Contribution">
            {contribution.role}.
          </SectionHeading>
          <dl className="grid gap-x-10 gap-y-10 md:grid-cols-2 lg:ml-[calc(25%+0.375rem)] lg:w-[calc(75%-0.375rem)]">
            {columns.map((column) => (
              <div key={column.term} data-reveal="rise" className="flex flex-col gap-4 border-t border-line pt-5">
                <dt className="font-mono text-eyebrow text-fg-muted uppercase">{column.term}</dt>
                {column.items.map((item) => (
                  <dd key={item} className="text-lg leading-relaxed">
                    {item}
                  </dd>
                ))}
              </div>
            ))}
          </dl>
        </InViewReveal>
      </Container>
    </Section>
  );
}
