import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { InViewReveal } from "@/components/motion/InViewReveal";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { journey } from "@/content/profile";
import { cn } from "@/lib/cn";
import { SectionIntro } from "../SectionIntro";
import { JourneyLine } from "./JourneyLine";

const pad = (value: number) => String(value).padStart(2, "0");

/**
 * 04 / Journey. Editorial timeline of what was built and learned, in order.
 * Periods come from public commit history only; undated milestones show no date.
 */
export function Journey() {
  return (
    <Section id="journey" theme="white" aria-labelledby="journey-title">
      <Container className="flex flex-col gap-16 sm:gap-24">
        <InViewReveal amount={0.3}>
          <SectionIntro
            id="journey-title"
            index="04"
            label="Journey"
            words="Built in"
            accent={{ text: "public.", className: "text-blue" }}
            aside="Projects and practice, in order. Dates come from my public commit history; where none can be checked, none is shown."
          />
        </InViewReveal>

        <div className="relative">
          <JourneyLine />
          <ol className="flex flex-col">
            {journey.map((milestone, index) => {
              const isNow = milestone.period === "Now";
              return (
                <li key={milestone.title} className="relative border-t border-line first:border-t-0">
                  {/* Node on the rail. */}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-11 -left-[4.5px] size-2.5 rounded-full border-2 border-surface sm:top-13",
                      isNow ? "bg-lime ring-1 ring-black" : "bg-blue",
                    )}
                  />
                  <InViewReveal
                    amount={0.4}
                    className="grid gap-5 py-10 pl-8 sm:py-12 sm:pl-12 lg:grid-cols-12 lg:gap-6"
                  >
                    <div data-reveal="fade" className="flex items-baseline gap-4 lg:col-span-3 lg:flex-col lg:gap-3">
                      <span
                        className={cn(
                          "text-[clamp(2.75rem,5vw,4.5rem)] leading-none font-semibold tracking-[-0.04em]",
                          isNow ? "text-fg" : "text-fg-muted",
                        )}
                      >
                        {pad(index + 1)}
                      </span>
                      {milestone.period && (
                        <span className="font-mono text-eyebrow uppercase">
                          {isNow ? <span className="bg-lime px-1.5 py-0.5 text-black">Now</span> : milestone.period}
                        </span>
                      )}
                    </div>
                    <div data-reveal="rise" className="flex max-w-3xl flex-col gap-4 lg:col-span-9">
                      <p className="font-mono text-eyebrow text-fg-muted uppercase">{milestone.context}</p>
                      <h3 className="text-h2 font-semibold">{milestone.title}</h3>
                      <p className="text-lg leading-relaxed text-fg-muted">{milestone.body}</p>
                      {(milestone.project || milestone.evidence) && (
                        <div className="flex flex-col gap-2 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
                          {milestone.project && (
                            <Link
                              href={`/projects/${milestone.project.slug}`}
                              className="group inline-flex min-h-11 w-fit items-center gap-2 font-medium text-link underline-offset-4 hover:underline"
                            >
                              {milestone.project.label}
                              <ArrowIcon direction="right" />
                            </Link>
                          )}
                          {milestone.evidence && (
                            <p className="font-mono text-xs text-fg-muted">Source: {milestone.evidence}</p>
                          )}
                        </div>
                      )}
                    </div>
                  </InViewReveal>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
