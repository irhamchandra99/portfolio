# Implementation Handoff Log

**Current phase:** Checkpoint `cfee707` (Phases 2–7). Phase 6, Tera (project 04) and the Hero LCP fix done on top, uncommitted — awaiting owner review
**Updated:** 2026-12-14

## Locked decisions
Hybrid portfolio; typography-dominant hero; light minimalist professional; high motion; mixed contrast; palette #8CFF00, #0051FF, #090909, #FFFFFF; external assets allowed subject to review.
Featured order approved for Phase 3: NeuroCart, Dead-Pool, Ternak Creator (sticky stack). `omnioracle` excluded from Phase 3 by owner.
Approved in Phase 1: git repo, Next.js 16 App Router + TypeScript, Tailwind v4, ESLint, Geist Sans + Geist Mono, Vercel target, Server Components by default, Motion for React primary, no GSAP, no Lenis, dark muted text #A3A3A3.

## Proposed but awaiting explicit decision
Secondary project grid (SIUNYA, Iratera Kaloka); black contact section; `omnioracle` in later phases.

## Implementation status
Phase 1 committed (`553bc67`), Phase 2 committed (`6c8458a`). Phase 3 built, uncommitted for review: Hero→Work curtain, Selected Work with 3 sticky-stacked featured projects, verified project data, minimal `/projects/[slug]` pages. About/Journey/Stack/Contact remain placeholders.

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

---

### Phase 3 — 2026-10-28
- **Pre-step:** committed the reviewed Phase 2 work as `6c8458a` so the Phase 3 diff is isolated. Phase 3 is **uncommitted**.
- **Files created:**
  - `src/components/sections/work/Work.tsx` (server): black `#work` section, editorial intro, project stack.
  - `src/components/sections/work/ProjectStack.tsx` (client): `ProjectStack` (scroll progress, focus guard) + `StackItem` (sticky slot, scale/dim).
  - `src/components/sections/work/ProjectCard.tsx` (server): card, preview or typographic fallback, links.
  - `src/components/motion/InViewReveal.tsx` (client): reusable one-time in-view reveal for `data-reveal="fade|word|rise"`.
  - `src/components/ui/ArrowIcon.tsx`: shared arrow (moved out of Hero; added `right`/`left`).
  - `src/lib/motion/ready.ts`: shared `motion-ok` / `data-motion-ready` contract.
  - `src/app/projects/[slug]/page.tsx`: minimal project page (static params for the 3 projects).
  - `public/projects/neurocart/cover.webp`, `public/projects/dead-pool/cover.webp` (1600×1000, ~70 KB each).
- **Files modified:** `src/content/types.ts` (schema), `src/content/projects.ts` (data, `getNextProject`), `src/app/page.tsx` (mounts `Work`), `src/app/globals.css` (`stack` custom variant, `blue` card theme, `black-raised` token, `fade`/`rise` start states), `src/app/layout.tsx` (fallback timer checks `data-motion-ready`), `src/components/motion/MotionProvider.tsx` (sets `data-motion-ready` on hydration), `src/components/sections/hero/HeroStage.tsx` (`HeroCurtain`, shared ready check), `src/components/sections/hero/Hero.tsx` (renders curtain, shared arrow).
- **Libraries added:** none. **Assets added:** two screenshots captured with headless Chrome from the projects' own live deployments. No third-party or stock assets.

#### Verified project information (checked 2026-10-28)
Sources: cloned repositories (README, manifests, source), GitHub REST API (metadata, contributors), HTTP checks.
- **NeuroCart** — repo https://github.com/irhamchandra99/NeuroCart (200); live https://neurocart.vercel.app/ (200, title "NeuroCart — AI Agent Marketplace").
  - README: built for **Chainlink Convergence Hackathon 2026**, CRE & AI track. No result stated, so shown as event only.
  - Code: Solidity contracts (`AgentRegistry`, `JobEscrow`, `NeuroCartFunctions`, `NeuroCartAutomation`), Foundry tests, `QUALITY_THRESHOLD = 80`, Claude scoring through Chainlink Functions (`chainlink/verify-quality.js`), CRE workflow (`cre/`), Python agent SDK, Next.js 14 + wagmi + viem frontend. README lists Base Sepolia deployments; `broadcast/` has chain 84532 runs. Frontend has a demo-mode fallback, so status is **prototype**.
  - Contributors: irhamchandra99 (73 commits), yt2025id-lab (13) → **team project**.
- **Dead-Pool** — repo https://github.com/irhamchandra99/Dead-Pool (200); live https://deadpoolsubmit.xyz/ (200, title "Dead Pool — Put your money where your demo is").
  - README: "Built for Monad Blitz Jogja". Year not stated (repo created 2026-10-24), so year is omitted.
  - Code: `DeadPool.sol` (stake, judge verdicts with on-chain `reasonHash`, challenge, finalize, claim), Foundry tests, TypeScript AI judge using `@anthropic-ai/sdk` with heuristic/mock fallbacks, Next.js 15 + wagmi + viem web. Public site is a shared demo pool on Monad testnet, so status is **prototype**.
  - Contributors: irhamchandra99 (12), juanbenedicthasiholanh (2), doniharip (1) → **team project**.
- **Ternak Creator** — the given `github.com/irhamchandra99-crypto/ternakcreator` 301-redirects to https://github.com/irhamchandra99/ternakcreator (200); data uses the canonical URL.
  - Code: Next.js 16, React 19, TypeScript, Tailwind CSS v4, Supabase. Repo docs + API routes confirm the flow: admin creates campaign → creator claims → creator submits video + analytics → admin verifies/rejects and records payout. Admin panel and creator dashboard exist.
  - `https://ternakcreator.vercel.app` (GitHub homepage field) returns **404**. Repo has `netlify.toml` but no verified URL, so **no live link** and **no status**.
  - Repo doc says it was built for a competition ("P2MW"). Not confirmed by owner, so **not published**.
  - Contributors: Soni515 (32), irhamchandra99 (21) → **team project**.
  - Repo images (`phone-1.png`, `list 1.png`, …) are stock-style mockups of unknown license, not product UI, so **not used**. Card shows typographic artwork + verified flow, labeled "Screenshot not yet published".

#### Missing / pending owner input
- Personal contribution for all three (all team projects). Not shown in UI.
- Ternak Creator: current live URL, product screenshots, status, whether to mention P2MW.
- Dead-Pool: Monad Blitz Jogja year. Its site's illustrated artwork appears in our screenshot; origin is not documented in the repo.
- Hackathon results, if any (currently event names only, never presented as wins).
- Case study narrative inputs (problem, approach, learnings) for Phase 4.

#### Motion behaviors
- **Curtain:** `HeroCurtain` inside the hero: black layer, `scaleY` 0→1 (origin bottom) over hero scroll progress 0.05→0.75, overlapping the Work edge by 2px. It meets the black Work section, so the dark area rises faster than the scroll. Shares the Phase 2 `useScroll` source; separate element, so no transform conflicts. Native scroll, no pinning.
- **Work intro:** `InViewReveal` once at 35% visible: eyebrow fade → "SELECTED" (white) / "WORK." (lime) masked slide-up → description rise.
- **Sticky stack:** CSS `position: sticky` through the `stack:` variant `(min-width: 48rem) and (min-height: 45rem) and (prefers-reduced-motion: no-preference)`. Sticky top steps 1.25rem per card so covered edges stay visible; 18svh gap between cards. Covered cards scale to 1 − 0.05×depth and dim with a black overlay up to 0.2×depth, from one `useScroll` on the `<ol>`. Motion values only, no React state per frame. Later cards paint above earlier ones by DOM order (no z-index). No overflow-clipping ancestors on the sticky path.
- **Focus guard:** when a link in a covered card gets focus, the page scrolls to that card's own flow position, so focus is never under another card.
- **Hover/focus:** screenshot zoom 1.03, arrows nudge on hover and `:focus-visible`, magnetic "View case study" (strength 0.2, mouse only). All actions always visible.
- **Cards:** content and preview rise in once at 20% visible.

#### Responsive fallbacks
- ≥1024px: two-column card (text 5/12, preview 7/12).
- 768–1023px: single column, preview first; sticky when viewport ≥720px tall.
- <768px, viewports <720px tall, or reduced motion: no sticky, no scale/dim; plain vertical list. Reveals and curtain are off under reduced motion.

