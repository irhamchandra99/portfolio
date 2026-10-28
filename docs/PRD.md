# Product Requirements Document (PRD)
**Product:** Irham Kadarusman — Developer Portfolio  
**Version:** 1.0 | **Date:** 2026-10-28 | **Status:** Approved direction; detailed choices pending

## 1. Product goal
Build a premium personal portfolio that helps recruiters, potential collaborators, hackathon peers and Web2/Web3 teams quickly understand **who Irham is, what he built, his actual contributions, and how to contact him**. The site should show engineering credibility before decorative spectacle.

## 2. Core positioning
- Identity: Information Technology undergraduate at Universitas Negeri Yogyakarta, exploring full-stack development and Web3/smart contracts.
- Headline direction: **“Building for the Web. Exploring Web3.”** (editable copy, no unsupported seniority claims).
- Primary language: English; clear, natural, recruiter-friendly.
- Success signals: visitors can reach a case study in one or two interactions; GitHub and contact links are easy to find; projects are truthful and demonstrable.

## 3. Users and jobs-to-be-done
| Persona | Task | Design response |
|---|---|---|
| Recruiter | assess tech ability in 60 seconds | proof-first project section, clear role + results |
| Engineer | evaluate implementation | case-study technical detail, credible repository links |
| Hackathon organizer/collaborator | understand breadth | accurate timeline and projects |
| Mobile visitor | skim and contact | responsive presentation, stable touch navigation |

## 4. Confirmed decisions
- **Hybrid portfolio**: homepage + dedicated project detail pages.
- **Light minimalist professional**, typography dominant hero, **high motion**.
- Kinetic typography, magnetic interactions, scroll storytelling, page transitions.
- **Mixed contrast**: white-dominant experience with intentional dark sections.
- Palette: lime #8CFF00, blue #0051FF, black and white.
- Claude Code can research external icons/SVG/assets/libraries subject to license and quality review.

## 5. Proposed IA and routes
- `/`: hero → selected work → about → experience/journey → stack → contact.
- `/projects/[slug]`: case study; initially SIUNYA, NeuroCart, Dead-Pool, Ternak Creator, Iratera Kaloka.
- Optional not-found handling and OG artwork.
- No blog, CMS, login, dashboard or backend in MVP.

## 6. MVP functional requirements
**FR-01 Navigation:** readable fixed/floating navbar; anchor links; responsive menu; visible focus; active section if reliable.  
**FR-02 Hero:** typography-led first fold; identity and positioning; Explore Work + GitHub CTAs; kinetic entrance; no autoplay heavy background video.  
**FR-03 Work:** visually differentiated featured cards; visible project status/stack; functioning detail links; keyboard and tap equivalents.  
**FR-04 Case studies:** slug route driven by typed project data. Structured summary, problem, solution, approach, stack, actual contribution, evidence, outcome/learning, verified links, next project. Suppress empty or unverified sections.  
**FR-05 About:** short authentic background; optional portrait when genuine asset provided.  
**FR-06 Journey:** accurate hackathon entries, differentiating Top 10 from participant.  
**FR-07 Stack:** technologies actually used or being learned; never fake skill percentages.  
**FR-08 Contact:** GitHub and verified email/LinkedIn only; placeholders in dev but never pretend links work.  
**FR-09 Motion:** scroll reveals, targeted magnetic interactions, project transitions where compatible; clear reduced-motion fallback.  
**FR-10 SEO:** title, description, metadata, OG, sitemap and robots appropriate for public portfolio.

## 7. Content and project selection
Potential project pool:
1. **SIUNYA** — university-level student information/services product; PAB INFINITE **Top 10**; distinguish prototype/plan from actual code.
2. **NeuroCart** — Chainlink Hackathon participant project; GitHub repo known.
3. **Dead-Pool** — Monad Blitz Jogja participant project; GitHub repo known; DeFi concept, inspect actual code before specific protocol claims.
4. **Ternak Creator** — UMKM × nano/micro creator campaign platform; features/status need verification.
5. **Iratera Kaloka** — community website, Next.js; project contributions/status need verification.

**Featured order is not finalized.** Prefer 3 primary featured projects chosen on evidence (actual implementation, screenshots, contribution, demo) rather than only aesthetics. Remaining projects may be smaller cards. Do not claim unpublished project links exist.

## 8. Design and motion requirements
Refer to `DESIGN_CONCEPT.md` for art direction. Animation should support comprehension, not delay content. Text legibility and performance win over visual novelty. Project cards must not trap users in scroll experiences.

## 9. Non-functional requirements
- Semantic landmarks/headings; keyboard access; visible focus; skip-to-content.
- Color contrast checked; no lime text on white for small body copy.
- `prefers-reduced-motion` fallback and coarse-pointer adaptation.
- Avoid unnecessary blocking JS; lazy load noncritical effects/media.
- Responsive from narrow mobile to large desktop; no horizontal overflow.
- Image optimization and image aspect-ratio stability; no layout jumps.
- Target strong Core Web Vitals; assess real Lighthouse and device testing rather than asserting a score.
- Centralized editable content and typed interfaces; no secrets or API keys in client.

## 10. Acceptance criteria
- All public routes render and build cleanly.
- Every button/link behaves meaningfully or is hidden if unconfigured.
- Featured project and case study content can be edited without layout code edits.
- Exact palette used consistently as tokens.
- Dynamic effects work via keyboard/touch fallback; reduced-motion mode is usable.
- Text and backgrounds are readable in each light/dark section.
- Verified contact/repo URLs work; no invented metrics/awards.
- `lint`, `tsc`, production build pass when executed; report any failures.
- Mobile and desktop visual QA completed, including navigation and long-page scrolling.

## 11. Out of scope (MVP)
Admin dashboard, CMS, analytics tracking without consent review, 3D engine, background video, synthetic testimonials, fabricated traffic metrics, gimmicky loading screens, and AI chatbots.

## 12. Open decisions
- Exact contact section treatment: black, blue, or white (black proposed).
- Sticky stacking: 3 main projects + other grid (proposed; not approved).
- Font family/pairing and exact display typography.
- Actual photo, email, LinkedIn, resume URL, true repo/live links for all projects.
- Case study depth and definitive technical contributions.
