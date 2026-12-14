import type { MetadataRoute } from "next";
import { getFeaturedProjects } from "@/content/projects";
import { siteUrl } from "@/content/site";

/** Public, indexable routes only: the homepage and each case study. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    ...getFeaturedProjects().map((project) => ({
      url: `${siteUrl}/projects/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
