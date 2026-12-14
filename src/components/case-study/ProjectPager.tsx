import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Button } from "@/components/ui/Button";
import type { Project } from "@/content/types";

/**
 * Closing block: repository link again, then previous / next case study in featured
 * order (wrapping), and a way back to Selected Work. Plain links: no page transition
 * here (Phase 6); the next page's hero entrance does the work.
 */
export function ProjectPager({
  project,
  previous,
  next,
}: {
  project: Project;
  previous?: Project;
  next?: Project;
}) {
  return (
    <Section theme="dark" aria-labelledby="pager-title">
      <Container className="flex flex-col gap-16 sm:gap-24">
        <div className="flex flex-col gap-8 border-t border-line pt-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-4">
            <p className="font-mono text-eyebrow text-fg-muted uppercase">Source</p>
            <h2 id="pager-title" className="text-h2 font-semibold">
              Read the code behind {project.title}.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={project.repositoryUrl} size="lg" className="group">
              Repository on GitHub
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

        <nav aria-label="Case studies" className="flex flex-col gap-10">
          <ul className="grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line md:grid-cols-2">
            {previous && previous.slug !== project.slug && (
              <li className="bg-black">
                <Link
                  href={`/projects/${previous.slug}`}
                  className="group flex h-full flex-col gap-6 p-6 transition-colors duration-(--duration-short) hover:bg-black-raised sm:p-10"
                >
                  <span className="flex items-center gap-2 font-mono text-eyebrow text-fg-muted uppercase">
                    <ArrowIcon direction="left" />
                    Previous project
                  </span>
                  <span className="text-h1 font-semibold break-words uppercase">{previous.title}</span>
                </Link>
              </li>
            )}
            {next && next.slug !== project.slug && (
              <li className="bg-black">
                <Link
                  href={`/projects/${next.slug}`}
                  className="group flex h-full flex-col items-end gap-6 p-6 text-right transition-colors duration-(--duration-short) hover:bg-black-raised sm:p-10"
                >
                  <span className="flex items-center gap-2 font-mono text-eyebrow text-fg-muted uppercase">
                    Next project
                    <ArrowIcon direction="right" />
                  </span>
                  <span className="text-h1 font-semibold break-words text-lime uppercase">{next.title}</span>
                </Link>
              </li>
            )}
          </ul>
          <Link
            href="/#work"
            className="group inline-flex min-h-11 w-fit items-center gap-2 text-sm font-medium text-fg-muted hover:text-fg"
          >
            <ArrowIcon direction="left" />
            Back to Selected Work
          </Link>
        </nav>
      </Container>
    </Section>
  );
}
