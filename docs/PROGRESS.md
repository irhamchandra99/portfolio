# Implementation Handoff Log

**Current phase:** Phase 2 complete — awaiting approval for Phase 3
**Updated:** 2026-10-28

## Locked decisions
Hybrid portfolio; typography-dominant hero; light minimalist professional; high motion; mixed contrast; palette #8CFF00, #0051FF, #090909, #FFFFFF; external assets allowed subject to review.
Approved in Phase 1: git repo, Next.js 16 App Router + TypeScript, Tailwind v4, ESLint, Geist Sans + Geist Mono, Vercel target, Server Components by default, Motion for React primary, no GSAP, no Lenis, dark muted text #A3A3A3.

## Proposed but awaiting explicit decision
3 main sticky-stack project cards plus smaller grid; black contact section; exact featured project order; inclusion of `omnioracle`.

## Implementation status
Phase 1 foundation committed (`553bc67`). Phase 2 Hero built (uncommitted): kinetic entrance, magnetic CTAs, scroll exit. Design-system preview moved to `/design-system` (noindex). Other sections remain placeholders. Project data intentionally empty.

---

### Phase 0 — 2026-10-28
- **Implemented:** repository audit, architecture proposal, dependency research. No app code.
- **Files changed:** `docs/PROGRESS.md` only.
- **Checks run / outcomes:**
  - Repo contents: `CLAUDE.md`, `README.md`, `docs/*`, `.claude/skills/portfolio-design/`. **No Next.js app, no `package.json`, not a git repository.**
  - Toolchain: Node v24.11.1, npm 11.14.1, git 2.52.0.
  - `npm view` (2026-10-28): next 16.4.3 (MIT), react 19.3.1 (MIT), motion 14.7.1 (MIT), tailwindcss 4.3.3 (MIT), lucide-react 1.62.0 (ISC), geist 1.8.2 (OFL), clsx 2.1.1 (MIT), gsap 3.15.0 (GSAP Standard no-charge license, not MIT).
  - UI UX Pro Max skill: **not installed**. Not required.
  - GitHub API, public repos of `irhamchandra99` (metadata only, links not yet visited):
    - `NeuroCart` (TypeScript), homepage field `https://neurocart.vercel.app/`; related `neurocart-worker`, `my-neurocart-agent` (Python).
    - `Dead-Pool` (Solidity), homepage field `https://deadpoolsubmit.xyz/`.
    - `ternakcreator` (TypeScript), homepage field `https://ternakcreator.vercel.app`.
    - `iraterakaloka` (TypeScript), no homepage set.
    - `SIUNYA`: description only, no detected language (likely no code yet; treat as concept/prototype until checked).
    - `omnioracle`: Chainlink Convergence Hackathon 2026 project, **not in CONTENT_INVENTORY**; needs owner decision.
    - `Videography-Portofolio` (deployed) — unrelated to dev portfolio unless owner wants it.
  - Contrast math (WCAG relative luminance, computed by hand):
    - Black on lime ≈ 15.6:1 (pass). Lime on #090909 ≈ 15.6:1 (pass).
    - Lime on white ≈ 1.3:1 (**fail** — never use for text).
    - Blue #0051FF on white ≈ 5.8:1 (pass AA body). White on blue ≈ 5.8:1 (pass).
    - Blue on #090909 ≈ 3.4:1 (**fails AA body**, passes large text/UI ≥ 3:1 only).
    - #666 on #FAFAF8 ≈ 5.5:1 (pass). #666 on black fails → dark sections need a lighter muted token (e.g. ~#A3A3A3, verify).

