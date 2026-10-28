import type { StaticImageData } from "next/image";

/** Implementation status. Never upgrade a status without evidence. */
export type ProjectStatus = "shipped" | "in-progress" | "prototype" | "planned";

/** Event recognition. "participant" is never presented as a win. */
export type Recognition = {
  event: string;
  result: "winner" | "finalist" | "top-10" | "participant";
  year?: number;
};

export type ProjectCategory = "web" | "web3" | "ai" | "fullstack";

export type ProjectImage = {
  src: StaticImageData | string;
  alt: string;
  width?: number;
  height?: number;
  /** "placeholder" must be visibly labeled in the UI. */
  kind: "screenshot" | "mockup" | "diagram" | "placeholder";
};

/** Only URLs that were opened and confirmed to work. Missing links hide their CTA. */
export type ProjectLinks = {
  repo?: string;
  demo?: string;
};

/** Every block is optional; empty blocks are not rendered. */
export type CaseStudy = {
  problem?: string;
  approach?: string;
  solution?: string;
  contribution?: string[];
  outcomes?: string[];
  learnings?: string[];
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  status: ProjectStatus;
  stack: string[];
  role?: string;
  year?: number;
  recognition?: Recognition;
  links: ProjectLinks;
  heroImage?: ProjectImage;
  gallery?: ProjectImage[];
  caseStudy?: CaseStudy;
  /** 1–3 = primary featured slot; undefined = secondary grid. */
  featuredRank?: number;
};
