---
name: portfolio-design
description: Apply Irham portfolio visual language, motion choreography, accessibility and asset-quality rules when designing or reviewing portfolio components, project showcases and transitions.
---

# Portfolio Design & Motion Skill

Use this skill only when a task concerns portfolio visuals, animation, interactions, responsive design, or UI quality. It is a **project-local skill**, not a third-party package.

## Source of truth
1. Read the relevant section of `docs/DESIGN_CONCEPT.md`, not necessarily the whole file.
2. Check `docs/PRD.md` for route/feature acceptance criteria.
3. Check `docs/CONTENT_INVENTORY.md` before using project claims or external media.
4. Respect decisions and open questions in `docs/PROGRESS.md`.

## Implementation protocol
1. **Purpose:** state user intent and what the animation communicates.
2. **Composition:** outline light/dark composition, font hierarchy, spacing and primary CTA; use exact brand tokens.
3. **Motion:** pick Motion for React as default, CSS for simple effects; GSAP only with a reason. Prefer transforms and opacity. Support reduced motion, keyboard, touch.
4. **Assets:** locate authentic visuals first. Research reputable icons, SVG, fonts and libraries; inspect licensing, attribution and bundle cost. UI UX Pro Max may be used as an advisory design audit if separately installed, but it cannot override the locked brand palette.
5. **Build small:** implement the current component/section only. Do not silently expand into other phases.
6. **Validate:** run available lint/type/build checks, inspect screenshot/viewport if possible, report limitations.
7. **Handoff:** update `docs/PROGRESS.md` with changed files, decisions and remaining concerns.

## Visual quality rubric
- First glance: hierarchy and identity are obvious.
- Text remains legible, accessible and professional.
- Electric lime #8CFF00 and vivid blue #0051FF are accents, not clutter.
- High-motion sequences have breathing room.
- No scroll hijacking, unnecessary animations or fake loading.
- Project work is grounded in real evidence.

## Micro-interaction rules
- Magnetic effects are subtle and optional, scoped to hover-capable devices.
- Hover affordance always has focus/tap equivalent.
- Do not hide important content behind motion.
- Do not alter document scroll with custom smooth scrolling unless it solves a real requirement.

## Response pattern
Return: what was implemented, why the design choice serves users, validation performed, known risks, next scoped step.
