import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { InViewReveal } from "@/components/motion/InViewReveal";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { getFeaturedProjects } from "@/content/projects";
import { ProjectCard } from "./ProjectCard";
import { ProjectStack, StackItem } from "./ProjectStack";

/** Masked word for the section heading; same mask geometry as the hero headline. */
function Word({ children, className }: { children: string; className?: string }) {
  return (
    <span className="-my-[0.1em] inline-block overflow-hidden py-[0.1em] align-top">
      <span data-reveal="word" className={`inline-block ${className ?? ""}`}>
        {children}
      </span>
    </span>
  );
}

/**
 * Selected Work. A normal-flow black section: the hero's curtain hands off into it,
 * then featured projects stack on scroll (a plain list with reduced motion).
 */
export function Work() {
  const projects = getFeaturedProjects();

  return (
    <Section id="work" theme="dark" spacing="none" aria-labelledby="work-title" className="pt-16 pb-24 sm:pt-24 sm:pb-32">
      <Container>
        <InViewReveal className="flex flex-col gap-8 pb-14 sm:pb-20 lg:grid lg:grid-cols-12 lg:items-end lg:gap-6">
          <div className="flex flex-col gap-6 lg:col-span-9">
            <p data-reveal="fade" className="font-mono text-eyebrow text-fg-muted uppercase">
              02 / Selected Work
            </p>
            <h2 id="work-title" className="text-display font-semibold uppercase">
              <Word>Selected</Word> <Word className="text-lime">Work.</Word>
            </h2>
          </div>
          <p data-reveal="rise" className="max-w-sm text-lead text-fg-muted lg:col-span-3 lg:justify-self-end">
            A selection of things I&rsquo;ve built and explored.
          </p>
        </InViewReveal>

        <ProjectStack total={projects.length} className="flex flex-col gap-6 stack:gap-0">
          {projects.map((project, index) => (
            <StackItem
              key={project.slug}
              index={index}
              className={index < projects.length - 1 ? "stack:mb-[18svh]" : undefined}
            >
              <InViewReveal amount={0.2}>
                <ProjectCard project={project} index={index} total={projects.length} />
              </InViewReveal>
            </StackItem>
          ))}
        </ProjectStack>

        <div className="flex justify-center pt-14 sm:pt-20">
          <MagneticButton href="/projects" size="lg">
            Explore All Projects
            <ArrowIcon direction="right" />
          </MagneticButton>
        </div>
      </Container>
    </Section>
  );
}
