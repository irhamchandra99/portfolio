import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyHero } from "@/components/case-study/CaseStudyHero";
import {
  ContributionSection,
  EngineeringSection,
  FeaturesSection,
  FlowSection,
  GallerySection,
  LimitsSection,
  OverviewSection,
} from "@/components/case-study/CaseStudySections";
import { ProjectPager } from "@/components/case-study/ProjectPager";
import {
  getFeaturedIndex,
  getFeaturedProjects,
  getNextProject,
  getPreviousProject,
  getProject,
} from "@/content/projects";
import { site } from "@/content/site";

// Unknown slugs never reach this page: src/proxy.ts answers them with a 404 first.
// notFound() below stays as the fallback for anything the proxy matcher misses.

export function generateStaticParams() {
  return getFeaturedProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};

  const title = `${project.title} — Case study`;
  const description = project.caseStudy?.headline ?? project.summary;
  const url = `/projects/${project.slug}`;
  const cover = project.coverImage;
  // Projects without a screenshot share the site-wide card (src/app/opengraph-image.tsx).
  const fallbackImage = { url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}: case study` };

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      siteName: site.name,
      title: `${title} · ${site.name}`,
      description,
      locale: "en_US",
      images: cover
        ? [{ url: cover.src.src, width: cover.src.width, height: cover.src.height, alt: cover.alt }]
        : [fallbackImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · ${site.name}`,
      description,
      images: [cover ? cover.src.src : fallbackImage.url],
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const study = project.caseStudy;
  const total = getFeaturedProjects().length;
  // Gallery is section 06 only when it renders; limits take the next number.
  const limitsIndex = study?.gallery?.length ? 7 : 6;

  return (
    <>
      <CaseStudyHero project={project} index={getFeaturedIndex(slug)} total={total} />
      {study && (
        <>
          <OverviewSection project={project} study={study} />
          <FlowSection project={project} study={study} />
          <FeaturesSection project={project} study={study} />
          <EngineeringSection project={project} study={study} />
          <GallerySection project={project} study={study} />
          <LimitsSection project={project} study={study} index={limitsIndex} />
          <ContributionSection project={project} study={study} index={limitsIndex + 1} />
        </>
      )}
      <ProjectPager project={project} previous={getPreviousProject(slug)} next={getNextProject(slug)} />
    </>
  );
}
