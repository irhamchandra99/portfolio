/**
 * Homepage About, Journey and Stack content.
 *
 * Sources (checked 2026-12-14):
 * - Owner brief: IT student, Faculty of Engineering, Universitas Negeri Yogyakarta;
 *   interests in web development, blockchain and smart contract development;
 *   currently learning React and Next.js. These are stated by the owner, not inferred.
 * - Public GitHub history of github.com/irhamchandra99: commit dates by the owner's
 *   account in each repository (GitHub REST API and full clones). Dates below are
 *   commit ranges, not event or enrolment dates.
 * - Featured project repositories for technologies (manifests and file types the
 *   owner's commits touched). A technology is listed under "used" only with that evidence.
 *
 * Unknown and therefore absent: enrolment year, hackathon results, Bittensor / Base
 * hackathon and PAB INFINITE entries (unconfirmed names and years), personal roles.
 * See docs/CONTENT_INVENTORY.md.
 */

export type JourneyMilestone = {
  /** Short period label. Only from verifiable commit history; omit when unknown. */
  period?: string;
  title: string;
  context: string;
  body: string;
  /** Case study for the milestone, when one exists. */
  project?: { slug: string; label: string };
  /** Plain-language source of the date, shown as small print. */
  evidence?: string;
};

export type StackGroup = {
  label: string;
  items: string[];
  /** Where the evidence for this group comes from. */
  note: string;
};

export const about = {
  statement: ["I learn", "by", "building."],
  lead: "I’m Irham Kadarusman, an Information Technology student at the Faculty of Engineering, Universitas Negeri Yogyakarta. I build web apps and smart contracts, mostly in teams, and use every project to understand one layer deeper.",
  paragraphs: [
    "Software development is the craft I work on every week: React and Next.js on the front, Supabase and Node.js behind it, and TypeScript holding it together.",
    "Web3 is where I explore. Smart contracts interest me because their rules are public and the code has to hold up on its own: escrow that waits for a quality score, stakes that depend on a verdict anyone can check.",
    "The projects above are real repositories with their trade-offs written down. This page is where I document what I build, and what I am learning next.",
  ],
  facts: [
    { label: "Based in", value: "Yogyakarta, Indonesia" },
    { label: "Studying", value: "Information Technology, Universitas Negeri Yogyakarta" },
    { label: "Building", value: "Web apps and smart contracts" },
    { label: "Learning now", value: "React, Next.js, smart contract development" },
  ],
} as const;

export const journey: JourneyMilestone[] = [
  {
    title: "Information Technology at UNY",
    context: "Faculty of Engineering, Universitas Negeri Yogyakarta",
    body: "Where the foundations come from. Course work goes on GitHub as well, starting with Java exercises in the first semester.",
    evidence: "My commits in a coursework repository, Jan–Feb 2026",
  },
  {
    period: "Mar 2026",
    title: "Hackathon build: NeuroCart",
    context: "Chainlink Convergence Hackathon 2026 · team project",
    body: "An escrow marketplace for AI agents: Solidity contracts on a testnet, Chainlink oracles that have Claude score each job, a Next.js frontend and a Python agent SDK.",
    project: { slug: "neurocart", label: "NeuroCart case study" },
    evidence: "My commits on the repository, 1–8 Mar 2026",
  },
  {
    period: "Jul–Aug 2026",
    title: "A full-stack product loop: Ternak Creator",
    context: "Web platform · team project",
    body: "A campaign platform for local businesses and content creators, from claim to verified payout, built on Next.js and Supabase with database rules as the security boundary.",
    project: { slug: "ternak-creator", label: "Ternak Creator case study" },
    evidence: "My commits on the repository, Jul–Aug 2026",
  },
  {
    period: "Aug–Nov 2026",
    title: "Back to fundamentals",
    context: "JavaScript, week by week",
    body: "A structured JavaScript track, one repository per week: first programs, then arrays and logic, then objects.",
    evidence: "My commits in three exercise repositories, Aug–Nov 2026",
  },
  {
    period: "Oct 2026",
    title: "Smart contracts under pressure: Dead-Pool",
    context: "Monad Blitz Jogja · team project",
    body: "A stake pool that bets on hackathon projects staying alive, with an AI judge that reads the commits and a verdict hash stored on-chain.",
    project: { slug: "dead-pool", label: "Dead-Pool case study" },
    evidence: "My commits on the repository, 24 Oct 2026",
  },
  {
    period: "Now",
    title: "Going deeper",
    context: "React, Next.js and smart contract development",
    body: "Learning React and Next.js in depth, and going further into Solidity. This portfolio, built with Next.js, is part of that work.",
  },
];

export const stack: { used: StackGroup[]; learning: string[]; exploring: string[]; coursework: string[] } = {
  used: [
    {
      label: "Frontend",
      items: ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS", "HTML & CSS"],
      note: "NeuroCart, Ternak Creator, Dead-Pool web app, JavaScript exercises",
    },
    {
      label: "Blockchain & Web3",
      items: ["Solidity", "Foundry", "wagmi", "viem", "Chainlink"],
      note: "NeuroCart and Dead-Pool contracts, tests and frontends",
    },
    {
      label: "Backend & data",
      items: ["Node.js", "Supabase", "SQL", "Python"],
      note: "Ternak Creator API and schema, Dead-Pool judge, NeuroCart agent SDK",
    },
    {
      label: "AI & tools",
      items: ["Claude API", "Git", "GitHub", "Vercel"],
      note: "AI scoring in NeuroCart and Dead-Pool; repositories and deployments",
    },
  ],
  learning: ["React", "Next.js", "Smart contract development"],
  exploring: ["AI agents with on-chain payments", "Oracle networks", "Verifiable AI judgments"],
  coursework: ["Java", "Jupyter notebooks"],
};
