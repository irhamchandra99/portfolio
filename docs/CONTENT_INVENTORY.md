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

## Featured projects — verification status (2026-12-14)
Checked against shallow clones of each default branch, the GitHub REST API, the live NeuroCart deployment and the Base Sepolia RPC. Published case study content lives in `src/content/case-studies.ts`; every claim there is backed by a repository file or one of these checks.

| Project | Verified and published | Not verified / not published |
|---|---|---|
| NeuroCart | README: built for Chainlink Convergence Hackathon 2026, CRE & AI track. 4 contracts with bytecode on Base Sepolia at the README addresses (`eth_getCode`, matches `broadcast/`). Threshold 80, 2% fee (`PLATFORM_FEE_PERCENT = 2`), 0.01 ETH minimum stake, refund + slash on fail or oracle error, Automation scans newest 50 / cancels ≤10. 17 Foundry test functions (counted, not run). Live site https://neurocart.vercel.app/ (200); agents page shows sample data in demo mode. Contributors: irhamchandra99 73 commits, yt2025id-lab 13. | Hackathon result. README says 2.5% fee, code says 2% (code used). CRE workflow targets Arbitrum Sepolia; deployment unknown, not presented as running. Functions subscription / upkeep actually firing: not checked. Personal role. |
| Dead-Pool | README: "Built for Monad Blitz Jogja". One contract, 32 Foundry test functions (counted, not run), judge with 4 engines, rule ≥3 meaningful commits on ≥2 days in 90 days, ZOMBIE label, reasonHash of verdict file, one challenge per team, pull treasury, design reasons in `DECISIONS.md`. Docs state: testnet only, not audited. Contributors: irhamchandra99 12, juanbenedicthasiholanh 2, doniharip 1. | Event year and result. Public demo https://deadpoolsubmit.xyz/ offline (DNS failure since at least 2026-12-14). Testnet contract address (git-ignored). Origin of the illustration in the 2026-10-28 screenshot. Personal role. |
| Ternak Creator | Next.js 16 / React 19 / Tailwind v4 / Supabase. Flow profile → campaign → claim → submit → verify/reject → status (API routes + repo `CLAUDE.md`). RLS with no creator UPDATE policy on claims/submissions; admin HMAC cookie, 1-day TTL, 3 fails → 15-min ban; Google sign-in. No test suite. Contributors: Soni515 32, irhamchandra99 21. | Live URL (`ternakcreator.vercel.app` 404; `netlify.toml` exists, no URL). Status. Product screenshots (repo images are mock-ups of unknown license, unused). P2MW link (repo `CLAUDE.md` says "Built for a competition (P2MW)" — unpublished until confirmed). Personal role. |

## Open questions for Irham (Phase 4)
Answers change published claims; nothing below is filled in by guessing.

1. **NeuroCart — your role.** Which parts did you build (contracts, Chainlink Functions script, frontend, Python SDK, CRE workflow, pitch)? What did yt2025id-lab build?
2. **NeuroCart — result.** Any placement or award at Chainlink Convergence 2026, or participant only?
3. **NeuroCart — fee.** Is 2% (contract) or 2.5% (README) the intended platform fee?
4. **NeuroCart — CRE.** Was the CRE workflow deployed or simulated? If deployed, on which network?
5. **Dead-Pool — your role**, and the roles of juanbenedicthasiholanh and doniharip.
6. **Dead-Pool — event year** of Monad Blitz Jogja, and any result.
7. **Dead-Pool — demo.** Will deadpoolsubmit.xyz come back, or is there another demo/video URL? Is the testnet contract address shareable?
8. **Dead-Pool — artwork.** Who made the illustration on the landing page (it appears in our screenshot)?
9. **Ternak Creator — your role**, and Soni515's.
10. **Ternak Creator — P2MW.** Confirm the competition name, year and outcome before it is published.
11. **Ternak Creator — deployment and status.** Is there a live URL (Netlify?) that can be linked? Is it in use, finished or paused?
12. **Ternak Creator — visuals.** Real product screenshots (dashboard, admin panel, landing page) you approve for publication, with any personal data removed.
13. **All three — learnings.** One or two honest learnings per project, in your words, if you want a "What I learned" block.

## Homepage About / Journey / Stack / Contact — sources (Phase 5, 2026-12-14)
Published content lives in `src/content/profile.ts`.