#### Accessibility
- `#work` section labelled by its h2; each project is an `article` labelled by its h3, inside an `ol`.
- Link names: "View case study: NeuroCart", "Repository for NeuroCart (opens in new tab)", "Live demo for …". Targets ≥44px tall.
- Alt text describes each screenshot's visible content. Typographic title is `aria-hidden`; flow has a "Product flow:" screen-reader prefix.
- Contrast on blue card: white 5.8:1, 80% white 4.8:1, lime focus ring 5.4:1. Dark and canvas cards reuse existing tokens.
- Dim overlays are `pointer-events: none`; covering cards sit on top, so covered cards cannot take clicks.

#### Checks run / outcomes
- `npm run lint` — pass. `npm run typecheck` — pass. `npm run build` — pass; `/`, `/design-system`, `/projects/neurocart`, `/projects/dead-pool`, `/projects/ternak-creator` static.
- HTTP (`next start`): `/`, 3 project pages, `/design-system` → 200. All 5 external project URLs → 200.
- Browser QA, headless Chrome over CDP (scratch scripts, not in repo), at 1440×900, 1024×768, 768×1024, 390×844, 320×640, plus reduced motion at 1440×900 and 390×844:
  - Sticky active at 1440/1024/768; static at 390/320 and with reduced motion (as designed).
  - No horizontal overflow; all `data-reveal` elements settled after scrolling through; both images loaded via `next/image`; no console errors or exceptions.
  - Screenshots reviewed: curtain at 30% and 55% hero progress, Work intro, stack at four scroll points, mobile list, minimal project page.
  - Keyboard (1440×900): Tab through all 8 card links and Shift+Tab back; every focused element was inside the viewport and topmost at its center (`elementFromPoint`).
- **Fixed during QA:** 1px seam where the curtain met Work; preview moved first below 1024px; Ternak artwork gained the verified flow line.

#### Known limitations / risks
- Unknown slugs (e.g. `/projects/omnioracle`) render the not-found UI with `noindex` but **HTTP 200**: Next 16 with `cacheComponents` streams before `notFound()`. Fix in Phase 4/7 (Proxy check or restructure).
- Sticky navbar stays light (`canvas` at 90%) over the black section and reads grey. Navbar theme switching belongs to Phase 6.
- Stack scale/dim use equal per-card slices of the list's scroll progress; smooth in QA, feel needs real-device tuning.
- 720px-height threshold means short laptops and landscape tablets get the flat list.
- Screenshots show landing pages only, not in-app flows.
- Not tested: Safari/Firefox, real touch devices, trackpad momentum, screen reader.

#### Phase 4 readiness
- [x] Schema supports `caseStudy`, `galleryImages`, `coverImage`, `event`, `team`, `status`, `flow`.
- [x] `/projects/[slug]` with `generateStaticParams`, `generateMetadata`, `notFound`, `getNextProject`, Back to work.
- [x] Card links resolve; external links verified.
- [ ] Owner: personal contribution, case study narrative, Ternak live URL/screenshots.
- [ ] Real 404 status for unknown slugs.
- [ ] Decide project→detail transition (View Transitions vs fade fallback).
- **Next:** Phase 4 — case studies, after approval.

---

### Phase 3 audit — 2026-12-14
Audit only. No source code changed; only this file was edited. Nothing committed.

**Verdict: partially complete.** The Phase 3 deliverables exist and work in the tested scenarios, but two issues found in this audit need a decision or fix before Phase 4: the Dead-Pool live link no longer resolves, and the sticky stack hides card content on mid-width, short viewports.

#### Checks executed (2026-12-14)
- `npm run lint` — exit 0, no output.
- `npm run typecheck` — exit 0.
- `npm run build` — **first run exit 1**: `Error [SecurityFatalError]: Your version of Next.js is affected by a known security vulnerability.` Same command re-run — exit 0, all routes generated (`/`, `/design-system`, 3 project pages static; `/projects/[slug]` partial prerender). The upgrade nudge in that output was not acted on.
- `npm audit --omit=dev` — 1 moderate: `next 16.0.0 - 16.4.4` (7 advisories: `use cache` leaks, image optimizer SVG bypass, Edge cookie exposure, others). Fix is next 16.5.1 (outside pinned range). Most advisories concern features this site does not use (`use cache`, Edge routes); the image optimizer one applies. Not upgraded (audit only).
- Repos re-verified: GitHub REST API (metadata, contributors) and shallow clones (README, manifests, source).
- HTTP checks: all 3 repos 200; `irhamchandra99-crypto/ternakcreator` redirects to `irhamchandra99/ternakcreator`; `neurocart.vercel.app` 200; `ternakcreator.vercel.app` 404 (unchanged); **`deadpoolsubmit.xyz` fails DNS** (SERVFAIL at delegation via local DNS, 8.8.8.8, 1.1.1.1; dns.google: "Resolution failure ... At delegation"). It returned 200 on 2026-10-28.
- Browser QA: headless Chrome 1440×900, 1024×768, 768×1024, 390×844, 320×640, reduced motion at 1440 and 390, against `next start` (production build). Scripts in a scratch folder, not in the repo. Screenshots reviewed: curtain, Work intro, stack mid/end, 390 list, 768 stack, project pages.

#### Tested results
- Curtain: scaleY grows with hero scroll at all sizes (≈0.28 at 30% hero, ≈0.66 at 55%, 1 at 80%); stays 0 under reduced motion. No seam seen.
- Sticky: active at 1440/1024/768; static at 390/320 and under reduced motion. Covered cards scale to 0.95/0.90 and dim to ≈0.19/0.38.
- No horizontal overflow at any size; all `data-reveal` elements settled after scrolling; both cover images loaded; CLS 0 measured during the scripted scroll (headless, not field data).
- Console: only `favicon.ico` 404 (no favicon exists). No exceptions.
- Keyboard (1440 and 390): Tab reaches skip link, nav, hero CTAs, all 8 card links, footer GitHub; every focused element in view and topmost at its centre; focus ring visible (blue on light, lime on dark/blue). Shift+Tab from Work back to hero CTAs: not covered by curtain.
- Internal links: all hrefs resolve (`#main`, `/#work` … `/#contact` ids exist, 3 project pages 200). External links have `target=_blank rel="noopener noreferrer"`.
- "Back to work" from `/projects/dead-pool`: lands on `/#work`, section top at header height, no errors.
- Headings: one h1; h2 Selected Work; h3 per project; h2 placeholders.
- Routes: `/projects/omnioracle` → **200** (not-found UI), `/nope` → 404.

#### New issues found
1. **Dead-Pool live link broken** (DNS failure). Card and project page still render "Live demo" to `https://deadpoolsubmit.xyz/`. Content rule: hide unverified links. Needs owner decision: remove `liveUrl`, or confirm the domain is coming back.
2. **Sticky stack hides content at 768–1023px wide and roughly 720–990px tall.** Single-column cards are ~850px tall; sticky stacking starts at 720px height. Measured at 768×720: cards 1 and 2 never show more than 632/612px of 849px, and their "View case study" link is never fully visible by scrolling (keyboard focus guard still reaches it). 768×1024, 834×1194, 1024×768, 1280×720, 1440×900 are fine. Fix options: raise the height threshold for single-column layout, or cap card height below `lg`.
3. Favicon missing (console 404).
4. Build may stop once on the Next.js security gate (see above).

#### Not tested
Real touch devices, Safari, Firefox, trackpad momentum, real mouse feel of magnetic/hover (code reviewed only: mouse-only, reduced-motion off), screen reader, slow network, Lighthouse.

---

### Phase 3.1 — Fix & Security — 2026-12-14
Fixes for the Phase 3 audit findings. Nothing committed. Deferred by owner (not touched): navbar theme on dark sections, Work → About transition, project → detail transition, case studies, Ternak Creator visuals, personal contribution, unverified content.

