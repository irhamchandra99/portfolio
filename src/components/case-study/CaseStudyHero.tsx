import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { NavThemeHint } from "@/components/layout/NavThemeHint";
import { Section, type SectionTheme } from "@/components/layout/Section";
import { InViewReveal } from "@/components/motion/InViewReveal";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Button } from "@/components/ui/Button";
import type { Project, ProjectStatus } from "@/content/types";
import { cn } from "@/lib/cn";
import { MaskedWords, pad } from "./parts";

const statusLabels: Record<ProjectStatus, string> = {
  shipped: "Shipped",
  "in-progress": "In progress",
  prototype: "Prototype",
  planned: "Planned",
};

/** Same surfaces as the homepage cards, so the case study opens where the card left off. */
export const heroThemeBySlug: Record<string, SectionTheme> = {
  neurocart: "blue",
  "dead-pool": "dark",
  "ternak-creator": "canvas",
  tera: "dark",
};

type Fact = { label: string; value: string; note?: string };

function facts(project: Project): Fact[] {
  const study = project.caseStudy;
  const list: Fact[] = [{ label: "Category", value: project.category }];
  if (project.event) {
    list.push({
      label: "Built for",
      value: [project.event.name, project.event.year].filter(Boolean).join(" "),
      note: project.event.track,
    });
  }
  if (project.status) {
    list.push({ label: "Status", value: statusLabels[project.status], note: study?.network });
  } else if (study?.network) {
    list.push({ label: "Network", value: study.network });
  }
  if (project.team) {
    list.push({
      label: "Team",
      value: "Team project",
      note: study ? `${study.contributors} contributors on GitHub` : undefined,
    });
  }
  // Only when the owner has stated a role; other projects keep it unpublished.
  if (study?.contribution) {
    list.push({ label: "My role", value: study.contribution.role });
  }
  return list;
}

/** Typographic artwork for projects without a published screenshot. Not a stand-in image. */
function FallbackVisual({ project }: { project: Project }) {
  const steps = project.caseStudy?.flow.steps.map((step) => step.title) ?? project.flow ?? [];
  return (
    <figure className="flex flex-col gap-3">
      <div
        aria-hidden
        // No overflow-hidden: the ratio acts as a minimum, so five flow steps grow the box
        // on narrow screens instead of being clipped (Phase 7, 320px and 375px).
        className="flex aspect-[16/10] flex-col justify-between gap-6 rounded-[1.75rem] border border-line bg-white p-6 text-black sm:aspect-[16/8] sm:p-10 lg:p-14"
      >
        <p className="font-mono text-eyebrow text-muted uppercase">{project.category}</p>
        <ol className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[clamp(1.75rem,5.5vw,5rem)] leading-[0.95] font-semibold tracking-[-0.045em] uppercase">
          {steps.map((step, index) => (
            <li key={step} className="flex items-baseline gap-3">
              {index > 0 && <span className="text-blue">→</span>}
              <span className={index === steps.length - 1 ? "bg-lime px-[0.08em]" : undefined}>{step}</span>
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="flex items-center gap-2 font-mono text-eyebrow text-fg-muted uppercase">
        <span aria-hidden className="size-1.5 rounded-full bg-blue" />
        No product screenshots published yet · the artwork lists the implemented flow
      </figcaption>
    </figure>
  );
}

export function CaseStudyHero({ project, index, total }: { project: Project; index: number; total: number }) {
  const study = project.caseStudy;
  const theme = heroThemeBySlug[project.slug] ?? "canvas";
  const cover = project.coverImage;

  return (
    <Section theme={theme} spacing="none" aria-labelledby="project-title" className="pt-6 pb-16 sm:pt-10 sm:pb-24">
      <NavThemeHint theme={theme} />
      <Container className="flex flex-col gap-12 sm:gap-16">
        <InViewReveal amount={0.1} className="flex flex-col gap-10 sm:gap-12">
          <div className="flex items-center justify-between gap-4 border-b border-line font-mono text-eyebrow uppercase">
            <Link
              href="/#work"
              // Keeps the link clear of the sticky header when focus scrolls back up to it.
              className="group inline-flex min-h-11 scroll-mt-[calc(var(--header-height)+1.5rem)] items-center gap-2 text-fg-muted hover:text-fg"
            >
              <ArrowIcon direction="left" />
              Selected work
            </Link>
            <span>
              Case study {pad(index)} <span className="text-fg-muted">/ {pad(total)}</span>
            </span>
          </div>

          <div className="flex flex-col gap-8">
            <h1 id="project-title" className="text-display font-semibold break-words uppercase">
              <MaskedWords text={project.title} />
            </h1>
            {study && (
              <p data-reveal="rise" className="max-w-4xl text-h3 font-medium text-balance">
                {study.headline}
              </p>
            )}
          </div>

          <dl
            data-reveal="rise"
            className="grid grid-cols-1 gap-x-6 gap-y-6 border-t border-line pt-6 xs:grid-cols-2 lg:grid-cols-4"
          >
            {facts(project).map((fact) => (
              <div key={fact.label} className="flex flex-col gap-1.5">
                <dt className="font-mono text-eyebrow text-fg-muted uppercase">{fact.label}</dt>
                <dd className="font-medium">
                  {fact.value}
                  {fact.note && <span className="block text-sm font-normal text-fg-muted">{fact.note}</span>}
                </dd>
              </div>
            ))}
          </dl>

          <div data-reveal="rise" className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <ul aria-label={`${project.title} technology highlights`} className="flex max-w-3xl flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-line px-3 py-1.5 font-mono text-xs leading-none tracking-wide"
                >
                  {tech}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Button href={project.repositoryUrl} size="lg" className="group">
                Repository
                <ArrowIcon direction="up-right" />
              </Button>
              {project.liveUrl && (
                <Button href={project.liveUrl} variant="secondary" size="lg" className="group">
                  Live demo
                  <ArrowIcon direction="up-right" />
                </Button>
              )}
            </div>
          </div>
        </InViewReveal>

        {/* Outside the reveal: the cover is the likely LCP element and must not wait for JS. */}
        {cover ? (
          <figure className="flex flex-col gap-3">
            <div className="overflow-hidden rounded-[1.75rem] border border-line bg-black">
              <Image
                src={cover.src}
                alt={cover.alt}
                placeholder="blur"
                priority
                sizes="(min-width: 80rem) 76rem, 100vw"
                className="aspect-[16/10] h-auto w-full object-cover object-top"
              />
            </div>
            {cover.caption && (
              <figcaption className={cn("font-mono text-eyebrow text-fg-muted uppercase")}>{cover.caption}</figcaption>
            )}
          </figure>
        ) : (
          <FallbackVisual project={project} />
        )}
      </Container>
    </Section>
  );
}