- **Owner brief (Phase 5 prompt):** IT student, Faculty of Engineering, Universitas Negeri Yogyakarta; interests in web development, blockchain, smart contract development; learning React and Next.js; team projects. Used as stated.
- **Journey dates:** only from the owner account's own commits (GitHub API + full clones): coursework repo Jan–Feb 2026; NeuroCart 1–8 Mar 2026; Ternak Creator Jul–Aug 2026 (the repo has other contributors' commits Mar–Sep); three JavaScript exercise repos Aug–Nov 2026; Dead-Pool 24 Oct 2026. Enrolment year: unknown, not shown.
- **Stack "used in projects":** technologies in the manifests of repositories the owner committed to, cross-checked with the file types those commits touched (tsx/ts, sol, py, sql, css). "Learning now" = owner brief. "Exploring" = themes evidenced by NeuroCart and Dead-Pool. "Coursework": Java, Jupyter notebooks (owner's coursework repos).
- **Contact:** GitHub (verified); WhatsApp and Instagram supplied by the owner on 2026-12-24. Email, LinkedIn render automatically from `src/content/site.ts` once supplied.
- **Not used on purpose:** Bittensor TAO Ideathon, Base Hackathon, PAB INFINITE Top 10 / SIUNYA (names and years unconfirmed); repos `tera`, `iraterakaloka`, `omnioracle`, `AI-Agent-Marketplace`, `presentasi-*`, `Videography-Portofolio` (no owner decision).

## Open questions for Irham (Phase 5)
1. **Email:** which address may be public on the site, if any?
2. **LinkedIn:** profile URL, if you want it shown.
3. **Other links:** X/Twitter, Instagram, CV/resume PDF — only if you want them public.
4. **Photo:** a real portrait for About, or keep it typographic?
5. **Enrolment year** at UNY (or the cohort), if you want it in Journey.
6. **Other hackathons:** exact names, years and results for Bittensor TAO Ideathon, Base Hackathon and PAB INFINITE (Top 10 with SIUNYA). Should they join the Journey?
7. **Technologies to confirm:** VS Code, MySQL (no evidence in public repos), and whether you deployed the Vercel projects yourself. Anything you use that is not in the list?
8. **Other repositories:** `tera` (Solidity, Dec 2026), `iraterakaloka`, `AI-Agent-Marketplace` — include anywhere, or keep off the portfolio?
9. **Contact copy:** "open an issue on any project to start a conversation" — fine with that, or prefer a different first-contact route?

## Phase 7 re-check (2026-12-14)
- The three project repositories were fetched again: `NeuroCart` 66c75b9, `Dead-Pool` 99518c0 and `ternakcreator` 1ad1268 are still the commits verified in Phase 4, so the case-study claims stand. Spot-checked again in code: `PLATFORM_FEE_PERCENT = 2`, `QUALITY_THRESHOLD = 80` (NeuroCart), row level security enabled in `supabase/schema.sql` (Ternak Creator).
- Live URLs re-checked: https://neurocart.vercel.app/ 200 (shown as the live demo); https://deadpoolsubmit.xyz/ still does not resolve (no live link shown); https://ternakcreator.vercel.app/ 404 (no live link shown). All 38 external links on the site returned 200.
- Hero line "Software Engineering Enthusiast & Aspiring Web3 Developer." dates from Phase 2. It is self-description, not a credential, but it is not recorded as owner-approved anywhere in these docs.
- Structured data (homepage JSON-LD) states only: name, site URL, the site description, "Yogyakarta, Indonesia", Universitas Negeri Yogyakarta as affiliation, and the GitHub profile. No job title, awards or employer.
- Every open question from Phase 4 and Phase 5 above is still open. Nothing was filled in by assumption.

## Open questions for Irham (Phase 7)
1. **Production domain.** Answered 2026-12-24: `https://portofolio.irhamchandra99.workers.dev`, set as `SITE_URL` in `.env.production`; see `docs/DEPLOYMENT_CHECKLIST.md`.
2. **Hero line.** Keep "Software Engineering Enthusiast & Aspiring Web3 Developer.", or reword?
3. **Public contact.** Still only GitHub (Phase 5 questions 1–2). A recruiter-facing portfolio usually needs at least one direct channel.

## Tera — project 04 (added 2026-12-14)
| Item | Value | Source |
|---|---|---|
| Description | Bookkeeping web app for small businesses (UMKM). Owners record income, expenses (with a cost category) and owner withdrawals (prive); a month becomes a PDF report; the report's `dataHash` (SHA-256 of canonical data, daily hash chain) and `fileHash` (SHA-256 of the stored PDF) are sealed on Sepolia; recipients verify on a public page and by uploading the PDF (hashed in the browser). Proves integrity after sealing, not truth of the original data. | Repo `CLAUDE.md`, `docs/SPEC.md`, source |
| Repository | https://github.com/irhamchandra99/tera (public, no licence file). Checked at commit `0f97b9f` (2026-12-13). | GitHub API |
| Live demo | https://tera-lilac.vercel.app/ — 200. Landing, login and `/v/[docId]` public; the app needs an account (email confirmation on). Landing figures are labelled "data contoh". No public demo login. | HTTP check, live site 2026-12-14 |
| Contract | `TeraRegistry` at `0xc29B65A9d5a1a75b5Fe8bB01e23Eb85242b2B92C`, Sepolia; bytecode present (`eth_getCode`), source verified (Blockscout), 5 `seal` transactions 2026-12-06 to 2026-12-12 (one is the smoke test `TERA-SMOKE001`). | RPC, Blockscout API |
| Personal role | **Backend Developer; contributed to defining the project concept.** Stated by Irham on 2026-12-14. | Owner |
| Commit history | 32 commits. GitHub API: irhamchandra99 19, Chr0lll0 13. Irham's commits (three author names, all mapped to the irhamchandra99 account by the API): contract and tests, Sepolia deploy scripts, hash module, Supabase schema/RLS/triggers/migrations, seal backend, verification page, PDF, dashboard logic, business profile. Chr0lll0: interface redesign (tokens, layouts, landing page, accessibility pass). | `git log`, GitHub API |
| Verified features | Hash module with frozen vectors and an independent Python recomputation; seal route (lock → pending → hash → PDF → storage → send, reconciliation); TeraRegistry (owner-only, no overwrite, Ownable2Step, renounce disabled); public verification with per-IP rate limit (30/min, in memory) and 60 s chain cache; in-browser PDF check; RLS and lock/audit triggers; dashboard metrics and SVG charts; monthly PDF with QR; business profile with Leaflet map. | Source paths cited in the case study |
| Tests | Foundry: 26 tests, **run locally 2026-12-14, all passed**. Vitest: 53 test files exist, **not run** here (need env and database). | `forge test` |
| Stack | Next.js 16.5, React 19.3, TypeScript, plain CSS (no Tailwind despite the repo's CLAUDE.md), Supabase (Postgres, Auth, Storage, RLS), zod, viem, Solidity 0.8.24, Foundry, OpenZeppelin Ownable2Step, pdf-lib, qrcode, Leaflet/OSM, Vitest, Vercel. Recharts (named in CLAUDE.md) is not installed; charts are hand-written SVG. | `package.json`, source |
| Not built (in spec only) | Voice/LLM input, access tokens for transaction details, capital-readiness score, full annual PDF and annual verification, REST `/api/transactions`. Not presented as features. | `docs/TASKS.md`, `lib/` contents |
| Audit status | No professional audit. `contracts/audit/pashov-report.md` is an automated AI scan (0 findings, 3 leads, assessed in the report). Presented as such. | Repo |
| Event | Techcomfest 2027, Web Application category (sub-theme UMKM), per repo `CLAUDE.md` and the live login page. Submission deadline 2026-12-18; no result. | Repo, live site |
| Assets | `public/projects/tera/cover.webp` — landing page of the live site, captured 2026-12-14 (labelled sample data). `public/projects/tera/verify.webp` — top of `/v/TERA-YXLF9BWR` (hashes, transaction, contract only), captured 2026-12-14. The lower part of that page shows the demo business profile with a phone number and an email address; it was deliberately **not** captured. Repo logo `public/tera-logo.png` not used. | Headless Chrome capture |

## Open questions for Irham (Tera)
1. **Team size and names.** GitHub shows two contributors; the live site says "Tim UNY". Should other team members be credited, and how?
2. **Concept contribution.** Any detail you want stated beyond "contributed to defining the project concept"?
3. **Commit history wording.** The case study says your commits cover the contract, hashing, database, seal backend and verification flow, and that the redesign and landing page are the other contributor's. Confirm this is a fair description (some commits may have been paired or AI-assisted).
4. **Demo data on the verification page.** The demo business profile on `/v/TERA-YXLF9BWR` publicly shows a phone number and an email address. If that should not be public, turn off `public_profile` for the demo business in Tera.
5. **Result.** Update after Techcomfest 2027 judging; nothing is shown until then.
6. **Journey and Stack sections** do not mention Tera yet (out of this task's scope). Add a Journey milestone (Dec 2026) and Supabase/viem/pdf-lib evidence?

## Publication rules
- **Participant** is never described as winner/finalist.
- Label planned architecture as **planned**, prototypes as **prototype**, and incomplete projects as **in progress**.
- Metrics (users, traffic, TVL, judges' scores, revenue) only if independently verified.
- Show evidence: GitHub links, screen captures, deployed demos, technical architecture and honest learnings.
- Missing inputs: hide fields/CTAs in production rather than publishing '#' fake links.

## Content authoring shape (recommendation)
Centralize in `src/data/projects.ts` with type-checked project record: slug, title, summary, category, status, role, year (optional), stack, heroMedia, screenshots, problem, approach, solution, contribution, outcomes, learnings, verifiedLinks, featuredRank, optional recognition. Values come from actual evidence.