#### Architecture recommendations
- **Stack:** Next.js 16 App Router, React 19, TypeScript strict, Tailwind CSS v4 (CSS-first `@theme` tokens), `motion` (`motion/react`), `next/font` for fonts, `lucide-react` for UI icons, `clsx` for class composition. No GSAP, no Lenis, no UI kit in Phase 1.
- **Rendering:** server components by default; client components only for motion/interaction islands. Fully static output (`generateStaticParams`, `dynamicParams = false`).
- **Tokens:** one source in `src/styles/globals.css` `@theme` (colors, font families, fluid type scale via `clamp()`, spacing, easing and duration custom properties). Section theming via `data-theme="light|dark"` on `<section>` swapping semantic vars (`--bg`, `--fg`, `--muted`, `--accent-link`).
- **Content:** typed data in `src/content/` (`projects.ts`, `journey.ts`, `stack.ts`, `site.ts`) with `types.ts`. Optional fields suppress UI when absent; `status` enum `shipped | prototype | in-progress | planned`; `recognition` enum distinguishing `top-10` from `participant`. Links only from a `verifiedLinks` field.
- **Motion:** `MotionConfig reducedMotion="user"` at root; `LazyMotion` + `m` components with `domAnimation` to limit bundle; shared variants/durations in `src/lib/motion/`; hooks `useMagnetic` (gated by `(pointer: fine)` + reduced motion) and `useSectionTheme`. Transform/opacity only. Scroll effects via `useScroll`/`useTransform`, no scroll hijacking.
- **Case studies:** `src/app/projects/[slug]/page.tsx` + `generateMetadata`; `notFound()` for unknown slugs; next-project nav from data order. Project→detail transition decided in Phase 4 (View Transitions / React `<ViewTransition>` only if stable in the installed Next version; otherwise fade fallback).
- **Assets:** `public/projects/<slug>/` for real screenshots (static imports for blur placeholder + intrinsic size); original SVG placeholders clearly labeled; licenses logged in `docs/ASSETS.md` (to create when first external asset is added).
- **Performance:** hero text rendered server-side (LCP is text, no hero image); fonts self-hosted via `next/font` with `display: swap`; lazy-load below-fold media; no client JS for static sections beyond reveal wrappers.

#### Open questions (owner)
1. Font: Geist Sans (+ Geist Mono for labels) recommended. Approve, or prototype alternative?
2. Featured 3: recommend NeuroCart, Dead-Pool, Ternak Creator (all have code + homepage field). SIUNYA, Iratera Kaloka as smaller cards? Include `omnioracle`?
3. Contact section: black (proposed) or blue?
4. Public email, LinkedIn, CV URL, portrait — supply or hide.
5. Personal contribution per team project (needed before Phase 3/4 copy).
6. Bittensor / Base hackathon exact names and years.
7. Deployment target (Vercel assumed) and domain.

#### Next milestone
Phase 1 — design system + shell, after explicit approval.

---

