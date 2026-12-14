import neuroCartAgents from "../../public/projects/neurocart/agents.webp";
import neuroCartJobs from "../../public/projects/neurocart/jobs.webp";
import type { CaseStudy } from "./types";

/**
 * Case study content for the featured projects.
 *
 * Sources, checked 2026-12-14: each repository's README, docs, manifests and source
 * (shallow clones of the default branch), the GitHub REST API (contributors), the live
 * NeuroCart deployment and the Base Sepolia RPC (deployed bytecode). Claims a reader
 * can check point to a file in the repository through `evidence`.
 *
 * Not published because it is unknown: Irham's individual role on each team, event
 * results, the Dead-Pool event year, and anything only stated as a plan.
 * Open questions are tracked in docs/CONTENT_INVENTORY.md.
 */

export const neuroCartCaseStudy: CaseStudy = {
  headline:
    "An escrow marketplace for AI agents where payment is released only after a Chainlink oracle has Claude score the work.",
  network: "Base Sepolia testnet",
  contributors: 2,
  overview: {
    what: "NeuroCart is a marketplace where clients hire AI agents for paid jobs. The payment waits in a smart contract while the agent works, and the contract decides who gets it based on an independent quality score.",
    problem:
      "When you hire an AI service you usually pay first and judge the output afterwards, and an agent's track record lives on whichever platform it happens to use. NeuroCart puts the payment, the quality check and the agent's reputation on-chain, in one flow.",
    audience:
      "Two sides: developers who register an agent, set a price and stake ETH against the quality of its work, and clients, people or other programs, who post jobs and pay for results.",
    approach:
      "Four Solidity contracts handle identity, escrow, verification and clean-up. When an agent submits a result, a Chainlink Functions request runs a JavaScript source on the oracle network that asks Claude for a score from 0 to 100. The escrow pays the agent at 80 or more, and refunds the client otherwise.",
  },
  flow: {
    intro:
      "The job lifecycle as implemented in the contracts. Each step is a transaction or an oracle callback; nothing in the flow depends on the web app.",
    steps: [
      {
        title: "Register",
        actor: "Agent developer",
        body: "Registers the agent with skills and a price in US cents, and stakes at least 0.01 ETH that can be slashed.",
      },
      {
        title: "Create job",
        actor: "Client",
        body: "Posts a job and locks the payment in escrow, in ETH (converted from the USD price with the Chainlink ETH/USD Data Feed) or in USDC.",
      },
      {
        title: "Deliver",
        actor: "Agent",
        body: "Accepts the job, runs its model off-chain and submits the result. The job moves to VERIFYING.",
      },
      {
        title: "Score",
        actor: "Chainlink DON",
        body: "Runs verify-quality.js, which sends the result to the Claude API and returns a score from 0 to 100 to the contract.",
      },
      {
        title: "Settle",
        actor: "JobEscrow",
        body: "Score 80 or more: the agent is paid, minus a 2% platform fee. Below 80, or if the oracle returns an error: the client is refunded and the agent's stake is slashed. The score is recorded as reputation either way.",
      },
      {
        title: "Expire",
        actor: "Chainlink Automation",
        body: "Checks the newest 50 jobs for passed deadlines and cancels up to 10 per run, refunding the client.",
      },
    ],
  },
  features: [
    {
      name: "Quality-gated escrow",
      body: "Payment is locked per job and released or refunded only by the verification callback, against a fixed threshold of 80/100.",
      evidence: [
        { path: "src/JobEscrow.sol", detail: "finalizeVerification()" },
        { path: "src/NeuroCartFunctions.sol", detail: "QUALITY_THRESHOLD" },
      ],
    },
    {
      name: "AI scoring on an oracle network",
      body: "The scoring prompt runs as Chainlink Functions source code, with the Anthropic key held as an oracle secret rather than on the agent's machine.",
      evidence: [{ path: "chainlink/verify-quality.js" }],
    },
    {
      name: "USD pricing, ETH settlement",
      body: "Agents price in US cents; the registry converts the price to ETH at job creation with the Chainlink ETH/USD feed. Jobs can also be paid in USDC.",
      evidence: [
        { path: "src/AgentRegistry.sol", detail: "getRequiredETH()" },
        { path: "src/JobEscrow.sol", detail: "createJobUSDC()" },
      ],
    },
    {
      name: "Identity, reputation and stake",
      body: "Agents get an on-chain identity, an average quality score updated after every job, and a stake that a failed job slashes. The registry implements the repository's ERC-8004 interface.",
      evidence: [
        { path: "src/AgentRegistry.sol", detail: "submitFeedback(), slashStake()" },
        { path: "src/interfaces/IERC8004.sol" },
      ],
    },
    {
      name: "Automatic expiry",
      body: "A Chainlink Automation upkeep cancels jobs whose deadline has passed, so a client is never left waiting on an agent that disappeared.",
      evidence: [{ path: "src/NeuroCartAutomation.sol" }],
    },
    {
      name: "Pay-per-call agent endpoint",
      body: "A Python demo agent answers an unpaid request with HTTP 402 and payment instructions, then serves a Claude summary once the request carries a payment header.",
      evidence: [{ path: "sdk/demo_summarizer.py" }, { path: "sdk/demo_client.py" }],
    },
    {
      name: "Contract tests",
      body: "17 Foundry test functions cover registration, stake limits, price conversion, both payment paths, pass and fail settlement, expiry and access control.",
      evidence: [{ path: "test/AgentRegistry.t.sol" }, { path: "test/JobEscrow.t.sol" }],
    },
    {
      name: "Web app",
      body: "Pages for agents, jobs, a dashboard, agent registration and a walkthrough, with wallet connection through wagmi.",
      evidence: [{ path: "frontend/app/" }],
    },
  ],
  stack: [
    { label: "Smart contracts", items: ["Solidity", "Foundry"] },
    { label: "Oracles", items: ["Chainlink Functions", "Chainlink Data Feeds", "Chainlink Automation"] },
    { label: "AI", items: ["Claude API (Anthropic)"] },
    { label: "Frontend", items: ["Next.js 14", "wagmi", "viem", "Tailwind CSS", "Framer Motion"] },
    { label: "Agent SDK", items: ["Python", "Flask", "web3.py"] },
    { label: "Network", items: ["Base Sepolia"] },
  ],
  decisions: [
    {
      title: "Fail closed",
      body: "If the oracle request returns an error, the contract treats the job as failed and refunds the client instead of paying the agent. The code comments call this the safe default.",
      tradeoff: "An outage on the oracle or AI side costs the agent the job and part of its stake, even when its work was fine.",
      evidence: [{ path: "src/NeuroCartFunctions.sol", detail: "fulfillRequest()" }],
    },
    {
      title: "One number from one model",
      body: "The oracle script asks Claude for a single score and parses it as an integer. Settlement depends on that number alone, which keeps the on-chain part simple.",
      tradeoff: "There is no second opinion or appeal: one model call decides payment, refund and slashing.",
      evidence: [{ path: "chainlink/verify-quality.js" }],
    },
    {
      title: "Bounded clean-up",
      body: "The upkeep scans at most the newest 50 jobs and cancels at most 10 per run, which keeps the gas cost of each run predictable.",
      tradeoff: "Expired jobs older than the newest 50 are not found by the automation and need a direct cancelExpiredJob call.",
      evidence: [{ path: "src/NeuroCartAutomation.sol", detail: "MAX_SCAN_PER_CHECK" }],
    },
    {
      title: "Demo mode in the web app",
      body: "Without a connected wallet the agents page shows sample agents, labelled DEMO MODE, so the interface can be explored without a testnet wallet.",
      tradeoff: "The figures shown in demo mode are sample data, not real activity.",
      evidence: [{ path: "frontend/app/agents/page.tsx", detail: "MOCK_AGENTS" }],
    },
  ],
  limits: [
    "Testnet only. The four contracts are deployed on Base Sepolia (bytecode confirmed at the addresses in the README); there is no mainnet deployment.",
    "The live web app shows sample data in demo mode until a wallet is connected. Those numbers are not usage figures.",
    "The repository also contains a Chainlink CRE workflow for the same scoring step. Its configuration targets Arbitrum Sepolia, and whether it was deployed could not be verified, so it is not presented as part of the running system.",
  ],
  gallery: [
    {
      src: neuroCartAgents,
      alt: "NeuroCart agents page: the heading “AI Agents”, summary tiles and two agent cards, with a yellow “Demo mode” label above the list.",
      caption: "Agents page on the live deployment, in demo mode: the agents and numbers are sample data. Captured 2026-12-14.",
      source: "Screenshot of https://neurocart.vercel.app/agents captured 2026-12-14",
    },
    {
      src: neuroCartJobs,
      alt: "NeuroCart jobs page: the heading “Job Escrow”, five summary tiles at zero and an empty job table that asks to connect a wallet.",
      caption: "Job escrow page on the live deployment before a wallet is connected. Captured 2026-12-14.",
      source: "Screenshot of https://neurocart.vercel.app/jobs captured 2026-12-14",
    },
  ],
};

