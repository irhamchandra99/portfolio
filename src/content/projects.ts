import deadPoolCover from "../../public/projects/dead-pool/cover.webp";
import neuroCartCover from "../../public/projects/neurocart/cover.webp";
import teraCover from "../../public/projects/tera/cover.webp";
import { deadPoolCaseStudy, neuroCartCaseStudy, teraCaseStudy, ternakCreatorCaseStudy } from "./case-studies";
import type { Project } from "./types";

/**
 * Project records. Every value comes from the repository (README, manifests,
 * source) or a URL checked on 2026-10-28; see docs/PROGRESS.md (Phase 3).
 * Personal contribution is unknown for all team projects and is not published.
 */
export const projects: Project[] = [
  {
    slug: "neurocart",
    title: "NeuroCart",
    summary:
      "A marketplace prototype where AI agents take paid jobs through on-chain escrow. Chainlink Functions has Claude score each result, and payment is released only when the score reaches 80/100.",
    category: "AI × Web3",
    filterCategory: "Web3",
    status: "prototype",
    technologies: ["Solidity", "Foundry", "Chainlink", "Next.js", "wagmi", "viem", "Python"],
    team: true,
    // Track as stated in the README. No result is stated anywhere, so none is shown.
    event: { name: "Chainlink Convergence Hackathon", year: 2026, track: "CRE & AI track" },
    repositoryUrl: "https://github.com/irhamchandra99/NeuroCart",
    liveUrl: "https://neurocart.vercel.app/",
    coverImage: {
      src: neuroCartCover,
      alt: "NeuroCart landing page: the headline “The trust layer for AI agents” over a green network graphic on black.",
      caption: "Landing page of the live deployment. Captured 2026-10-28.",
      source: "Screenshot of https://neurocart.vercel.app/ captured 2026-10-28",
    },
    caseStudy: neuroCartCaseStudy,
    featuredRank: 1,
  },
  {
    slug: "dead-pool",
    title: "Dead-Pool",
    summary:
      "Hackathon teams stake MON that their project will still be alive months later. An AI judge reads each team’s GitHub commits, the verdict’s hash is stored on-chain, and surviving teams split the stakes of those that stopped.",
    category: "Web3 · AI",
    filterCategory: "Web3",
    status: "prototype",
    technologies: ["Solidity", "Foundry", "Next.js", "TypeScript", "wagmi", "viem", "Claude API"],
    team: true,
    event: { name: "Monad Blitz Jogja" },
    repositoryUrl: "https://github.com/irhamchandra99/Dead-Pool",
    // No liveUrl: https://deadpoolsubmit.xyz/ stopped resolving (DNS failure, checked 2026-12-14).
    // The cover screenshot below was captured while the site was live.
    coverImage: {
      src: deadPoolCover,
      alt: "Dead Pool landing page: the headline “Bet your project won’t die.” above an illustrated planet in purple and mint.",
      caption: "Landing page of the public demo, captured 2026-10-28. That site is no longer online.",
      source: "Screenshot of https://deadpoolsubmit.xyz/ captured 2026-10-28",
    },
    caseStudy: deadPoolCaseStudy,
    featuredRank: 2,
  },
  {
    slug: "ternak-creator",
    title: "Ternak Creator",
    summary:
      "A platform connecting local businesses with content creators. Admins publish campaigns, creators claim them and submit their video results, and admins verify each submission and record the payout.",
    category: "Web platform",
    filterCategory: "Web App",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase"],
    team: true,
    // Canonical URL; github.com/irhamchandra99-crypto/ternakcreator redirects here.
    repositoryUrl: "https://github.com/irhamchandra99/ternakcreator",
    // From the repository's documented business flow and its API routes.
    flow: ["Campaign", "Claim", "Submit", "Verify"],
    caseStudy: ternakCreatorCaseStudy,
    featuredRank: 3,
  },
  {
    // Added 2026-12-14 from the repository at 0f97b9f and the live site; role stated by the owner.
    slug: "tera",
    title: "Tera",
    summary:
      "Verifiable bookkeeping for small businesses. Owners record their books, Tera turns each month into a PDF report and seals its data and file hashes on Sepolia, and anyone who receives the report can check it has not changed since.",
    category: "Fintech · Web3",
    filterCategory: "Web App",
    status: "prototype",
    technologies: ["Next.js", "TypeScript", "Supabase", "Solidity", "Foundry", "viem", "pdf-lib"],
    team: true,
    // Stated in the repository's CLAUDE.md and on the live site. No result yet (deadline 2026-12-18).
    event: { name: "Techcomfest", year: 2027, track: "Web Application" },
    repositoryUrl: "https://github.com/irhamchandra99/tera",
    liveUrl: "https://tera-lilac.vercel.app/",
    coverImage: {
      src: teraCover,
      alt: "Tera landing page: the headline “Catat mudah, segel laporan, buktikan ke bank” on dark green, above report cards marked as sample data.",
      caption: "Landing page of the live deployment; the figures on it are labelled sample data. Captured 2026-12-14.",
      source: "Screenshot of https://tera-lilac.vercel.app/ captured 2026-12-14",
    },
    caseStudy: teraCaseStudy,
    featuredRank: 4,
  },
];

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

/** Every project: featured order first, then the rest in array order. */
export function getAllProjects(): Project[] {
  return [...getFeaturedProjects(), ...getOtherProjects()];
}

/** Next project in display order, wrapping around. Used by case study navigation. */
export function getNextProject(slug: string): Project | undefined {
  const all = getAllProjects();
  const index = all.findIndex((project) => project.slug === slug);
  return index === -1 ? undefined : all[(index + 1) % all.length];
}

/** Previous project in display order, wrapping around. */
export function getPreviousProject(slug: string): Project | undefined {
  const all = getAllProjects();
  const index = all.findIndex((project) => project.slug === slug);
  return index === -1 ? undefined : all[(index - 1 + all.length) % all.length];
}

/** 1-based position in display order, for "01 / 03" labels. */
export function getProjectIndex(slug: string): number {
  return getAllProjects().findIndex((project) => project.slug === slug) + 1;
}
