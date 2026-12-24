import type { MetadataRoute } from "next";
import { getAllProjects } from "@/content/projects";
import { siteUrl } from "@/content/site";

/** Public, indexable routes only: the homepage, the project index, the services page and each case study. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/projects`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/jasa`, changeFrequency: "monthly", priority: 0.9 },
    ...getAllProjects().map((project) => ({
      url: `${siteUrl}/projects/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
