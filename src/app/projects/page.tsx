import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { NavThemeHint } from "@/components/layout/NavThemeHint";
import { Section } from "@/components/layout/Section";
import { InViewReveal } from "@/components/motion/InViewReveal";
import { ProjectFilter } from "@/components/sections/work/ProjectFilter";
import { ProjectCard } from "@/components/sections/work/ProjectCard";
import { MaskedWords } from "@/components/ui/MaskedWords";
import { getAllProjects } from "@/content/projects";
import { site } from "@/content/site";

const title = "All Projects";
const description = `Every project published by ${site.name}, with a case study for each one.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/projects" },
  openGraph: {
    type: "website",
    url: "/projects",
    siteName: site.name,
    title: `${title} · ${site.name}`,
    description,
    locale: "en_US",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}: ${title}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} · ${site.name}`,
    description,
    images: ["/opengraph-image"],
  },
};

/** Project index. Same dark surface and cards as Selected Work on the homepage. */
export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <Section theme="dark" spacing="none" aria-labelledby="projects-title" className="pt-16 pb-24 sm:pt-24 sm:pb-32">
      <NavThemeHint theme="dark" />
      <Container>
        <InViewReveal
          amount={0.1}
          className="flex flex-col gap-8 pb-12 sm:pb-16 lg:grid lg:grid-cols-12 lg:items-end lg:gap-6"
        >
          <div className="flex flex-col gap-6 lg:col-span-9">
            <p data-reveal="fade" className="font-mono text-eyebrow text-fg-muted uppercase">
              Project index
            </p>
            <h1 id="projects-title" className="text-display font-semibold uppercase">
              <MaskedWords text="All" /> <MaskedWords text="Projects." className="text-lime" />
            </h1>
          </div>
          <p data-reveal="rise" className="max-w-sm text-lead text-fg-muted lg:col-span-3 lg:justify-self-end">
            Everything published here so far, each with its own case study.
          </p>
        </InViewReveal>

        <ProjectFilter
          items={projects.map((project, index) => ({
            slug: project.slug,
            category: project.filterCategory ?? "Other",
            card: <ProjectCard project={project} index={index} total={projects.length} layout="grid" />,
          }))}
        />
      </Container>
    </Section>
  );
}
