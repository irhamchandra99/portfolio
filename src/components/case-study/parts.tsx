import type { ReactNode } from "react";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import type { EvidenceRef } from "@/content/types";
import { cn } from "@/lib/cn";

export const pad = (value: number) => String(value).padStart(2, "0");

// Shared with the homepage sections; re-exported so case study imports stay unchanged.
export { MaskedWords } from "@/components/ui/MaskedWords";

/**
 * Section heading in the homepage's editorial pattern: mono index + label,
 * then a large heading. The number orders the page, it is not decoration.
 */
export function SectionHeading({
  id,
  index,
  label,
  children,
  aside,
}: {
  id: string;
  index: number;
  label: string;
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6 border-t border-line pt-6 lg:grid lg:grid-cols-12 lg:gap-6">
      <p data-reveal="fade" className="font-mono text-eyebrow text-fg-muted uppercase lg:col-span-3">
        {pad(index)} / {label}
      </p>
      <div className="flex flex-col gap-6 lg:col-span-9">
        <h2 id={id} data-reveal="rise" className="max-w-4xl text-h2 font-semibold">
          {children}
        </h2>
        {aside && (
          <div data-reveal="rise" className="max-w-2xl text-lead text-fg-muted">
            {aside}
          </div>
        )}
      </div>
    </div>
  );
}

/** Link to a file or folder in the project's repository, on its default branch. */
export function evidenceHref(repositoryUrl: string, ref: EvidenceRef) {
  const isFolder = ref.path.endsWith("/");
  const path = ref.path
    .replace(/\/$/, "")
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
  return `${repositoryUrl}/${isFolder ? "tree" : "blob"}/HEAD/${path}`;
}

export function EvidenceList({
  repositoryUrl,
  items,
  className,
}: {
  repositoryUrl: string;
  items: EvidenceRef[];
  className?: string;
}) {
  return (
    <ul aria-label="Source in the repository" className={cn("flex flex-wrap gap-x-4 gap-y-1", className)}>
      {items.map((ref) => (
        <li key={`${ref.path}-${ref.detail ?? ""}`}>
          <a
            href={evidenceHref(repositoryUrl, ref)}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-11 items-center gap-1.5 font-mono text-xs break-all text-fg-muted underline-offset-4 hover:text-fg hover:underline sm:min-h-8"
          >
            <span>
              {ref.path}
              {ref.detail && <span className="text-fg-muted"> · {ref.detail}</span>}
            </span>
            <span className="sr-only"> (source file, opens in new tab)</span>
            <ArrowIcon direction="up-right" className="size-3" />
          </a>
        </li>
      ))}
    </ul>
  );
}