#### Changes
- **Sticky stack fit check (Task A).** The `stack` variant now also requires the list not to carry `data-stack="off"`. `ProjectStack` measures each card that can be covered (all but the last) and sets `data-stack="off"` when `header + sticky offset + card height > viewport height − 16px`; the stack then renders as the plain list (no sticky, no scale/dim, focus guard off). Re-measured by `ResizeObserver` on the list and on window resize. Server HTML and pre-hydration CSS are unchanged (sticky by media query), so the common desktop case has no hydration shift; only viewports that fail the check switch to the list after hydration (Work is below the fold there). Sticky offsets moved to named constants shared by the style and the measurement.
- **Dead-Pool live URL removed (Task B).** `liveUrl` deleted from the data, with a comment giving the reason and date. "Live demo" already renders only when `liveUrl` exists (card and project page). NeuroCart keeps its URL (200 on 2026-12-14); Ternak Creator has none.
- **Next.js upgrade (Task C).** `next` 16.4.3 → 16.5.1 and `eslint-config-next` 16.4.3 → 16.5.1 (kept in step), exact pins, `npm install` (no `--force`, no `audit fix`). Peer range of next 16.5.1 is `react ^19`; installed react/react-dom 19.3.0, motion 14.7.1, tailwindcss / @tailwindcss/turbopack 4.3.3 unchanged. Lockfile: 53 entries changed, all transitive deps of next (`@next/*`, `@next/swc-*`, `sharp` 0.35.5 → 0.35.6, `@swc/helpers`, new `@next/safe-image-optimization` 0.0.5).
- **Real 404 for unknown project slugs (Task D).** `dynamicParams` is not allowed with `cacheComponents` (Next docs, migrating-to-cache-components), and the page's `notFound()` runs after the partial-prerender shell has started streaming, so the status stayed 200. New `src/proxy.ts` (matcher `/projects/:slug`) checks the slug with `getProject()` and rewrites unknown ones to `/_not-found` with status 404 before rendering. Raw path segment is compared (no `decodeURIComponent`, which threw a 500 on `%E0%A4%A` in a first version; fixed and re-tested). `generateMetadata` still returns `{}` for unknown slugs.
- **Branded 404 page (Task D).** New `src/app/not-found.tsx`: canvas section, mono "Error 404" eyebrow with blue dot, display headline "Page not found." with "found." in black on lime (same treatment as the hero), "Back to home" and "Selected work" buttons, `robots: noindex`. Server component, no motion.
- **Favicon (Task E).** `src/app/icon.svg` and `src/app/favicon.ico` (32×32 PNG-in-ICO, 261 bytes): black rounded square, lime vertical bar and lime dot. A plain geometric mark, not a logo. ICO generated by a scratch Node script (zlib only), no dependency added.

#### Files
- Modified: `package.json`, `package-lock.json`, `src/app/globals.css`, `src/components/sections/work/ProjectStack.tsx`, `src/content/projects.ts`, `docs/PROGRESS.md`.
- Added: `src/proxy.ts`, `src/app/not-found.tsx`, `src/app/icon.svg`, `src/app/favicon.ico`.

#### Checks executed
- `npm run lint` — exit 0. `npm run typecheck` — exit 0. `npm run build` — exit 0 on first run, no security gate; routes `/`, `/_not-found`, `/design-system`, `/icon.svg`, 3 project pages static, `/projects/[slug]` partial prerender, `ƒ Proxy (Middleware)`. (Run twice: before and after the proxy decode fix.)
- `npm audit --omit=dev` — **0 vulnerabilities** (was 1 moderate, next 16.0.0–16.4.4).
- `npm audit` (all) — 8 vulnerabilities (7 moderate, 1 critical), **dev dependencies only, all already present before the upgrade** (pre-upgrade lockfile audited: 9 incl. next): `cross-spawn` 7.0.6 via `eslint` (critical, Windows command/argument injection when spawning), `minimatch` via `@typescript-eslint/*` / `typescript-eslint` (moderate). Not in the production bundle. Not fixed: outside Phase 3.1 scope; `npm audit fix` (without `--force`) is reported as available — owner decision.
- HTTP against `next start`: `/`, `/projects/neurocart`, `/projects/dead-pool`, `/projects/ternak-creator` 200; `/projects/omnioracle`, `/projects/NeuroCart`, `/projects/%E0%A4%A`, `/projects/neurocart/extra`, `/projects`, `/nope` 404; `/favicon.ico` 200 `image/x-icon`; `/icon.svg` 200. Home `<head>` has both icon links. No `deadpoolsubmit` string in `/` or `/projects/dead-pool`.
- External (curl, follow redirects): 3 repos 200, `https://neurocart.vercel.app/` 200, GitHub profile 200.
- **Dev server: not verified on 16.5.1.** An existing `next dev` (PID 4672, port 3000, started 12:54, before the 13:20 upgrade, not started by Claude, left running) holds the project's dev lock and still runs 16.4.3 code over the new `node_modules`; its project routes now return 500 (`Jest worker encountered 2 child process exceptions`). A second `next dev` is refused ("Another next dev server is already running"). A scratch copy with a junctioned `node_modules` failed for an unrelated reason (Turbopack workspace root), so it proves nothing. Owner: restart the dev server, then open `/` and a project page.

#### Browser QA (headless Chrome over CDP, production build, scratch scripts not in repo)
Sticky reachability: whole page scrolled in 20px steps; per card, largest uncovered visible height and whether every card link was ever fully visible and topmost (`elementFromPoint`).

| Viewport | Stack | Card heights (px) | Max visible (px) | All card links reachable | Overflow-x |
|---|---|---|---|---|---|
| 1440×900 | sticky | 525 / 511 / 590 | full | yes | 0 |
| 1280×720 | sticky | 520 / 505 / 579 | full | yes | 0 |
| 1024×800 | sticky | 591 / 589 / 585 | full | yes | 0 |
| 1024×768 | sticky | 591 / 589 / 585 | full | yes | 0 |
| 900×768 | list (`off`) | 912 / 936 / 911 | 703 (viewport-limited, normal scroll) | yes | 0 |
| 768×1024 | sticky | 849 / 849 / 848 | full | yes | 0 |
| 834×1194 | sticky | 893 / 893 / 892 | full | yes | 0 |
| 768×900 | list (`off`) | 849 / 849 / 848 | 835 | yes | 0 |
| 768×720 | list (`off`) | 849 / 849 / 848 | 655 (viewport-limited) | yes | 0 |
| 390×844 | list (media) | 754 / 752 / 707 | full | yes | 0 |
| 320×640 | list (media) | 800 / 810 / 835 | 575 (viewport-limited) | yes | 0 |
| 1440×900 reduced | list | — | full | yes | 0 |
| 768×1024 reduced | list | — | full | yes | 0 |

- "Max visible" below the card height on list layouts only means the card is taller than the viewport; nothing covers it, and every link was reached.
- Live resize at 768 wide: 1024 tall sticky → 720 tall list (`off`) → 1024 tall sticky again, no reload.
- General pass (1440, 1024, 768, 390, 320, reduced 1440/390): no console errors or exceptions (favicon 404 gone), no overflow, both covers load, CLS 0 in the scripted scroll, curtain unchanged, reduced motion: no `motion-ok`, curtain 0, no sticky.
- Reveal check: after 20px instant-step scrolling, 8 card/intro reveals were still mid-animation at the end of the scroll; all reached opacity 1 within 1.5s, and a slower scroll left none. Expected one-time reveal behavior, not a stuck state.
- Keyboard: Tab through 26 stops at 1440 and 390, every focus target in view and topmost, focus ring visible; Dead-Pool card now has 2 links (case study, repository). Shift+Tab back to hero CTAs not covered.
- Screenshots reviewed: 404 page (1440), favicon preview, 900×768 list layout.

#### Remaining issues
- Dev server on 16.5.1 unverified (see above).
- Dev-only advisories (`cross-spawn`, `minimatch`) — owner decision on `npm audit fix`.
- The Dead-Pool cover screenshot shows a site that is now offline; its source note says when it was captured. Keep or replace: owner decision.
- Short tablets (e.g. 900×768, 768×900) now get the plain list instead of the stack, by design.
- Still not tested: real touch devices, Safari, Firefox, screen reader, Lighthouse, slow network.
- Proxy runs on every `/projects/*` request (constant-time lookup over 3 records); revisit if project data moves to an async source.
- Phase 3 open items unchanged: personal contribution, Ternak live URL/screenshots/status, Dead-Pool event year, hackathon results, navbar theme, project → detail transition.

