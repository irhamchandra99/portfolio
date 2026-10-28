# Project operating rules — Irham portfolio

This is Irham Kadarusman's personal developer portfolio. Read the relevant documents **only when needed**:
- Feature and route requirements: `docs/PRD.md`
- Colors/layout/motion: `docs/DESIGN_CONCEPT.md`
- Verified vs provisional content: `docs/CONTENT_INVENTORY.md`
- Phases: `docs/IMPLEMENTATION_ROADMAP.md`
- Current state: `docs/PROGRESS.md`

## Hard constraints
1. Visual direction: professional light minimalist, premium editorial, high-motion; mixed light/dark sections.
2. Brand palette: electric lime `rgb(140,255,0)` (#8CFF00), vivid blue `rgb(0,81,255)` (#0051FF), black, white. Do not replace with unrelated palettes.
3. Typography-dominant hero. Hybrid architecture: scroll-led homepage plus project case-study routes.
4. Prefer Next.js App Router, TypeScript, Tailwind CSS, Motion for React (`motion/react`); use GSAP only when justified.
5. External assets and libraries **may be researched and used**, but verify licenses, provenance, maintenance, security, and performance. Never invent live URLs, screenshots, metrics or achievements.
6. Preserve accessibility, keyboard navigation, contrast, reduced-motion handling, touch behavior, responsive performance.
7. Deliver in **small gated phases**. Do not implement future phases without explicit instruction.
8. Before a phase, inspect the current repo. After a phase, execute available checks, report results honestly, update `docs/PROGRESS.md`.
9. Content must distinguish participant/Top 10 from wins and planned/prototype features from implemented ones.
10. Do not claim production readiness before deploy, device verification, and review.

## Response contract after each phase
Summary of files changed; key design choices; exact checks executed/results; outstanding risks; next recommended phase. Keep concise.