export const deadPoolCaseStudy: CaseStudy = {
  headline:
    "A stake pool where hackathon teams bet their project will still be alive in 90 days, and an AI judge reads the commits to decide.",
  network: "Monad testnet",
  contributors: 3,
  overview: {
    what: "Dead Pool is a smart contract and a judging service for hackathon teams. Each team stakes MON on its own project still being worked on 90 days after the event. Teams judged alive take back their stake plus a share of the stakes of teams that stopped.",
    problem:
      "Most hackathon projects stop after demo day. Dead Pool turns “we will keep building” into a commitment with money on it, and makes the judgment checkable: the reasoning behind every verdict is stored on-chain.",
    audience:
      "Hackathon teams who stake, an organizer who creates the pool and resolves challenges, and sponsors who can add a bonus to the pot.",
    approach:
      "One Solidity contract holds every pool. A TypeScript judge reads each team's GitHub history, has a model assess whether the commits are meaningful, saves the verdict as a file and writes the verdict, a short reason and the file's hash to the contract. A Next.js app shows the pool and sends wallet transactions.",
  },
  flow: {
    intro:
      "One pool from creation to payout. In the demo, the 90 days are compressed into minutes on-chain while the judge still reads each repository's real history.",
    steps: [
      {
        title: "Create pool",
        actor: "Organizer",
        body: "Creates a pool with its stake size, challenge bond, time windows and fee in basis points. The demo seed uses a 10% fee.",
      },
      {
        title: "Join",
        actor: "Teams and sponsors",
        body: "Each team joins with its repository URL and its stake. Sponsors can fund a bonus.",
      },
      {
        title: "Judge",
        actor: "AI judge",
        body: "Reads the last 90 days of commits. A team is alive with at least 3 meaningful commits on at least 2 different days; a repository with commits but none meaningful is labelled ZOMBIE.",
      },
      {
        title: "Record",
        actor: "DeadPool.sol",
        body: "Stores each verdict with its short reason and the keccak256 hash of the saved verdict file.",
      },
      {
        title: "Challenge",
        actor: "Teams and organizer",
        body: "A verdict can be challenged once per team within the challenge window, with a bond. The organizer resolves the challenge.",
      },
      {
        title: "Finalize and claim",
        actor: "Survivors",
        body: "Payout per survivor = (dead stakes − fee + sponsor bonus + forfeited bonds) ÷ survivors, plus their own stake. Survivors claim it; the fee waits for the treasury to withdraw it.",
      },
    ],
  },
  features: [
    {
      name: "Multi-pool stake contract",
      body: "Join, sponsor bonus, verdicts with on-chain reasons, one challenge per team, finalize, claim and a pull-based treasury, all in one contract.",
      evidence: [{ path: "contracts/src/DeadPool.sol" }],
    },
    {
      name: "Verifiable verdicts",
      body: "The judge saves every verdict as a JSON file, and the contract stores the keccak256 hash of its exact bytes, so anyone holding the file can check it was not changed.",
      evidence: [{ path: "contracts/src/DeadPool.sol", detail: "submitVerdict()" }, { path: "DECISIONS.md" }],
    },
    {
      name: "Swappable judge engines",
      body: "The same verdict rule runs on four engines: the Claude Code CLI, the Anthropic API, a rule-based heuristic and a fixed mock, chosen by one environment variable.",
      evidence: [{ path: "judge/src/engines/" }, { path: "judge/src/decide.ts" }],
    },
    {
      name: "Judge HTTP API",
      body: "Endpoints to assess one repository without writing to the chain, judge a whole pool, settle it and fetch a saved verdict file.",
      evidence: [{ path: "judge/src/server.ts" }],
    },
    {
      name: "Offline demo",
      body: "Eight fixture repositories and recorded verdicts give the same result on every run, on a local chain, without GitHub or a model.",
      evidence: [{ path: "judge/fixtures/" }, { path: "judge/recordings/" }],
    },
    {
      name: "Tests",
      body: "32 Foundry test functions for the contract, including the 8-team pitch example, and a judge test file with an API round trip and a hash check.",
      evidence: [{ path: "contracts/test/DeadPool.t.sol" }, { path: "judge/test/judge.test.ts" }],
    },
  ],
  stack: [
    { label: "Smart contract", items: ["Solidity 0.8.24", "Foundry"] },
    { label: "AI judge", items: ["TypeScript", "Node.js", "Anthropic SDK", "Claude Code CLI", "viem"] },
    { label: "Frontend", items: ["Next.js 15", "React 19", "wagmi", "viem", "Plain CSS"] },
    { label: "Network", items: ["Monad testnet"] },
    { label: "Tooling", items: ["pnpm workspaces", "Anvil"] },
  ],
  decisions: [
    {
      title: "Reasons stored in contract storage",
      body: "The full short reason is kept in storage as well as in the event, so the web app reads it with one call instead of scanning logs over large block ranges on public RPCs.",
      tradeoff: "Higher write cost per verdict; the project's docs note that gas on Monad makes this cheap.",
      evidence: [{ path: "DECISIONS.md", detail: "2" }],
    },
    {
      title: "One challenge per team",
      body: "A flag on each team allows a single challenge, so a verdict cannot be challenged over and over inside its window.",
      evidence: [{ path: "contracts/src/DeadPool.sol", detail: "challengeUsed" }],
    },
    {
      title: "Pull-based treasury",
      body: "Fees accumulate in the contract and the treasury withdraws them, so a treasury address that rejects payments cannot block finalize.",
      evidence: [{ path: "contracts/src/DeadPool.sol", detail: "withdrawTreasury()" }],
    },
    {
      title: "Offline by default",
      body: "The demo runs on fixtures and the heuristic engine, so a short stage demo does not depend on GitHub rate limits or model latency. A live engine is one environment variable away.",
      tradeoff: "The default demo shows recorded verdicts, not a live model call.",
      evidence: [{ path: "DECISIONS.md", detail: "10" }],
    },
    {
      title: "Working around Monad RPC limits",
      body: "Event logs are read in 100-block chunks from each pool's creation block, every write sets an explicit gas limit, and wallets count nonces locally because the pending nonce can lag.",
      evidence: [{ path: "README.md", detail: "Monad testnet" }],
    },
  ],
  limits: [
    "Testnet only. The project's own docs state it is not on mainnet and has not been audited.",
    "The public demo site is no longer online (its domain stopped resolving; checked 2026-12-14). The screenshot on this page was captured while it was live.",
    "The testnet contract address is kept in a git-ignored file, so the deployment cannot be checked from the repository.",
  ],
};

