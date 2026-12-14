import type { ReactNode } from "react";
import { MaskedWords } from "@/components/ui/MaskedWords";

/**
 * Homepage section opener, same pattern as Selected Work: mono "NN / Label"
 * eyebrow, display heading with masked words, optional short aside on the right.
 * Must sit inside an InViewReveal (fade / word / rise reveals).
 */
export function SectionIntro({
  id,
  index,
  label,
  words,
  accent,
  aside,
}: {
  id: string;
  index: string;
  label: string;
  /** Heading words before the accented part. */
  words: string;
  /** Last part of the heading, shown in the section's accent color. */
  accent?: { text: string; className: string };
  aside?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-8 lg:grid lg:grid-cols-12 lg:items-end lg:gap-6">
      <div className="flex flex-col gap-6 lg:col-span-9">
        <p data-reveal="fade" className="font-mono text-eyebrow text-fg-muted uppercase">
          {index} / {label}
        </p>
        <h2 id={id} className="text-display font-semibold uppercase">
          <MaskedWords text={words} />
          {accent && (
            <>
              {" "}
              <MaskedWords text={accent.text} className={accent.className} />
            </>
          )}
        </h2>
      </div>
      {aside && (
        <div data-reveal="rise" className="max-w-sm text-lead text-fg-muted lg:col-span-3 lg:justify-self-end">
          {aside}
        </div>
      )}
    </div>
  );
}
