# Design Concept & Motion Direction
**Art direction:** Light Minimalist × Professional Editorial × High Motion × Mixed Contrast

## 1. Brand DNA
Bold clarity, highly legible typography, intentional negative space, precise interactive details. No overused glassmorphism, uncontrolled gradients, neon cyberpunk, floating 3D clutter or generic template look.

## 2. Color tokens (fixed identity)
| Token | Value | Use |
|---|---|---|
| `--color-lime` | `rgb(140, 255, 0)` / `#8CFF00` | interaction accents, filled CTAs, small hero highlight |
| `--color-blue` | `rgb(0, 81, 255)` / `#0051FF` | links, active indicators, selective display emphasis |
| `--color-black` | `#090909` | text, dark section backgrounds |
| `--color-white` | `#FFFFFF` | primary surfaces |
| `--color-offwhite` | `#FAFAF8` | suggested page canvas |
| `--color-muted` | `#666666` | supporting text, verify contrast |

Suggested composition: ~65% white/off-white, 23% black, 8% blue, 4% lime as a *visual balance guide*, not pixel arithmetic. White/offwhite dominant. Blue and lime should rarely compete for attention in the same small element. Lime as text on white fails readable small-text contrast: use black text ON lime.

## 3. Light-dark pacing
| Section | Theme | Motion role |
|---|---|---|
| Hero | off-white | typography reveal / visual calm |
| Selected Work | near-black | signature cinematic transition and rich project images |
| About | white | slower editorial image + text reveal |
| Journey | off-white/light gray | guided progress timeline |
| Stack | near-black | compact interaction and technical credibility |
| Contact | **black proposed** (blue experimental alternative) | strong kinetic closing CTA |

Use 2–3 substantial theme transitions instead of abrupt strobing or constant full-screen wipes.

## 4. Typography
- Large, uncompromising display hierarchy; elegant black type on offwhite.
- Candidate families: Geist, Inter; select after visual prototyping and font license check.
- Hero is **Typography Dominant A**, not portrait-first and not 3D hero.
- Mobile uses reduced display scale while retaining line rhythm and hierarchy.
- Avoid full uppercase for long text. Make paragraphs readable, not cinematic obstacles.

## 5. Homepage layouts and interaction choreography
### Hero / 01
Minimal header, status/identity eyebrow, 2–3 line oversized headline: “BUILDING FOR THE WEB. EXPLORING WEB3.” Supporting description, Explore Work + GitHub CTAs, scroll cue. On arrival: masked line reveals / stagger, then secondary text. On scroll: subtle headline displacement and reveal toward Work; no infinite looping text.

### Selected Work / 02
Dark showcase with spacious editorial project visuals, authentic screenshots/mockups. **Proposed** sticky stack of *three* most credible projects, smaller remaining grid. On enter: background dark curtain/reveal; each card scales slightly, next layers above. Hover: gentle preview image zoom and View Case Study affordance; keyboard focus matches intent. Never implement a pinned experience that hijacks scroll or blocks navigation.

### About / 03
Return to light; cinematic but calm masked section reveal, short personal copy, portrait placeholder only if a real portrait is available. Optional cropped object/image parallax, modest amplitude.

### Journey / 04
Light timeline with scroll-driven line and active item emphasis. Entries for hackathons and Top 10. Motion conveys chronological progression, not a fake list of professional jobs.

### Stack / 05
Black/dark with restrained icon grid or chips, labels grouped by experience. Hover/tap/focus effects, no spinning icons or pseudo-progress bars.

### Contact / 06
Recommended black finale with lime magnetic CTA and oversized kinetic headline. Verified actionable links. If blue-background alternative chosen, ensure readable white content and accessibility.

## 6. Page transitions (hybrid)
Clicking a project should feel connected to its detail hero; prefer shared image or view transitions only when implementation is robust across browsers and navigation types. Use graceful nonanimated fallback. Provide Back to Work, preserve/restore scroll when practical. Do not make user wait through theatrical loading interstitials.

## 7. Motion principles
- **High motion, low visual noise.** High-quality signature moments separated by calm reading areas.
- Primary engine: Motion for React (`motion/react`). CSS for simple states. GSAP ScrollTrigger only if a specific scene needs capabilities not suitably served by Motion and the dependency cost is justified.
- Timing guideline (prototype, tune visually): micro 140–260ms; reveals 450–850ms; full transitions 500–900ms. Use spring for input-responsive interactions.
- Animate transform/opacity preferentially; avoid animating layout-heavy properties each frame.
- Magnetic button is selective and clamped; disable for touch / coarse pointer and reduce motion.
- Scroll effects must remain reversible and support fast scrolling.
- No forced smooth-scrolling library unless demonstrably needed. Respect browser behavior.
- `prefers-reduced-motion` and keyboard focus mandatory.

## 8. Source assets policy
Claude Code may research icons, SVG, fonts, photos, screenshots, animation patterns, UI libraries and components. Prioritize authentic project preview images and trustworthy vendor libraries. Sources worth evaluating: Lucide, Iconify, SVG Repo, Motion, React Bits, shadcn/ui, GSAP, UI UX Pro Max. These are **candidates, not required installs**. Verify licenses, attribution, compatibility, bundle size and maintenance. No unsourced third-party imagery, no unverified project product screenshots, no fake demo URLs. If assets cannot be found, generate clean original CSS/SVG graphics as placeholders clearly labeled.

## 9. Visual QA checklist
- Home fold communicates developer identity in 5 seconds.
- Lime/blue accents intentional and repeat consistently.
- Work section gets strongest storytelling investment.
- No distracting animation during text reading.
- Focus states and touch interactions make sense.
- Inspect desktop, tablet, narrow phone, reduced-motion mode, long content, and slow network.
