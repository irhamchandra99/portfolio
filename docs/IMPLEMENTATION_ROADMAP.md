# Incremental Implementation Roadmap & Prompts

**Rule:** One phase = one focused Claude Code request, review, then next. Never issue 'build everything' on first call. Keep `docs/PROGRESS.md` current. Avoid rereading all docs every prompt; refer to specific sections.

## Phase 0 — Audit & baseline
**Deliverable:** repo audit, missing content/asset checklist, confirmed dependencies, proposed architecture; no major UI implementation.
**Prompt:**
> Read `CLAUDE.md`, `docs/PRD.md` sections 1–6, `docs/DESIGN_CONCEPT.md` sections 1–4, and `docs/PROGRESS.md`. Inspect the repository. Do Phase 0 only: identify existing app setup, dependency gaps, suitable directory structure, content uncertainties, and any conflicts with requirements. Propose concrete next changes without implementing future phases. Update `docs/PROGRESS.md` with audit findings.

## Phase 1 — Design system + shell
**Deliverable:** Next.js structure if needed, tokens, fonts, navbar skeleton, responsive containers, base sections and metadata.
**Prompt:**
> Execute Phase 1 only from `docs/IMPLEMENTATION_ROADMAP.md`. Use `docs/DESIGN_CONCEPT.md` sections 1–4. Implement the foundation, tokens, page skeleton and accessible navbar. Do not create full animations or case studies yet. Run checks and log outcomes in `docs/PROGRESS.md`.

## Phase 2 — Hero & signature motion
**Deliverable:** polished typography-dominant hero, primary/secondary CTA, staged reveal, mobile/reduced-motion behavior.
**Prompt:**
> Execute Phase 2 only. Read the Hero and motion sections of `docs/DESIGN_CONCEPT.md`; implement the Hero and its kinetic typography, matching brand colors and accessibility. No unnecessary dependencies. Verify responsiveness and record checks.

## Phase 3 — Work showcase
**Deliverable:** typed project data, authentic/placeholder media, dark Work region, proposed sticky cards with fallbacks, hover/tap/focus patterns.
**Prompt:**
> Execute Phase 3 only. Review `docs/CONTENT_INVENTORY.md` and verify current repository facts where possible. Build project data and Featured Work with 3 sticky-stack candidates only if stable; place others in a simpler grid. Never invent product screenshots or unverified links. Ensure normal scrolling and reduced-motion support. Run checks and update progress.

## Phase 4 — Project case studies
**Deliverable:** `/projects/[slug]`, template, information hierarchy, verified project descriptions, Next Project navigation, sensible transitions.
**Prompt:**
> Execute Phase 4 only. Build reusable slug-based case study pages driven by verified project data. Include honest contribution/status and hide missing media or links. Implement project-to-detail transition only if robust; prefer a graceful fallback. Check deep links, reloads, metadata, keyboard and mobile.

## Phase 5 — About, Journey, Stack, Contact
**Deliverable:** all remaining sections, verified hackathon labels, social CTAs, consistent section reveal.
**Prompt:**
> Execute Phase 5 only. Read `docs/PRD.md` sections 6–9 and `docs/CONTENT_INVENTORY.md`. Implement authentic About, accurate hackathon Journey, curated Tech Stack and working verified Contact links. Add restrained section motion without impairing reading. Hide missing contact URLs.

## Phase 6 — Motion polish & transitions
**Deliverable:** color choreography, dark/light section shift, interaction refinements and device fallbacks.
**Prompt:**
> Execute Phase 6 only. Audit existing motion for consistency, then implement signature Hero→Work, Work→About and closing transitions from `docs/DESIGN_CONCEPT.md`. Balance high motion with performance. Include reduced-motion and touch fallbacks. Document every new dependency justification.

## Phase 7 — QA & deploy readiness
**Deliverable:** lint/type/build checks, SEO, performance/accessibility audit, broken link review, responsive testing, handoff.
**Prompt:**
> Execute Phase 7 only. Perform actual lint, type-check and production build; review all routes, assets, external link destinations, SEO, responsive layouts, keyboard navigation, reduced motion, contrast and LCP/CLS risks. Fix confirmed issues; record exact commands and results. Do not claim deployment occurred unless it did.

## Review gate after every phase
1. See actual local screenshot/preview, not just a textual success message.
2. Review design and content authenticity; log problems.
3. Run project validation and record results.
4. Save concise decisions/issues in `docs/PROGRESS.md`.
5. Start next phase only after explicit confirmation.

## Token efficiency
Use `CLAUDE.md` for always-on behavior; per-phase prompts should mention only relevant documents/sections. Use the custom `portfolio-design` skill specifically for visual/motion tasks. If context grows large, start new Claude session and ask it to read `docs/PROGRESS.md` + the target phase. Avoid pasting full documents repeatedly. Progress record acts as persistent checkpoint, not unverified project truth.
