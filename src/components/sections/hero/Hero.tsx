import type { CSSProperties } from "react";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { CardLayer, HeroCurtain, HeroStage, ParallaxLayer } from "./HeroStage";
import { HeroMarquee } from "./HeroMarquee";
import { IdCard } from "./IdCard";
import { LANYARD } from "./lanyard";

/**
 * Typography-dominant hero. Fully server-rendered: every word is in the HTML and
 * visible without JS. `data-reveal` marks the entrance targets. The entrance is CSS
 * keyframes in globals.css that start at first paint, so it no longer waits for
 * hydration (Phase 7 found a ~2.8s LCP render delay from that wait). It runs only
 * under `html.motion-ok`; `--i` is each element's stagger position.
 */

/** One masked headline line. Each word slides up inside its own clipping box. */
function Line({
  words,
  start,
  className,
  wordClassName,
}: {
  words: string[];
  /** Stagger position of the first word across the whole headline. */
  start: number;
  className?: string;
  wordClassName?: string;
}) {
  return (
    <span className={cn("block", className)}>
      {words.map((word, index) => (
        <span key={word}>
          <span className="-my-[0.1em] inline-block overflow-hidden py-[0.1em] align-top">
            <span
              data-reveal="word"
              style={{ "--i": start + index } as CSSProperties}
              className={cn("inline-block", wordClassName)}
            >
              {word}
            </span>
          </span>
          {index < words.length - 1 ? " " : null}
        </span>
      ))}{" "}
    </span>
  );
}

export function Hero() {
  return (
    <HeroStage
      data-theme="canvas"
      data-hero-home
      aria-labelledby="hero-title"
      // Sizes and position of the ID card are derived from these in globals.css.
      style={
        {
          "--id-strap-small": LANYARD.strapLength.small,
          "--id-strap-large": LANYARD.strapLength.large,
        } as CSSProperties
      }
      className="relative flex min-h-[calc(100svh-var(--header-height))] flex-col overflow-x-clip bg-surface text-fg"
    >
      {/* Framed panel. It is not positioned and does not clip: the card's layer measures
          itself against the whole hero, and the card may hang over the panel's edges. */}
      <div data-hero-panel className="mx-3 mt-3 mb-3 flex flex-1 flex-col md:mx-6 lg:mb-2">
        <div className="mx-auto flex w-full max-w-[117rem] flex-1 flex-col px-5 pt-5 pb-8 md:px-10 md:pt-10 lg:pt-[clamp(1rem,28svh-10.4rem,2.5rem)] lg:pb-3">
          <div className="flex items-center justify-between gap-4 border-b border-line pb-4 font-mono lg:pb-3 text-eyebrow text-fg-muted uppercase">
            <p data-reveal="eyebrow" className="flex items-center gap-2.5">
              <span aria-hidden className="size-1.5 rounded-full bg-blue" />
              Developer based in Yogyakarta
            </p>
            <p aria-hidden data-reveal="eyebrow" className="hidden sm:block">
              (01) Index
            </p>
          </div>

          <ParallaxLayer distance={140} fadeTo={0.2} className="flex flex-1 items-center py-10 lg:py-[clamp(0.5rem,2svh,3rem)]">
            <h1 id="hero-title" className="w-full text-hero font-semibold uppercase">
              <Line words={["Building"]} start={0} />
              <Line words={["For", "the"]} start={1} className="md:pl-[1.15em]" />
              <span className="block md:flex md:items-end md:gap-[0.3em]">
                <Line words={["Web."]} start={3} wordClassName="text-blue" />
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

          {/* Under the headline on small screens; from 1024px it hangs from the top of the screen. */}
          <CardLayer distance={60}>
            <IdCard />
          </CardLayer>

          <ParallaxLayer distance={60} fadeTo={0.1} fadeEnd={0.9} className="relative">
            {/* From 1024px this block ends before the ID card, so the space under the card stays empty. */}
            <div className="grid gap-8 border-t border-line pt-6 md:flex md:items-end md:justify-between md:gap-6 lg:w-(--hero-left) lg:flex-col lg:items-start lg:justify-start lg:gap-4 lg:pt-5 xl:flex-row xl:items-end xl:gap-8">
              <p data-reveal="support" className="max-w-md text-lead text-fg-muted">
                Software Engineering Enthusiast &amp; Aspiring Web3 Developer.
              </p>

              <div className="flex flex-wrap items-center gap-3 md:shrink-0 md:flex-nowrap">
                <div data-reveal="cta" style={{ "--i": 0 } as CSSProperties}>
                  <MagneticButton href="/#work" size="lg">
                    Explore Work
                    <ArrowIcon direction="down" />
                  </MagneticButton>
                </div>
                <div data-reveal="cta" style={{ "--i": 1 } as CSSProperties}>
                  <MagneticButton href={site.links.github} variant="secondary" size="lg">
                    GitHub
                    <ArrowIcon direction="up-right" />
                  </MagneticButton>
                </div>
              </div>
            </div>

            {/* Decorative cue: the Explore Work button is the accessible route to #work. */}
            <div
              aria-hidden
              data-reveal="cue"
              className="absolute right-0 bottom-0 hidden items-center justify-end gap-3 font-mono text-eyebrow text-fg-muted uppercase lg:flex"
            >
              <span className="[writing-mode:vertical-rl]">Scroll</span>
              <span className="relative h-14 w-px overflow-hidden bg-line">
                <span className="absolute inset-x-0 top-0 h-1/2 bg-fg" />
              </span>
            </div>
          </ParallaxLayer>
        </div>
        <HeroMarquee />
      </div>
      <HeroCurtain />
    </HeroStage>
  );
}
