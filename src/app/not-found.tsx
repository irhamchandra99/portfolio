import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

/** App-wide 404, in the portfolio's own type and tokens. Server component, no motion. */
export default function NotFound() {
  return (
    <Section theme="canvas" aria-labelledby="not-found-title">
      <Container className="flex flex-col gap-8">
        <p className="flex items-center gap-2 font-mono text-eyebrow text-fg-muted uppercase">
          <span aria-hidden className="size-1.5 rounded-full bg-blue" />
          Error 404
        </p>
        <h1 id="not-found-title" className="text-display font-semibold uppercase">
          Page not <span className="bg-lime px-[0.08em] text-black">found.</span>
        </h1>
        <p className="max-w-md text-lead text-fg-muted">
          This page does not exist. It may have been moved, or the link is wrong.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button href="/" size="lg">
            Back to home
            <ArrowIcon direction="right" />
          </Button>
          <Button href="/#work" variant="secondary" size="lg">
            Selected work
            <ArrowIcon direction="right" />
          </Button>
        </div>
      </Container>
    </Section>
  );
}