#### Phase 3.1 follow-up — dev-dependency audit fix — 2026-12-14
Owner approved `npm audit fix` without `--force`. No `--force`, no `--legacy-peer-deps`, no manual dependency edits. `package.json` unchanged by this step; lockfile only. No feature or design change.

- **Before:** `npm audit` 8 vulnerabilities (7 moderate, 1 critical), all dev-only:
  - `cross-spawn` 7.0.0–7.1.0 (critical) via `eslint`: GHSA-ghv9-86vm-4v8m, GHSA-m6qr-m48x-3xhh, GHSA-w3gc-668g-rf8f (Windows command/argument injection).
  - `minimatch` 7.0.0–11.0.7 (moderate) via `@typescript-eslint/typescript-estree`: GHSA-g3hv-75wg-m249, GHSA-c859-jr93-m5j4; flagged up the chain in `@typescript-eslint/{parser,type-utils,utils,eslint-plugin}` and `typescript-eslint` (≤ 8.72.2).
- **Dry run (`npm audit fix --dry-run`):** 1 add, 16 changes, all minor/patch except the nested `minimatch` 10.2.6 → 11.0.13. That one is not forced: `@typescript-eslint/typescript-estree@8.75.0` itself declares `minimatch ^11.0.1` (8.72.1 declared `^10.2.2`). Peers still met: `typescript-eslint@8.75.0` needs eslint `^8.57 || ^9 || ^10` (installed 9.39.5) and TypeScript `>=4.8.4 <6.1.0` (5.9.3); `eslint-config-next@16.5.1` needs `typescript-eslint ^8.56.0`.
- **Changed (lockfile):**
  - `cross-spawn` 7.0.6 → 7.1.2
  - `typescript-eslint` and `@typescript-eslint/{eslint-plugin,parser,project-service,scope-manager,tsconfig-utils,type-utils,types,typescript-estree,utils,visitor-keys}` 8.72.1 → 8.75.0
  - nested under `typescript-estree`: `minimatch` 10.2.6 → 11.0.13, `brace-expansion` 5.0.12 → 5.1.4, `semver` 7.8.5 → 7.8.6
  - nested under `eslint-plugin`: `ignore` 7.0.14 → 7.0.17
  - added `@isaacs/nonrecursive-glob-match` 1.1.0