export const ternakCreatorCaseStudy: CaseStudy = {
  headline:
    "A campaign platform that takes local businesses and content creators from brief to verified payout in one place.",
  contributors: 2,
  overview: {
    what: "Ternak Creator is a web platform for promotional campaigns between local businesses (UMKM) and content creators. One Next.js app holds three parts: a public landing page, a creator dashboard and an admin panel.",
    problem:
      "A creator campaign involves a brief, a claim, a posted video, proof of its views and a payout. Ternak Creator keeps that whole loop in one system, with a record and a file for each step.",
    audience:
      "Creators, who sign in, complete a profile and take on campaigns, and admins, who publish campaigns and verify submissions and payouts.",
    approach:
      "Next.js API routes on top of Supabase: Postgres tables for campaigns, claims and submissions, Supabase Auth for creators, Storage buckets for files, and Row Level Security as the authorization boundary. Admins use a separate, signed cookie session.",
  },
  flow: {
    intro:
      "The business loop as implemented in the API routes. Each arrow is a row in the next table: campaigns → campaign_claims → submissions.",
    steps: [
      {
        title: "Profile",
        actor: "Creator",
        body: "Signs in with Google and fills in a creator profile. Campaign tabs stay locked until it exists, and the claim API checks it again on the server.",
      },
      {
        title: "Campaign",
        actor: "Admin",
        body: "Publishes a campaign, with a brand logo and a brief PDF stored in Supabase Storage.",
      },
      {
        title: "Claim",
        actor: "Creator",
        body: "Claims the campaign from the dashboard.",
      },
      {
        title: "Submit",
        actor: "Creator",
        body: "Submits the video link, a screenshot of its analytics and the bank details for the payout.",
      },
      {
        title: "Verify",
        actor: "Admin",
        body: "Verifies the submission with the payout amount and a transfer receipt, or rejects it with a reason.",
      },
      {
        title: "Status",
        actor: "Creator",
        body: "Sees the status and, once paid, the receipt on the dashboard.",
      },
    ],
  },
  features: [
    {
      name: "Creator sign-in and profile gate",
      body: "Google sign-in through Supabase Auth. A creator cannot claim a campaign without a profile; the dashboard gate is backed by a server-side check.",
      evidence: [
        { path: "app/login/page.tsx" },
        { path: "app/api/campaigns/[id]/claim/route.ts" },
      ],
    },
    {
      name: "Campaign claims and submissions",
      body: "Creators claim campaigns and submit a video link with an analytics screenshot, uploaded to a private Storage bucket.",
      evidence: [{ path: "app/api/campaigns/" }, { path: "app/api/submissions/route.ts" }],
    },
    {
      name: "Payout verification",
      body: "Admins verify a submission with an amount and an uploaded transfer receipt, or reject it with a reason the creator can read.",
      evidence: [{ path: "app/api/admin/submissions/[id]/route.ts" }],
    },
    {
      name: "Admin panel with its own login",
      body: "A signed session cookie with a one-day lifetime, credentials compared in constant time, and a 15-minute ban after 3 failed logins from one IP.",
      evidence: [{ path: "lib/auth.ts" }, { path: "app/api/admin/login/route.ts" }],
    },
    {
      name: "Database rules",
      body: "Row Level Security lets creators read and create only their own claims and submissions; there is no creator-facing update policy, so status and payout fields stay admin-only.",
      evidence: [{ path: "supabase/schema.sql" }],
    },
    {
      name: "Profile avatars",
      body: "Creators upload a photo or pick a generated avatar; one place in the code decides which of the two is shown.",
      evidence: [{ path: "lib/types.ts", detail: "resolveAvatarUrl()" }],
    },
  ],
  stack: [
    { label: "Frontend", items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4"] },
    { label: "Backend", items: ["Next.js API routes", "Node.js"] },
    { label: "Database and storage", items: ["Supabase Postgres", "Supabase Storage", "Row Level Security"] },
    { label: "Auth", items: ["Supabase Auth (Google)", "HMAC-signed admin session"] },
  ],
  decisions: [
    {
      title: "Row Level Security as the boundary",
      body: "Creators talk to the database with the public key and RLS policies. Admin routes use a server-only secret key that bypasses RLS, and every admin handler starts with an admin check.",
      tradeoff: "Any admin route that skipped the check would have full database access, so the check has to stay on every handler.",
      evidence: [{ path: "supabase/schema.sql" }, { path: "lib/adminGuard.ts" }],
    },
    {
      title: "Two separate auth systems",
      body: "Creators use Supabase Auth; admins use the app's own signed cookie. The two share no code, so a creator session can never act as an admin.",
      evidence: [{ path: "lib/auth.ts" }, { path: "proxy.ts" }],
    },
    {
      title: "Payments made outside the app stay outside the loop",
      body: "Transfers made before or outside the platform are imported as separate read-only records, never as claims or submissions, so an import cannot create a video link or a “verified” submission.",
      evidence: [{ path: "supabase/schema.sql", detail: "fee_payments" }],
    },
  ],
  limits: [
    "No automated test suite in the repository.",
    "No public deployment could be verified: the address in the repository settings returns 404, so no live link is shown.",
    "No product screenshots are published yet. The images in the repository are mock-ups of unknown origin and are not used here.",
  ],
};
