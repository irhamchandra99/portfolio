# Content Inventory — Truthfulness Registry

Do not turn provisional ideas or unverified self-descriptions into factual resume claims. Inspect repositories and ask owner only for data that materially changes published claims.

| Item | Known details | Requires verification / supply |
|---|---|---|
| Owner | Irham Kadarusman; UNY Information Technology student; Yogyakarta | preferred public biography and portrait |
| GitHub | https://github.com/irhamchandra99 | active repositories and pinned projects |
| SIUNYA | UNY services platform; Top 10 PAB INFINITE UNY; Next.js/Tailwind/Supabase/PostgreSQL planned | real implementation status, screenshot, exact contribution, source/demo URL |
| NeuroCart | Chainlink Hackathon participant; https://github.com/irhamchandra99/NeuroCart | inspect code for accurate features, stack, demo, personal contribution |
| Dead-Pool | Monad Blitz Jogja participant; https://github.com/irhamchandra99/Dead-Pool | inspect contract, real DeFi behavior, onchain status, visual evidence |
| Ternak Creator | UMKM × creator platform; Next.js, TypeScript, Supabase | current features, deployment, source ownership, screenshots |
| Iratera Kaloka | community website; Next.js/Tailwind/Supabase | current deployment, features completed, source, approved visuals |
| Bittensor TAO Ideathon | participant | year, details if shown |
| Base Hackathon | participant | event exact name/year |
| PAB INFINITE | Top 10 with SIUNYA | full event naming and proof if available |
| Contact | GitHub known | public email, LinkedIn, CV link |

## Publication rules
- **Participant** is never described as winner/finalist.
- Label planned architecture as **planned**, prototypes as **prototype**, and incomplete projects as **in progress**.
- Metrics (users, traffic, TVL, judges' scores, revenue) only if independently verified.
- Show evidence: GitHub links, screen captures, deployed demos, technical architecture and honest learnings.
- Missing inputs: hide fields/CTAs in production rather than publishing '#' fake links.

## Content authoring shape (recommendation)
Centralize in `src/data/projects.ts` with type-checked project record: slug, title, summary, category, status, role, year (optional), stack, heroMedia, screenshots, problem, approach, solution, contribution, outcomes, learnings, verifiedLinks, featuredRank, optional recognition. Values come from actual evidence.