### Phase 1 — 2026-10-28
- **Implemented:** Next.js 16.4.3 scaffold (via `create-next-app@16.4.3` in a scratch folder, then copied in; no existing file overwritten), `git init` (no commits yet), design tokens, app shell, base components, motion foundation, content schema, Phase 1 preview page.
- **Packages:** next 16.4.3, react / react-dom 19.3.0, motion 14.7.1, clsx 2.1.1. Dev: tailwindcss 4, @tailwindcss/turbopack 4, eslint 9, eslint-config-next 16.4.3, typescript 5, @types/*. `npm install`: 0 vulnerabilities.
- **Files created:**
  - Config: `package.json` (added `typecheck` script), `package-lock.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `.gitignore`, `AGENTS.md` (Next.js agent notes, re-created by `next dev`).
  - `src/app/`: `layout.tsx` (fonts, metadata, viewport, skip link, shell), `page.tsx` (design-system preview + placeholder anchor sections), `globals.css` (tokens).
  - `src/components/layout/`: `Container`, `Section`, `Navbar`, `MobileMenu` (client), `Footer`, `SkipLink`.
  - `src/components/ui/`: `Button`, `Tag`.
  - `src/components/motion/MotionProvider.tsx` (client).
  - `src/lib/`: `cn.ts`, `motion/tokens.ts`, `motion/variants.ts`, `motion/features.ts`.
  - `src/content/`: `types.ts`, `projects.ts` (empty array + helpers), `site.ts`.
- **Design/content decisions:**
  - Tailwind default palette reset (`--color-*: initial`); only brand utilities exist: `lime`, `blue`, `black` (#090909), `white`, `canvas`, `muted`, `muted-dark`.
  - Semantic tokens `surface / fg / fg-muted / link / line / focus` switch by `data-theme="canvas|white|dark"` on `Section`. Dark links and focus rings use lime (blue on black is 3.4:1).
  - Fluid type scale `text-display / h1 / h2 / h3 / lead / eyebrow` with `clamp()`.
  - Motion tokens (duration, ease, spring, stagger) in TS with CSS mirrors. `MotionConfig reducedMotion="user"`, `LazyMotion strict` with lazy-loaded `domAnimation`. No animations rendered yet; nothing hidden before hydration.
  - Nav items point to `/#work` etc.; placeholder sections with those ids exist so no link is broken. Footer/Navbar show only verified links (GitHub); email/LinkedIn/CV render nothing while undefined.
  - Template defaults `cacheComponents` and `partialPrefetching` kept: documented (non-experimental) Next 16 config, set by the official template. Avoid `new Date()` / runtime data in server components without `"use cache"`.
  - Fonts via `next/font/google` (Geist, OFL); build needs network access.
- **Checks run / outcomes:**
  - `npm run lint` — pass (0 problems) after fixing one `no-html-link-for-pages` error and unused-var warnings.
  - `npm run typecheck` (`next typegen && tsc --noEmit`) — pass. Plain `tsc` before typegen fails on the generated `LayoutProps` global; use the script.
  - `npm run build` — pass. `/` and `/_not-found` prerendered static.
  - `next start` smoke test: `/` returns 200, title correct, ids `main/work/about/journey/stack/contact` present, no inline `opacity:0` in HTML.
  - **Not done:** visual screenshot, real device / viewport QA, keyboard walkthrough in a browser (Claude in Chrome not connected this session).
- **Blockers:** none for Phase 2.
- **Next:** Phase 2 — Hero and signature motion, after approval.

---

### Phase 2 — 2026-10-28
- **Pre-checks:** Phase 1 lint/typecheck/build re-run, all pass. Repo had no commits; created initial commit `553bc67` "chore: Phase 1 foundation" with existing git identity (`irhamchandra99-crypto`). Phase 2 work is left uncommitted for review.
- **Files created:**
  - `src/components/sections/hero/Hero.tsx` (server): full hero markup, all text in server HTML.
  - `src/components/sections/hero/HeroStage.tsx` (client): `HeroStage` (entrance sequence + scroll progress context) and `ParallaxLayer`.
  - `src/components/motion/MagneticButton.tsx` (client): wraps `Button` with magnetic offset.
  - `src/lib/motion/useMagnetic.ts`: reusable spring-follow hook.
  - `src/app/design-system/page.tsx`: Phase 1 preview moved off the homepage, `robots: noindex`, not linked.
- **Files modified:**
  - `src/app/page.tsx`: Hero + placeholder anchor sections (`#work` … `#contact`).
  - `src/app/layout.tsx`: pre-paint inline script, `suppressHydrationWarning` on `<html>`.
  - `src/app/globals.css`: `--text-hero` token; `.motion-ok [data-reveal]` start states.
- **Hero design:** canvas section, wide container, Swiss rules (hairline borders top/bottom), mono eyebrow with blue dot, decorative "(01) Index". Headline `text-hero` = `clamp(3.25rem, min(0.5rem + 12.5vw, 18svh), 13rem)`, line-height 0.88, tracking -0.05em: width-driven on phones, height-capped on laptops so CTAs stay above the fold. "FOR THE" indented on md+. "WEB." in blue (5.8:1). "EXPLORING WEB3." is black text on a lime fill (15.6:1; lime never used as text); sits beside "WEB." on md+, below it on mobile. Headline source text is title case, uppercased by CSS so screen readers read words normally. Supporting copy, Explore Work (`/#work`, primary lime) and GitHub (secondary, new tab with sr-only notice), decorative vertical scroll cue (lg+, `aria-hidden`, static, no loop). No CV button.
- **Animation behaviors:**
  - Entrance (`useAnimate` sequence, Motion 14.7.1): eyebrow fade/rise → headline words slide up inside per-word masks, stagger 0.08s (0.05s and shorter durations under 768px) → lime fill wipes in (`scaleX`, origin left) → "Exploring Web3." rises → supporting text → CTAs staggered → scroll cue. Only transform/opacity. Ease-out-expo, no bounce, no loops, no character scrambling.
  - Visibility safety: start states apply only under `html.motion-ok`, added by a pre-paint script when `prefers-reduced-motion: no-preference`. If the app has not hydrated within 2.5s the script removes the class, so text never stays hidden on slow JS. No JS / reduced motion: content renders final state immediately. Verified: server HTML has 0 inline `opacity:0`.
  - Magnetic CTAs: static hit-area span, button follows pointer (strength 0.3, clamped ±10px, `spring.magnetic`), label travels 0.4× further for depth. Mouse only (`(hover: hover) and (pointer: fine)` + `pointerType === "mouse"`), off for reduced motion, resets on leave/unmount. Arrow icons nudge on hover and on `:focus-visible`.
  - Scroll exit: `useScroll` on the hero (`start start` → `end start`). Headline layer rises an extra 140px and fades to 0.2; support/CTA row rises 60px and fades to 0.1 by 90% progress. Native scroll untouched; reversible; zeroed for reduced motion. No dark curtain (Phase 3/6).
  - Cleanup: entrance controls stopped on unmount; magnetic listeners removed and values reset.
- **Checks run / outcomes:**
  - `npm run lint` — pass. `npm run typecheck` — pass. `npm run build` — pass (`/`, `/_not-found`, `/design-system` static).
  - `next start` + HTML: one `h1` ("Building For the Web. Exploring Web3."), ids `main/work/about/journey/stack/contact/hero-title` present, hrefs only `#main`, `/`, `/#work|about|journey|stack|contact`, `https://github.com/irhamchandra99` (HTTP 200). `/design-system` 200.
  - Browser QA via headless Chrome driven over CDP (scratch script, not in repo): viewports 1440×900, 1024×768, 768×1024, 390×844, 320×640 — no horizontal overflow, all reveal targets settled after entrance, hero fits viewport with CTAs visible, no console errors/exceptions. Reduced-motion emulation (1440, 390): `motion-ok` not set, content visible immediately. JS disabled: full hero visible. Scroll 450px: headline translate ≈ -64px, fades as designed. Keyboard Tab order: skip link → nav → GitHub → Explore Work → GitHub; focus ring visible, arrow nudges on focus.
  - **Bug found and fixed:** a double-quoted string inside a CSS comment in `@theme` made Tailwind v4 silently drop the following `--text-hero` token. Keep quotes out of `@theme` comments.
  - **Not done:** real touch devices, Safari/Firefox, real slow-network throttling, magnetic feel under a real mouse (headless cannot judge feel), screen reader pass.
- **Known limitations / risks:**
  - Entrance CTAs are focusable while still fading in (~1.5s window).
  - Pre-paint inline script will need a nonce/hash if a strict CSP is added later.
  - Remounting the hero via client navigation (future case-study back links) replays the entrance; revisit in Phase 4.
  - Very short landscape phones (< ~500px tall): headline is height-capped but the fold may still need scrolling for CTAs.
- **Phase 3 readiness:** `#work` anchor exists as dark placeholder directly after the hero; `ParallaxLayer`/scroll context pattern and `useMagnetic` are reusable. Owner decisions still open: featured 3 projects, `omnioracle`, per-project contribution.
- **Next:** Phase 3 — Work showcase (incl. Hero→Work dark curtain), after approval.
