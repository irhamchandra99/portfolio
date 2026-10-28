import { Container } from "@/components/layout/Container";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { HeroStage, ParallaxLayer } from "./HeroStage";

/**
 * Typography-dominant hero. Fully server-rendered: every word is in the HTML and
 * visible without JS. `data-reveal` marks targets for the entrance in HeroStage;
 * their hidden start state only applies under `html.motion-ok` (see globals.css).
 */

/** One masked headline line. Each word slides up inside its own clipping box. */
function Line({ words, className, wordClassName }: { words: string[]; className?: string; wordClassName?: string }) {
  return (
    <span className={cn("block", className)}>
      {words.map((word, index) => (
        <span key={word}>
          <span className="-my-[0.1em] inline-block overflow-hidden py-[0.1em] align-top">
            <span data-reveal="word" className={cn("inline-block will-change-transform", wordClassName)}>
              {word}
            </span>
          </span>
          {index < words.length - 1 ? " " : null}
        </span>
      ))}{" "}
    </span>
  );
}

function ArrowIcon({ direction }: { direction: "down" | "up-right" }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={cn(
        "size-4 transition-transform duration-(--duration-short) ease-out-expo",
        direction === "down"
          ? "group-hover:translate-y-0.5 group-focus-visible:translate-y-0.5"
          : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5",
      )}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {direction === "down" ? <path d="M8 2.5v11m0 0 4.5-4.5M8 13.5 3.5 9" /> : <path d="M4.5 11.5l7-7m0 0H5.5m6 0v6" />}
    </svg>
  );
}

export function Hero() {
  return (
    <HeroStage
      data-theme="canvas"
      aria-labelledby="hero-title"
      className="relative flex min-h-[calc(100svh-var(--header-height))] flex-col overflow-x-clip bg-surface text-fg"
    >
      <Container size="wide" className="flex flex-1 flex-col pt-6 pb-8 sm:pt-10 sm:pb-10">
        <div className="flex items-center justify-between gap-4 border-b border-line pb-4 font-mono text-eyebrow text-fg-muted uppercase">
          <p data-reveal="eyebrow" className="flex items-center gap-2.5">
            <span aria-hidden className="size-1.5 rounded-full bg-blue" />
            Developer based in Yogyakarta
          </p>
          <p aria-hidden data-reveal="eyebrow" className="hidden sm:block">
            (01) Index
          </p>
        </div>

        <ParallaxLayer distance={140} fadeTo={0.2} className="flex flex-1 items-center py-10 lg:py-12">
          <h1 id="hero-title" className="w-full text-hero font-semibold uppercase">
            <Line words={["Building"]} />
            <Line words={["For", "the"]} className="md:pl-[1.15em]" />
            <span className="block md:flex md:items-end md:gap-[0.3em]">
              <Line words={["Web."]} wordClassName="text-blue" />
              <span className="mt-[0.4em] block text-[0.32em] leading-none tracking-[-0.02em] md:mt-0 md:mb-[0.16em] md:text-[0.2em]">
                <span className="relative inline-block overflow-hidden px-[0.3em] py-[0.2em]">
                  {/* Lime fill behind black text: 15.6:1. Lime is never used as text on light. */}
                  <span aria-hidden data-reveal="highlight" className="absolute inset-0 origin-left bg-lime" />
                  <span data-reveal="accent-word" className="relative inline-block whitespace-nowrap">
                    Exploring Web3.
                  </span>
                </span>
              </span>
            </span>
          </h1>
        </ParallaxLayer>

        <ParallaxLayer
          distance={60}
          fadeTo={0.1}
          fadeEnd={0.9}
          className="grid gap-8 border-t border-line pt-6 md:grid-cols-12 md:items-end md:gap-6"
        >
          <p data-reveal="support" className="max-w-md text-lead text-fg-muted md:col-span-5">
            Software Engineering Enthusiast &amp; Aspiring Web3 Developer.
          </p>

          <div className="flex flex-wrap items-center gap-3 md:col-span-6 md:col-start-7 md:justify-end lg:col-span-5 lg:col-start-7">
            <div data-reveal="cta">
              <MagneticButton href="/#work" size="lg">
                Explore Work
                <ArrowIcon direction="down" />
              </MagneticButton>
            </div>
            <div data-reveal="cta">
              <MagneticButton href={site.links.github} variant="secondary" size="lg">
                GitHub
                <ArrowIcon direction="up-right" />
              </MagneticButton>
            </div>
          </div>

          {/* Decorative cue: the Explore Work button is the accessible route to #work. */}
          <div
            aria-hidden
            data-reveal="cue"
            className="hidden items-center justify-end gap-3 font-mono text-eyebrow text-fg-muted uppercase lg:col-span-1 lg:flex"
          >
            <span className="[writing-mode:vertical-rl]">Scroll</span>
            <span className="relative h-14 w-px overflow-hidden bg-line">
              <span className="absolute inset-x-0 top-0 h-1/2 bg-fg" />
            </span>
          </div>
        </ParallaxLayer>
      </Container>
    </HeroStage>
  );
}
