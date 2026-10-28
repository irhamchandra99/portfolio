import type { Project } from "./types";

/**
 * Project records. Intentionally empty until Phase 3, when each entry is
 * written from verified repository evidence (see docs/CONTENT_INVENTORY.md).
 */
export const projects: Project[] = [];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects
    .filter((project) => project.featuredRank !== undefined)
    .sort((a, b) => (a.featuredRank ?? 0) - (b.featuredRank ?? 0));
}

export function getOtherProjects(): Project[] {
  return projects.filter((project) => project.featuredRank === undefined);
}
