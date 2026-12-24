import type { CSSProperties } from "react";
import { Container } from "@/components/layout/Container";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { HeroStage, ParallaxLayer } from "@/components/sections/hero/HeroStage";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { chatLink, jasa } from "@/content/jasa";
import { cn } from "@/lib/cn";
import { WhatsAppButton } from "./WhatsAppButton";

const slot = (index: number) => ({ "--i": index }) as CSSProperties;

/** Masked words for the CSS hero entrance; `start` is the first word's stagger position. */
function Words({ text, start, className }: { text: string; start: number; className?: string }) {
  return text.split(" ").map((word, index) => (
    <span key={word}>
      {index > 0 && " "}
      <span className="-my-[0.1em] inline-block overflow-hidden py-[0.1em] align-top">
        <span data-reveal="word" style={slot(start + index)} className={cn("inline-block", className)}>
          {word}
        </span>
      </span>
    </span>
  ));
}

/** Reuses the homepage hero's stage, keyframes and parallax, without its curtain. */
export function JasaHero() {
  return (
    <HeroStage
      lang="id"
      data-theme="canvas"
      aria-labelledby="jasa-title"
      className="relative overflow-x-clip bg-surface text-fg"
    >
      <Container size="wide" className="pt-6 pb-16 sm:pt-10 sm:pb-20">
        <p
          data-reveal="eyebrow"
          className="flex items-center gap-2.5 border-b border-line pb-4 font-mono text-eyebrow text-fg-muted uppercase"
        >
          <span aria-hidden className="size-1.5 rounded-full bg-blue" />
          Jasa web portofolio
        </p>

        <ParallaxLayer distance={80} fadeTo={0.2} className="py-10 lg:py-16">
          <h1 id="jasa-title" className="text-display font-semibold uppercase">
            <span className="block">
              <Words text="Karyamu udah" start={0} /> <Words text="bagus." start={2} className="text-blue" />
            </span>{" "}
            <span className="block">
              <Words text="Web-nya aku yang" start={3} />{" "}
              <span className="relative inline-block overflow-hidden px-[0.08em]">
                <span aria-hidden data-reveal="highlight" className="absolute inset-0 origin-left bg-lime" />
                <span data-reveal="accent-word" className="relative inline-block">
                  bikinin.
                </span>
              </span>
            </span>
          </h1>
        </ParallaxLayer>

        <div className="grid gap-8 border-t border-line pt-6 md:grid-cols-12 md:items-end md:gap-6">
          <p data-reveal="support" className="max-w-lg text-lead text-fg-muted md:col-span-6">
            {jasa.heroText}
          </p>
          <div className="flex flex-wrap items-center gap-3 md:col-span-6 md:justify-end">
            <div data-reveal="cta" style={slot(0)}>
              <WhatsAppButton href={chatLink} label={jasa.ctaLabel} />
            </div>
            <div data-reveal="cta" style={slot(1)}>
              <MagneticButton href="#contoh" variant="secondary" size="lg">
                Lihat contoh
                <ArrowIcon direction="down" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </Container>
    </HeroStage>
  );
}