- **Main dependencies unchanged:** next 16.5.1, react / react-dom 19.3.0, motion 14.7.1, tailwindcss and @tailwindcss/turbopack 4.3.3, eslint 9.39.5, eslint-config-next 16.5.1, typescript 5.9.3.
- **After:** `npm audit` — found 0 vulnerabilities. `npm audit --omit=dev` — found 0 vulnerabilities. Advisories remaining in the npm registry data as of 2026-12-14: none. This is not a claim that the project has no security issues; it covers only known advisories for installed packages.
- **Checks:** `npm run lint` exit 0 (same rule set, now on typescript-eslint 8.75.0), `npm run typecheck` exit 0, `npm run build` exit 0 (Next.js 16.5.1, same route table incl. Proxy). `next start` smoke test: `/`, 3 project pages 200, `/projects/omnioracle` 404, `/favicon.ico` 200. No browser QA rerun: only lint tooling changed, no runtime package.
- **Still open:** dev server on 16.5.1 not verified (the owner's `next dev`, PID 4672, started before the upgrade, is still running); other items as listed above.

---

### Phase 4 — Project case studies — 2026-12-14
Case study pages for the three featured projects. Nothing committed. Homepage, hero, Selected Work cards, navbar and other sections not changed (only shared types gained optional fields).

#### Routes
| Route | Status | Hero surface | Sections |
|---|---|---|---|
| `/projects/neurocart` | built, static | blue (as its card) | hero, 01 overview, 02 how it works, 03 features, 04 technology, 05 decisions, 06 gallery, 07 status & limits, source + pager |
| `/projects/dead-pool` | built, static | black (as its card) | same, no gallery (06 = status & limits) |
| `/projects/ternak-creator` | built, static | canvas (as its card) | same, no gallery; typographic flow artwork instead of a screenshot |
| `/projects/<unknown>` | 404 via `src/proxy.ts` | — | branded not-found page |

#### Content structure
- `src/content/types.ts`: `CaseStudy` replaced by a structured shape — `headline`, `overview {what, problem, audience, approach}`, `flow {intro, steps[{title, actor, body}]}`, `features[{name, body, evidence[]}]`, `stack[{label, items}]`, `decisions[{title, body, tradeoff?, evidence?}]`, `limits[]`, `contributors`, `network?`, `gallery?`. New `EvidenceRef {path, detail?}` (repo-relative; trailing `/` = folder), `ProjectImage.caption`, `ProjectEvent.track`. Removed unused `galleryImages`.
- `src/content/case-studies.ts` (new): the three case studies. Every feature and most decisions link to the file that implements them (`<repo>/blob|tree/HEAD/<path>`). 33 evidence paths checked to exist in the clones; all 38 external links on the pages returned 200.
- `src/content/projects.ts`: `caseStudy` attached; NeuroCart `event.track`; captions on both covers (Dead-Pool's says the site is no longer online); `getPreviousProject()`, `getFeaturedIndex()`.
- Nothing about personal roles, results, event years or P2MW is published. "Team project · N contributors on GitHub" is the only team fact.
- Decisions: Dead-Pool reasons come from its own `DECISIONS.md`; NeuroCart and Ternak decisions state what the code does and the trade-off that follows from it, without invented motives.

#### Components (all Server Components)
- `src/components/case-study/CaseStudyHero.tsx`: back link + "Case study 0N / 03", masked-word title (`h1`), one-sentence headline, facts `dl` (category, built for + track, status + network, team), technology tags, Repository / Live demo buttons (live only when `liveUrl` exists), cover `next/image` with caption, or `FallbackVisual` (typographic flow, labelled "No product screenshots published yet").
- `src/components/case-study/CaseStudySections.tsx`: `OverviewSection`, `FlowSection` (ordered grid of steps with actor chips), `FeaturesSection`, `EngineeringSection` (stack + decisions with trade-offs), `GallerySection` (only when images exist), `LimitsSection`.
- `src/components/case-study/ProjectPager.tsx`: repository CTA, previous / next (wrapping: NeuroCart → Dead-Pool → Ternak Creator → NeuroCart), Back to Selected Work.
- `src/components/case-study/parts.tsx`: `MaskedWords`, `SectionHeading`, `EvidenceList`, `evidenceHref()`.
- `src/components/layout/Section.tsx`: `SectionTheme` accepts `"blue"` (token set already existed).
- `src/app/projects/[slug]/page.tsx`: rewritten; `generateMetadata` adds unique title, description (the headline), canonical, Open Graph (`article`, cover image with size and alt when present) and Twitter card.

#### Motion
Only the existing `InViewReveal` client island: hero title words slide up inside masks, then rise for headline, facts and links; one-time rise for section headings and blocks; gallery images rise in. The hero cover is outside the reveal (likely LCP, never waits for JS). No parallax, no page transition (Phase 6), no new dependency. Reduced motion and no-JS render everything immediately.

#### Assets
- `public/projects/neurocart/agents.webp`, `jobs.webp` (1600×1000, 62 KB / 61 KB): headless Chrome captures of https://neurocart.vercel.app/agents and /jobs on 2026-12-14. The agents capture shows demo-mode sample data; its caption says so.
- Existing covers reused. Dead-Pool: no new images (site offline); caption states capture date and that the site is offline. Ternak Creator: no images (repo images have unknown licence).

#### Checks executed
- `npm run lint` exit 0 · `npm run typecheck` exit 0 · `npm run build` exit 0 (3 project pages static, Proxy listed) · `npm audit` 0 · `npm audit --omit=dev` 0.
- HTTP (`next start`): 3 case studies 200; `/projects/omnioracle`, `/projects/foo` 404; `/` 200. No "Live demo" or old domain in Dead-Pool / Ternak HTML. 38 external links (repos, evidence files, NeuroCart live) all 200.
- Dev server: the owner's `next dev` on :3000 was restarted at 13:52 on Next 16.5.1 (that run rewrote `AGENTS.md`, see below); it serves `/` and `/projects/neurocart` 200, `/projects/omnioracle` 404, 0 errors in `.next/dev/logs/next-development.log`. Read-only requests; the process was not touched.
- Browser QA (headless Chrome, production build), each case study at 1440×900, 1024×768, 768×1024, 390×844, 320×640: overflow-x 0, all images loaded at 1.6 ratio, CLS 0, all reveals settled, heading order h1 → h2 → h3, no console errors. A "preloaded but not used" warning appeared only when the same URL was re-navigated at a new viewport in one session; fresh loads at 1024 and 390 had none (test artifact).
- Reduced motion: no `motion-ok`, nothing hidden. JavaScript disabled: all sections and features render, nothing hidden.
- Keyboard (1440, 390): every link reachable, visible focus ring, accessible names (external links say "opens in new tab"; evidence links say "source file"); with time for smooth scrolling every focused link ends in view and uncovered. Hero back link got `scroll-margin-top` as a guard; whether it was needed is unproven (the covered result came from measuring mid-animation).
- Pager click-through: NeuroCart → Dead-Pool → Ternak Creator → NeuroCart; Previous from NeuroCart → Ternak Creator.
- Homepage regression: Selected Work sticky/list behaviour identical to Phase 3.1 at all 13 tested viewports.
- Screenshots reviewed: all three heroes (1440), NeuroCart overview / flow / features / decisions (1440), Ternak fallback artwork, mobile hero, mobile pager.

#### Remaining issues
- Canonical and `og:url` resolve against `siteUrl`, which falls back to `http://localhost:3000` until the production domain is set (pre-existing; Phase 7).
- No OG image for Ternak Creator (no approved visual); it uses a `summary` card.
- `AGENTS.md` changed outside Claude's edits: Next 16.5.1 `next dev` appended an "agent upgrade" block. Left as is for the owner to keep or revert.
- Ternak Creator has no visuals beyond typography; Dead-Pool relies on one screenshot of an offline site.
- Case studies have no "role" or "learnings" blocks until the owner answers the questions in `docs/CONTENT_INVENTORY.md`.
- Not tested: Safari, Firefox, real devices, screen reader, Lighthouse.

---

### Phase 5 — Remaining Homepage Sections — 2026-12-14
The four placeholders are replaced. Nothing committed. Hero, Selected Work and case study pages not redesigned (their files are unchanged except `case-study/parts.tsx`, which now re-exports the shared `MaskedWords`).

#### Sections (homepage order: Hero → Work → About → Journey → Stack → Contact)
| Section | Theme | Content |
|---|---|---|
| 03 About (`#about`) | canvas | Display statement "I learn by building." (last word on lime, as in the hero), lead paragraph, three short paragraphs, facts row (based in, studying, building, learning now). Oversized decorative "03" on desktop. No portrait. |
| 04 Journey (`#journey`) | white | "Built in public." Six numbered milestones: UNY IT (no date), NeuroCart (Mar 2026), Ternak Creator (Jul–Aug 2026), JavaScript fundamentals (Aug–Nov 2026), Dead-Pool (Oct 2026), Now. Each dated milestone shows its source ("My commits on the repository, …"); project milestones link to their case study. |
| 05 Stack (`#stack`) | dark | "Tools I’ve shipped with." Four "Used in projects" groups (Frontend; Blockchain & Web3; Backend & data; AI & tools), each with the projects it is evidenced in; then "Learning now" (React, Next.js, smart contract development), "Exploring" and "Coursework". No levels, no percentages. |
| 06 Contact (`#contact`) | black | "Let’s build something real." GitHub CTA (magnetic, mouse only), location + UTC+7. Email/LinkedIn rows render only when set in `site.ts`; none are set. No form. |
| Footer (global) | black | Section nav, Back to top (`#main`), copyright, verified social links. Also shown on case study pages. |

#### Files
- New: `src/content/profile.ts` (About, Journey, Stack data with source notes), `src/components/ui/MaskedWords.tsx`, `src/components/sections/SectionIntro.tsx`, `src/components/sections/about/About.tsx`, `src/components/sections/journey/Journey.tsx`, `src/components/sections/journey/JourneyLine.tsx` (client), `src/components/sections/stack/Stack.tsx`, `src/components/sections/contact/Contact.tsx`.
- Modified: `src/app/page.tsx` (placeholders replaced), `src/components/layout/Footer.tsx` (nav + back to top, 44px targets), `src/components/case-study/parts.tsx` (re-export), `docs/PROGRESS.md`, `docs/CONTENT_INVENTORY.md`.
- `AGENTS.md`: reviewed, not edited. Block 1 (`nextjs-agent-rules`, committed in Phase 1) is a useful instruction: read the bundled Next 16 docs before writing code. Block 2 (`nextjs-agent-upgrade`) is an automatic artifact appended by `next dev` on Next 16.5.1; the file itself says removing it only re-creates the change. Recommendation: commit it as is with the next commit, or set `experimental.agentUpgrade: false` if the owner does not want it (owner decision).

#### Motion and interaction
- Existing `InViewReveal` only: section eyebrow fade, display headings word-by-word, blocks rise once. One reveal per Journey item, so items appear as they are reached.
- New client island `JourneyLine`: a blue line grows down the timeline rail with native scroll (`useScroll`, scaleY). A static hairline is always rendered, so without JS or with reduced motion the rail is still there; with reduced motion the blue line is full length.
- Hover: stack items tint lime; links underline; arrows nudge (hover and focus). Magnetic only on the Contact GitHub button (existing `MagneticButton`, mouse only). Nothing appears only on hover.

#### Checks executed
- `npm run lint` exit 0 · `npm run typecheck` exit 0 · `npm run build` exit 0 (`/` static) · `npm audit` 0 · `npm audit --omit=dev` 0. No dependency changes.
- Browser QA (headless Chrome, production build) at 1440×900, 1024×768, 768×1024, 390×844, 320×640: section order correct, overflow-x 0, CLS 0, all reveals settled, no console errors or failed requests, heading order h1 → h2 → h3 → h4 without skips.
- Anchors: navbar Work/About/Journey/Stack/Contact and footer links land each section at 64px (header height); mobile menu Journey link works; Back to top focuses `#main` at scrollY ≈ 0.
- Keyboard: 1440 — all 12 stops from the last Work card to the footer visible, uncovered, ring visible, ≥44px. 390 — one stop (hero "Explore Work" after wrapping from the footer) measured covered at 900ms; re-measured after the smooth scroll finished: visible and uncovered (same smooth-scroll timing artifact as Phase 4).
- Reduced motion and JavaScript disabled (1440, 390): no hidden content, all four sections fully rendered, timeline hairline present.
- Contrast (computed in the browser): About muted 5.5:1, Journey muted 5.7:1, Journey links (blue) 5.8:1, Stack/Contact/footer muted 7.9:1, lime on black 15.6:1.
- Section heights at 390 wide: About 1582px, Journey 3269px, Stack 2037px (reduced from 2544 by flowing items inline on phones), Contact 724px.
- Regression: Selected Work sticky/list behaviour identical at all 13 Phase 3.1 viewports; hero screenshot after the entrance matches Phase 2; case study routes 200, unknown slug 404.
- Screenshots reviewed: all four sections at 1440 and 390, footer, hero.

#### Remaining issues
- Contact has GitHub only; email/LinkedIn missing (owner input). The section is honest but thin until then.
- Journey is long on phones (≈3.3k px for six items). Acceptable for an editorial timeline; could be tightened in Phase 6/7 if it reads slowly on a device.
- Navbar stays light over Stack/Contact (Phase 6).
- Stack and Contact are both black; separated by a hairline only. Phase 6 colour choreography may revisit.
- Other hackathons (Bittensor, Base, PAB INFINITE Top 10) are not in the Journey until confirmed.
- Not tested: Safari, Firefox, real devices, screen reader, Lighthouse.

### Phase 6 — Global Transitions & Navigation Experience — not implemented
Phase 6 stopped at its own git checkpoint gate (Phases 3–5 uncommitted) and no code was changed. Phase 7 started next on the owner's instruction. Consequences, verified in Phase 7:
- The navbar does not adapt to dark sections; it stays a light bar over Work, Stack and Contact. Readable (now opaque, see below), but it is the main Phase 6 deliverable and remains open.
- No new Hero → Work work was done; the Phase 2/3 curtain is unchanged.
- Back/Forward, mobile menu and cross-page anchors were tested in Phase 7 and work (below).

### Phase 7 — Final Quality Assurance & Production Readiness — 2026-12-14
Environment: Windows 11, Node 24.11.1, Next 16.5.1 production build (`next start -p 3123`), headless Chrome (stable) over CDP, axe-core from `node_modules`, Lighthouse 12 via `npx`. Not tested: Firefox, Safari, real devices, screen readers.

**Git:** last commit `6c8458a` (Phase 2). Phases 3–5 and 7 uncommitted; nothing unrelated to the portfolio in the tree except the auto-written `AGENTS.md` block. No temporary files in the repo (QA scripts live outside it). No commit made.

**Routes (production build):** `/` 200 · three case studies 200 · `/projects/unknown-project` 404 · `/projects/%E0%A4%A` 404 · `/nope` 404 · `/design-system` 200 noindex · `/robots.txt`, `/sitemap.xml`, `/opengraph-image`, `/icon.svg`, `/favicon.ico` 200.

**Browser QA (5 routes × 1440, 1280, 1024, 768, 390, 375, 320):** horizontal overflow 0, CLS 0, broken images 0, missing alt 0, `href="#"` 0, `target=_blank` without `noopener` 0, one h1 per page, no heading skips, no console errors or hydration errors, no element left hidden by reveal motion. Reduced motion: `motion-ok` off, 0 hidden. JavaScript disabled: 0 hidden elements on all four pages. History: home scrolled to Work → card → Back restores scrollY exactly (1548 → 1548), no unsettled reveals in view; Forward returns to the case study; pager "next" works; `/#about` from a case study lands at 64px. Mobile menu: opens, `aria-expanded` toggles, Escape closes and returns focus to the button, choosing a link closes it and lands on the section. Keyboard (home 1440 and 390, Dead-Pool 390): every stop visible, unobscured and with a focus ring. Sticky stack state identical to Phase 5 at all tested viewports.

**Fixed:**
| Issue | Evidence | Fix |
|---|---|---|
| Navbar muted links 4.42:1 over dark sections | axe `color-contrast`; header was `bg-surface/90` over black | Header background opaque (`Navbar.tsx`) |
| Blue card muted text 4.21:1 (comment claimed 4.8:1) | axe on `#0051ff` cards, small eyebrow text | `--fg-muted` in `[data-theme="blue"]` 80% → 88% white, 4.8:1 (`globals.css`) |
| Ternak Creator fallback artwork clipped at 320px (card caption) and 320/375px (case-study hero lost "VERIFY → STATUS") | screenshots | Removed `overflow-hidden` so the aspect ratio is a minimum (`ProjectCard.tsx`, `CaseStudyHero.tsx`) |
| Navbar GitHub link 20px tall | target-size check | `h-11` inline-flex (`Navbar.tsx`) |
| Decorative "03" flagged by axe/Lighthouse (aria-hidden, decorative) | Lighthouse a11y 96 desktop | Rendered via `::before` content (`About.tsx`) |
| No robots, sitemap, homepage canonical, Twitter card on home, social image, structured data | metadata audit | `robots.ts`, `sitemap.ts`, `opengraph-image.tsx`, home `metadata` + JSON-LD (`page.tsx`), `twitter` in `layout.tsx`, Ternak case study uses the site card |
| Canonical origin only from Vercel or localhost | `site.ts` | `SITE_URL` env var first; `robots.txt` disallows all while no production origin is set |

**Lighthouse 12 (production build, simulated throttling):**
| Page | Mobile P / A / BP / SEO | Desktop P / A / BP / SEO | Mobile LCP |
|---|---|---|---|
| `/` | 92 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 3.2 s |
| `/projects/ternak-creator` | 95 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 3.0 s |
| `/projects/neurocart`, `/projects/dead-pool` (before the SITE_URL run) | 94 / 100 / 100 / 69* | 100 / 100 / 100 / 69* | 3.1 s |
SEO 100 is with `SITE_URL` set to the test server. *Without it, SEO is 66–69 only because `robots.txt` intentionally disallows crawling. CLS 0 and TBT ≤ 70 ms everywhere.

**axe-core (WCAG 2.0–2.2 A/AA + best practice, 1440/1024/390/320):** 0 violations on all case studies and the 404. Homepage: one remaining flag at 320, the hero headline measured while scrolled away and faded by its parallax layer (not a real contrast state). Items axe marks "incomplete" (text over images or gradients) need manual review.

**SEO:** unique title, description and canonical per page; Open Graph and Twitter on every page; JSON-LD `WebSite` + `Person` on the homepage only; sitemap lists 4 URLs, no 404 or design-system route. Verified with `SITE_URL=http://localhost:3123`: `Allow: /`, sitemap and canonicals on that origin.

**Content:** repositories unchanged since Phase 4 (HEAD equals the verified commits); key claims re-checked in code; all 38 external links 200; Dead-Pool and Ternak live URLs still not shown. Details in `docs/CONTENT_INVENTORY.md` (Phase 7).

**Security:** `npm audit` and `npm audit --omit=dev` 0 vulnerabilities; no `.env` files; no secrets or keys in `src`, `docs`, `public`; the owner's email does not appear on the site; production browser source maps off (default); the only `dangerouslySetInnerHTML` uses are the static motion script and the JSON-LD (with `<` escaped).

**Remaining limitations:**
- Phase 6 not implemented (navbar theme adaptation).
- Mobile LCP 3.0–3.2 s in simulated throttling: the LCP element waits for the entrance animation (render delay ~2.7 s). Changing that means changing the Phase 2 hero entrance; left for the owner to decide.
- Production domain unknown; must be set before launch (`docs/DEPLOYMENT_CHECKLIST.md`).
- Contact has GitHub only; personal roles in team projects unconfirmed.
- Case-study OG images are WebP; some link-preview services may not render WebP.
- Not tested: Firefox, Safari, real devices, screen readers, real-user Core Web Vitals.

### Git checkpoint — 2026-12-14
`cfee707 chore: checkpoint portfolio phases 2-7` — 49 files (Phase 3–5 components, case studies, Phase 7 SEO files, docs, Next 16.5.1 lockfile, the `next dev` block in `AGENTS.md`). Checked before staging: no `.env`, keys or credentials; no temporary files. Working tree clean after the commit. Everything below is uncommitted on top of it, by instruction.

### Phase 6 — Global Transitions & Navigation Experience — 2026-12-14
**Navbar theme.** `src/components/layout/NavbarTheme.tsx` (client, renders nothing): one IntersectionObserver on a 1px band at the header's bottom edge watches `#main > section[data-theme]`, `footer[data-theme]` and the Hero curtain (`data-nav-theme="dark"`). The active region's existing `data-theme` is written to the header's own `data-theme`, so the existing token system recolours it; no second theme system, no scroll listener, no React re-render. The curtain wins only inside the Hero, so the navbar turns dark when the black curtain reaches it (~50% of hero scroll), not before. Rebuilt on viewport-height change and on route change. Header colours transition over `--duration-short` (motion-safe only).
**Active link.** `aria-current="true"` on the nav link of the section under the header, shown as full-contrast text plus an underline in the accent (blue on light, lime on dark), so not colour alone. Same in the mobile menu.
**Direct loads.** `NavThemeHint` — a one-line inline script at the top of dark or blue case-study heroes — sets the header theme during parsing, so Dead-Pool, Tera and NeuroCart do not paint a light header first. A CSS `:root:has()` version was tried first and removed: it raised mobile TBT from ~160 ms to ~380–510 ms (devtools throttling) because every DOM change re-evaluated the whole document.
**Mobile menu.** Lives inside the header, so it follows the header theme. Escape closes and returns focus to the button; choosing a link closes it and lands on the section; no scroll lock exists to leak.
**Hero → Work.** The curtain implementation was kept as is (scaleY only, 2px overlap). It now also drives the navbar.
**History.** Home scrolled into Work → card → Back: scrollY 1548 → 1548, navbar back to dark with Work current, 0 unsettled reveals in view; Forward and pager keep the right theme (blue NeuroCart, dark Dead-Pool); `/#about` and `/#work` from a case study land at 64px with the right theme and current link.

### Tera — project 04 — 2026-12-14
Repository audited at `0f97b9f` (docs, source, migrations, contract), contract checked on Sepolia (code present, source verified, 5 seal transactions), live site captured, `forge test` run (26 passed). Role from the owner: Backend Developer; contributed to the concept. Details and open questions in `docs/CONTENT_INVENTORY.md` (Tera).
- `src/content/projects.ts`: Tera record, featured rank 4 (order NeuroCart, Dead-Pool, Ternak Creator, Tera unchanged for the first three), live demo and repository links, cover image.
- `src/content/case-studies.ts`: `teraCaseStudy` (overview, 6-step seal/verify flow, 7 features with source links, stack, 4 decisions, limits, contribution, gallery).
- `src/content/types.ts`: optional `contribution` (owner's statements kept separate from what the commit history shows).
- `CaseStudySections.tsx`: `ContributionSection` (renders only when `contribution` exists, so other projects are unchanged). `CaseStudyHero.tsx`: "My role" fact and Tera dark hero. `ProjectCard.tsx`: Tera card on raised black, so the stack alternates blue, dark, light, dark.
- Assets: `public/projects/tera/cover.webp` (live landing page, labelled sample data), `verify.webp` (top of a real verification page only; the lower part shows the demo business's phone and email and was not captured).
- Not presented: planned features from the PRD (voice/LLM, access tokens, capital-readiness score, annual verification); no professional audit is claimed.
- Sticky stack with four cards: on at 1440, 1280, 1024 and 768×1024; off (list) at 390, 375, 320 — same rules as before.

### Hero LCP — 2026-12-14
Cause: the entrance ran from `HeroStage` with Motion after hydration, and the headline, eyebrow and support text were hidden until then. Fix: the same sequence and timings as CSS keyframes in `globals.css` (`[data-hero-stage]`, `--i` stagger slots set in `Hero.tsx`), starting at first paint under `html.motion-ok`. Reduced motion and no-JS show the final state; the 2.5s fallback timer still applies. A main-thread `top` variant was tried and dropped (no gain, CLS 0.001).

| Lighthouse 12, `/`, mobile | Before (`cfee707` hero) | After |
|---|---|---|
| devtools throttling (real 4× CPU, slow 4G) | LCP 5.9 / 6.0 / 6.0 s, perf 76 | LCP 1.7 / 1.7 / 1.8 s, perf 96–97 |
| simulated throttling (Lantern) | LCP 3.2–3.3 s, perf 93 | LCP 2.9–3.2 s, perf 93–95 |
Simulated mode barely moves because Lantern treats the JS bundles as LCP dependencies when the LCP paint follows their download in the unthrottled trace; the devtools run measures the real effect. Target ≤ 2.5 s is met in the devtools run only. Case studies are unchanged by this fix: mobile devtools LCP 4.6 s on Tera and Dead-Pool (their hero uses InViewReveal, which waits for hydration).

### Regression QA — 2026-12-14 (production build, headless Chrome)
- Routes: `/`, 4 case studies 200; `/projects/unknown-project` 404; sitemap lists 5 URLs.
- 6 routes × 7 viewports (1440, 1280, 1024, 768, 390, 375, 320): overflow 0, CLS 0, broken images 0, one h1, no heading skips, no console errors. Only hidden-at-that-width hero decorations (`display:none`) report opacity 0. The "preloaded but not used" warning on case studies appears only when the same tab revisits at a smaller width (cache), as in Phase 7.
- axe-core (WCAG 2.2 A/AA + best practice), 6 routes at 1440 and 390: 0 violations. Header colour contrast over Work, Stack and on the blue NeuroCart hero: 0 violations.
- Keyboard (home 1440/390, Tera 390): every stop visible, unobscured and with a focus ring. Reduced motion: no animation, 0 hidden. JavaScript disabled: 0 hidden on 5 pages.
- External links: all Tera links 200 (repository, live demo, 23 source links); earlier links unchanged.
- Lighthouse (simulated, no `SITE_URL`): `/` 94/100/100/69, Tera 94/100/100/69, Dead-Pool 94/100/100/69 mobile; 100/100/100/69 desktop. SEO 69 is only `robots.txt` blocking crawlers while no production URL is set (100 with `SITE_URL`, Phase 7).
- `npm run lint`, `typecheck`, `build` exit 0; `npm audit` and `--omit=dev` 0 vulnerabilities. No dependency added.
- Not tested: Firefox, Safari, real devices, screen readers.

**Remaining:** case-study mobile LCP (InViewReveal on the case-study hero); Journey and Stack do not mention Tera; Tera open questions (team credit, demo profile showing a phone and email on Tera's public page); React may log a dev-only warning for the inline `NavThemeHint` script during client navigation (production unaffected, not observed in production QA).

### Motion audit after Phase 6 / Tera / LCP — 2026-12-14
Owner reported that most animation had disappeared. Investigation:
- **Inventory, production build, 1440 / 768 / 390, checkpoint `cfee707` vs current:** identical. Hero kinetic entrance (masked words, highlight wipe, staggered eyebrow/support/CTA), Hero parallax, Hero→Work curtain, sticky-stack depth (scale + dim), Journey scroll line, and fade / word / rise reveals in Work, About, Journey, Stack and Contact all observed moving in both. Card image hover (`scale` 1 → 1.03) and magnetic CTA (`translateX(5px) translateY(2px)`) work. No animation code was removed by Phase 6, Tera or the LCP change; the only animation edit was moving the Hero entrance from Motion to CSS keyframes with the same timings.
- **Root cause found (pre-existing since Phase 2, `6c8458a`):** the pre-paint script removes `motion-ok` if the app has not hydrated within 2.5s, and nothing ever turned it back on. Reproduced on the dev server with slow 4G + 4× CPU: hydration at 8.7s, `motion-ok` removed at 2.9s, every scroll reveal on the page then appeared without animation for the whole visit. Production hydrated in 1.9s under the same throttle, but a slow phone or the dev server crosses 2.5s easily.
- **Fix:** the timer stays (content is never stuck hidden) but leaves `data-motion-fallback`. On hydration `resumeAfterLateHydration()` (`src/lib/motion/ready.ts`, called from `MotionProvider`) marks every reveal scope already on or above the screen `data-reveal-done`, then turns `motion-ok` back on in the same task, so nothing already seen is hidden or replayed and every section further down animates again. Reveal scopes: `InViewReveal` roots and the Hero stage (`data-reveal-scope`, with `suppressHydrationWarning` because the attribute can land before React hydrates that segment). Start-state CSS is now `.motion-ok [data-reveal-scope]:not([data-reveal-done]) [data-reveal=…]`. A `:not([data-reveal-done] *)` form was tried first and dropped.
- **Verified:** dev server, slow 4G + 4× CPU — fallback fires at 2.9s, hydration at 9.5s, motion resumes, About reveal animates 0 → 0.99, Hero not hidden again, 0 console errors, 0 `[data-reveal]` outside a scope. Frame captures (1440, 390, 320; homepage sections and the Tera case study) show the masked-word, fade and rise entrances in progress.
- **LCP / TBT:** Lighthouse devtools throttling on `/`: LCP 2.0–2.2s, CLS 0, TBT 390–400ms. A control build of the pre-task code measured at the same time gave LCP 1.8–2.2s and TBT 380–440ms, so the TBT level reflects machine load during this session (the owner's dev server was running), not this change. Earlier quiet-machine figure: LCP 1.7–1.8s, TBT 160–170ms.

### Work: stacking on every viewport, All Projects page — 2026-12-24
Uncommitted, awaiting owner review.
- **Stacking cards:** the sticky stack existed but was off below 768×720 and whenever a card did not fit (measured: a plain list at 1366×633, 1280×720 and all phones). `ProjectStack.tsx` now sticks a card taller than the viewport only once its bottom edge is on screen (`--card-height`, `100svh`), so stacking runs at every size with all links reachable. This replaces the `data-stack="off"` fallback. Scale and dim values are unchanged. Reduced motion and no-JS: plain list. Card spacing below 640px is slightly tighter.
- **Focus:** tabbing to an off-screen card link now scrolls to where that card starts to stick; the browser's own focus scroll left the link under the next card.
- **Explore All Projects:** `MagneticButton` under the stack, links to `/projects`.
- **`/projects`:** `src/app/projects/page.tsx` and `ProjectFilter.tsx` (client: filter state, fade transition, live status). It reuses `ProjectCard` with `layout="grid"`. Empty categories show a short message.
- **Data:** optional `filterCategory` on `Project` (omitted = "Other"); the displayed `category` labels are unchanged. Web3: NeuroCart, Dead-Pool, Tera. Web App: Ternak Creator. `getAllProjects()` (featured first) now drives static params, pager, numbering and sitemap, so a project without `featuredRank` also gets a complete case-study route.
- **Checks:** lint 0 errors (4 warnings, all in `.github/modernize`, not part of this change), typecheck and build pass. Headless Chrome, production build: stack at 12 viewports plus reduced motion, all 10 card links reachable, no overflow; 6 routes × 5 widths, no console errors or broken images; all filters at 3 widths, including rapid clicks; keyboard at 5 viewports; axe-core 0 violations on `/` and `/projects`.
- **Not tested:** real devices, Safari, Firefox, screen readers, Lighthouse.

### Services page `/jasa` — 2026-12-24
Not deployed.
- **New route:** `src/app/jasa/page.tsx` with its own metadata and `opengraph-image.tsx`; sections in `src/components/sections/jasa/`. Indonesian copy, `lang="id"` on each section. Reuses `HeroStage`, `InViewReveal`, `SectionIntro`, `MagneticButton`, `Button`, `Tag` and the existing tokens. No dependency added.
- **Content:** `src/content/jasa.ts` holds demo links, packages, steps and FAQ. An empty demo `href` shows "Segera"; since 2026-12-25 both link to live demos (Yoan Avilla, Pandunata Ashidiqi) with real screenshots in `public/jasa/`. Three packages: Basic Rp400.000, Standar Rp600.000 (labelled "Rekomendasiku", the owner's recommendation, not a sales claim), Pro Rp900.000. Stacked below 1024px, three columns from there.
- **Production URL:** `.env.production` (committed, public value) sets `SITE_URL=https://portofolio.irhamchandra99.workers.dev`, so canonical, Open Graph and sitemap URLs are correct and `robots.txt` allows crawling. A `SITE_URL` in the host environment wins.
- **WhatsApp:** number and `whatsappLink()` live in `src/content/site.ts`. Below 768px a fixed bar is always visible; a style scoped to the page reserves its height below the footer.
- **Homepage:** WhatsApp and Instagram rows in Contact, nothing else. `/jasa` is in the sitemap but not linked from the homepage or navigation.
- **Checks:** lint 0 errors (4 existing warnings in `.github/modernize`), typecheck and build pass. Headless Chrome on the production build at 320, 375, 768, 1024, 1440 and 375 with reduced motion: no overflow, no hidden content, no console errors, axe-core 0 violations; the bar does not cover the footer.
- **Not tested:** real devices, Safari, Firefox, screen readers, Lighthouse, opening the chat in WhatsApp.

### Hero: ID card and ticker — 2027-01-01
Branch `id-card`, committed, not pushed or deployed. Awaiting owner review.
- **ID card** (`src/components/sections/hero/IdCard.tsx`): hangs from behind the navbar on the right from 1024px; below that it sits centred under the headline on a short strap. Front: portrait, name, decorative barcode. Back: study, location, GitHub / Instagram / WhatsApp from `src/content/site.ts`. Drop, swing and idle sway are CSS keyframes. Drag and flip are pointer events plus `useSpring`: the loaded `domAnimation` has no drag feature, and `domMax` was not added for it.
- **Ticker** (`HeroMarquee.tsx`): CSS keyframes, 30s per loop, pauses on hover, read once by screen readers.
- **Hero changes:** the headline is trimmed slightly only around 1024px (136px to 126px at 1024) so the card clears it. At 1024 the card is 216px wide, below the 260px target, because of the same space limit. `HeroStage` sets `data-offscreen` when the hero leaves the screen, which pauses both loops.
- **Photo:** `public/profile/irham.jpg`, supplied by the owner (renamed from `.JPG`; the extension case matters on Linux hosts). No GPS tag in its EXIF data. Shown through `next/image`.
- **Accessibility:** a labelled flip button appears on keyboard focus; the hidden face is `inert`. Reduced motion: no drag, instant flip, no ticker movement.
- **Checks:** production build, ESLint on `src` and typecheck pass. `npm run lint` over the whole folder reports errors from generated `.open-next` output, which ESLint does not ignore; not changed here. Headless Chrome at 320, 375, 768, 1024, 1366, 1440 and 1920: no horizontal overflow, no overlap with headline or buttons, no console messages. Mouse drag, touch drag, tap, link click, vertical swipe over the card, keyboard, reduced motion, and scroll to Work and back all exercised.
- **Not tested:** real devices, Safari, Firefox, screen readers, Lighthouse, axe-core.

### Hero revision: lanyard physics, card size, first-screen fit — 2027-01-01
Branch `id-card`, committed, not pushed or deployed. Replaces the card layout, tilt and keyframe drop described above.
- **Physics** (`src/components/sections/hero/lanyard.ts`, no React or DOM): two Verlet ribbons (12 points each, 8 below 1024px) in a V, joined at the clip; the card is a rigid rod with its own rotation. Fixed 1/120s step, drawn through refs. All tuning numbers (gravity, drag, bounce, strap length, stretch limit, nudge) are in `LANYARD` at the top of the file. The loop stops when calm, off screen, or in a hidden tab; a light CSS sway runs while calm. Reduced motion: resting pose only.
- **Layout from 1024px:** navbar, hero and ticker fit in 100svh. Card 270x454px at 1520x735, upright, centred at 72% of the width (further right when the headline needs the room), scaled with the screen height. Explore Work and GitHub moved left beside the supporting text. Sizes are CSS variables on `[data-hero-home]` in `globals.css`.
- **Layering:** the strap starts at the top edge of the screen in front of the navbar, so the card layer is above the navbar and the curtain. `CardLayer` in `HeroStage.tsx` clips it along the curtain's edge, so the hand-off to Work is unchanged.
- **Photo:** 3:4 frame showing 55% of the photo's width, the widest crop that keeps the person centred; they stand in the left third of the original.
- **Ticker:** -1.5 degrees, visible from first paint.
- **Checks:** build, typecheck, ESLint on `src` pass. Headless Chrome, production build, 9 viewports: no overflow, ticker fully visible on laptops (bottom edge 4-5px above the fold), no console messages. Opening at 60fps (also with 4x CPU throttling); one 83ms frame in a cold browser. Strap stretch at most 6%. Drag up, down and sideways, throw, flip while swinging, resize, hidden tab, touch, keyboard, reduced motion, no JavaScript, and the Work transition exercised.
- **Not tested:** real devices, Safari, Firefox, 144Hz screens, screen readers, Lighthouse, axe-core.

### Hero frame and blue surround — 2027-01-01
Branch `id-card`, committed, not pushed or deployed.
- **Panel** (`[data-hero-panel]`): white, 1px line, radius 32px (20px below 768px), 24px from the screen sides (12px on phones), 12px under the navbar. Inner padding 40px (20px on phones); on short laptops only the top padding shrinks, to 16px at 650px height. The headline size changed only near 1024px (126px to 121px).
- **Surround:** blue 8% tint plus 64px grid, and a 5% grid inside the panel that fades behind the headline. Both are CSS backgrounds scoped to `[data-hero-home]`, so no extra elements exist for assistive tech or the pointer, and `/jasa` is not affected.
- **Layering:** the panel does not clip and is not positioned, so the card stays in front of it and uncut while falling, dragged or swinging. Only the ticker's wrapper clips, along the panel's bottom corners. The curtain still covers the full hero width.
- **Checks:** build, typecheck, ESLint on `src` pass. Headless Chrome, 9 viewports: no overflow, panel and ticker above the fold on laptops, no console messages; drag over the panel edge, touch, and the Work transition and back exercised.
- **Not tested:** real devices, Safari, Firefox, Lighthouse, axe-core.
