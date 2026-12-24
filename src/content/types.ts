import type { StaticImageData } from "next/image";

/** Implementation status. Never upgrade a status without evidence. */
export type ProjectStatus = "shipped" | "in-progress" | "prototype" | "planned";

/**
 * Event the project was built for. `result` is shown only for verified outcomes;
 * "participant" is never presented as a win.
 */
export type ProjectEvent = {
  name: string;
  year?: number;
  /** Track or category, as stated in the project's own repository. */
  track?: string;
  result?: "winner" | "finalist" | "top-10" | "participant";
};

export type ProjectImage = {
  src: StaticImageData;
  alt: string;
  /** Visible caption. Use it to say what the image is and when it was captured. */
  caption?: string;
  /** Where the image came from, for the asset log. Not rendered. */
  source: string;
};

/**
 * A file or folder in the project's repository that backs a claim.
 * `path` is repo-relative; a trailing "/" marks a folder.
 */
export type EvidenceRef = {
  path: string;
  /** Optional symbol or detail shown after the path, e.g. "getRequiredETH()". */
  detail?: string;
};

/** One step of the "How it works" sequence, in execution order. */
export type FlowStep = {
  title: string;
  /** Who or what performs the step, e.g. "Client", "Chainlink DON". */
  actor: string;
  body: string;
};

export type CaseStudyFeature = {
  name: string;
  body: string;
  evidence: EvidenceRef[];
};

export type StackGroup = {
  label: string;
  items: string[];
};

/** A technical decision as it appears in the code or the project's own docs. */
export type CaseStudyDecision = {
  title: string;
  body: string;
  /** Known cost or limit of the decision. Omit rather than guess. */
  tradeoff?: string;
  evidence?: EvidenceRef[];
};

/**
 * Case study content. Every value comes from the repository, the live deployment
 * or a public chain; unknown facts (personal role, results, dates) are left out.
 */
export type CaseStudy = {
  /** One specific sentence that says what the project does. */
  headline: string;
  overview: {
    what: string;
    problem: string;
    audience: string;
    approach: string;
  };
  flow: {
    intro: string;
    steps: FlowStep[];
  };
  features: CaseStudyFeature[];
  stack: StackGroup[];
  decisions: CaseStudyDecision[];
  /** Honest status and limits: testnet only, offline demo, missing tests, etc. */
  limits: string[];
  /** Number of contributors shown by the GitHub API. */
  contributors: number;
  /**
   * Personal contribution, only when the owner has stated it. `role` and `statements`
   * are the owner's own words; `fromRepository` lists only what the commit history shows.
   * Omitted for projects whose role is unconfirmed.
   */
  contribution?: {
    role: string;
    statements: string[];
    fromRepository: string[];
  };
  /** Where the work runs, e.g. "Base Sepolia testnet". Omit when unknown. */
  network?: string;
  gallery?: ProjectImage[];
};

/** Filter buttons on /projects, in display order. */
export const projectFilterCategories = [
  "Web App",
  "Web3",
  "Company Profile",
  "E-Commerce",
  "Landing Page",
  "Other",
] as const;

export type ProjectFilterCategory = (typeof projectFilterCategories)[number];

export type Project = {
  slug: string;
  title: string;
  /** One or two sentences, written only from repository evidence. */
  summary: string;
  /** Short display label, e.g. "AI × Web3". */
  category: string;
  /** The one filter group on /projects. Omitted = "Other". Does not replace `category`. */
  filterCategory?: ProjectFilterCategory;
  /** Omitted when the current state could not be verified. */
  status?: ProjectStatus;
  /** Technologies confirmed in the source code or manifests. */
  technologies: string[];
  /** True when the repository shows more than one contributor. */
  team: boolean;
  event?: ProjectEvent;
  /** Only URLs opened and confirmed to work. Missing links hide their CTA. */
  repositoryUrl: string;
  liveUrl?: string;
  coverImage?: ProjectImage;
  /** Verified core user flow, shown as typographic artwork when there is no cover image. */
  flow?: string[];
  caseStudy?: CaseStudy;
  /** 1–3 = primary featured slot; undefined = listed on /projects only. */
  featuredRank?: number;
};
