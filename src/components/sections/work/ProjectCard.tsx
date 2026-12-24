import Image from "next/image";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import type { Project, ProjectStatus } from "@/content/types";
import { cn } from "@/lib/cn";

/** Card surfaces in featured order: blue, raised black, light canvas, raised black. */
type CardTheme = "blue" | "dark" | "canvas";

const themeBySlug: Record<string, CardTheme> = {
  neurocart: "blue",
  "dead-pool": "dark",
  "ternak-creator": "canvas",
  // Dark after the light Ternak card keeps the stack alternating as cards cover each other.
  tera: "dark",
};
const fallbackThemes: CardTheme[] = ["blue", "dark", "canvas"];

const surfaces: Record<CardTheme, string> = {
  blue: "",
  // Raised black so the card separates from the black section behind it.
  dark: "bg-black-raised",
  canvas: "",
};

const statusLabels: Record<ProjectStatus, string> = {
  shipped: "Shipped",
  "in-progress": "In progress",
  prototype: "Prototype",
  planned: "Planned",
};

const pad = (value: number) => String(value).padStart(2, "0");

function ProjectVisual({ project, sizes }: { project: Project; sizes: string }) {
  if (project.coverImage) {
    return (
      <div className="overflow-hidden rounded-2xl border border-line bg-black">
        <Image
          src={project.coverImage.src}
          alt={project.coverImage.alt}
          placeholder="blur"
          sizes={sizes}
          className="aspect-[16/10] h-auto w-full object-cover object-top transition-transform duration-(--duration-transition) ease-out-expo group-hover/card:scale-[1.03]"
        />
      </div>
    );
  }

  // No verified screenshot: typographic artwork instead of a stand-in image.
  // No overflow-hidden: the 16:10 ratio is a minimum, so the box grows instead of
  // clipping the caption on 320px screens (Phase 7).
  return (
    <figure className="flex aspect-[16/10] flex-col justify-between rounded-2xl border border-line bg-white p-6 sm:p-8">
      <p aria-hidden className="text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.9] font-semibold tracking-[-0.045em] uppercase transition-transform duration-(--duration-transition) ease-out-expo group-hover/card:translate-x-1">
        {project.title}
      </p>
      <figcaption className="flex flex-col gap-3 font-mono text-eyebrow uppercase sm:flex-row sm:items-end sm:justify-between">
        {project.flow && (
          <span className="text-fg">
            <span className="sr-only">Product flow: </span>
            {project.flow.join(" → ")}
          </span>
        )}
        <span className="flex items-center gap-2 text-fg-muted">
          <span aria-hidden className="size-1.5 rounded-full bg-blue" />
          Screenshot not yet published
        </span>
      </figcaption>
    </figure>
  );
}

function ExternalLink({ href, label, project }: { href: string; label: string; project: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
    >
      {label}
      <span className="sr-only">
        {" "}
        for {project} (opens in new tab)
      </span>
      <ArrowIcon direction="up-right" />
    </a>
  );
}

type ProjectCardProps = {
  project: Project;
  index: number;
  total: number;
  /** "feature": wide card of the homepage stack. "grid": always stacked, for /projects. */
  layout?: "feature" | "grid";
};

/** Project card. Server component; the magnetic CTA is the only client island. */
export function ProjectCard({ project, index, total, layout = "feature" }: ProjectCardProps) {
  const grid = layout === "grid";
  // The homepage card sits under the section's h2; on /projects it sits right under the h1.
  const Heading = grid ? "h2" : "h3";
  const theme = themeBySlug[project.slug] ?? fallbackThemes[index % fallbackThemes.length];
  const titleId = `project-${project.slug}`;
  const meta = [
    project.event && [project.event.name, project.event.year].filter(Boolean).join(" "),
    project.status && statusLabels[project.status],
    project.team && "Team project",
  ].filter((item): item is string => Boolean(item));

  return (
    <article
      data-theme={theme}
      aria-labelledby={titleId}
      className={cn(
        "group/card border border-line bg-surface p-5 text-fg sm:p-8",
        grid ? "flex h-full flex-col gap-6" : "grid gap-5 sm:gap-8 lg:grid-cols-12 lg:gap-10 lg:p-10",
        "rounded-[1.75rem]",
        surfaces[theme],
      )}
    >
      <div data-reveal="rise" className={cn("flex min-w-0 flex-col", grid ? "grow gap-6" : "gap-4 sm:gap-6 lg:col-span-5")}>
        <div className="flex items-center justify-between gap-4 border-b border-line pb-4 font-mono text-eyebrow uppercase">
          <span>
            {pad(index + 1)} <span className="text-fg-muted">/ {pad(total)}</span>
          </span>
          <span className="text-fg-muted">{project.category}</span>
        </div>

        <div className="flex flex-col gap-4">
          <Heading id={titleId} className={cn("font-semibold", grid ? "text-h2" : "text-h1")}>
            {project.title}
          </Heading>
          {meta.length > 0 && (
            <p className="font-mono text-eyebrow text-fg-muted uppercase">{meta.join(" · ")}</p>
          )}
          <p className="text-fg-muted">{project.summary}</p>
        </div>

        <ul aria-label={`${project.title} technologies`} className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-line px-3 py-1 font-mono text-xs leading-none tracking-wide"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
          <MagneticButton href={`/projects/${project.slug}`} strength={0.2}>
            View case study<span className="sr-only">: {project.title}</span>
            <ArrowIcon direction="right" />
          </MagneticButton>
          <ExternalLink href={project.repositoryUrl} label="Repository" project={project.title} />
          {project.liveUrl && <ExternalLink href={project.liveUrl} label="Live demo" project={project.title} />}
        </div>
      </div>

      <div data-reveal="rise" className={cn("order-first min-w-0", !grid && "lg:order-none lg:col-span-7 lg:self-center")}>
        <ProjectVisual
          project={project}
          sizes={
            grid
              ? "(min-width: 1280px) 36rem, (min-width: 768px) 50vw, 100vw"
              : "(min-width: 1024px) 44rem, (min-width: 640px) 90vw, 100vw"
          }
        />
      </div>
    </article>
  );
}
