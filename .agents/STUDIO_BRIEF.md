# WebDesignStudio — Studio Brief

## What This Studio Is
**WebDesignStudio** is Irfan's version-controlled personal library of website design preferences, visual styles, reusable prompts, UI/UX research, live HTML explorations, and production cinematic portfolio blueprints.

Instead of losing inspiration across browser bookmarks or settling for generic AI-generated layouts, this repository codifies personal aesthetic taste and engineering-grade frontend architecture into a Git-backed studio that AI agents follow consistently.

## Goals
1. **Capture Taste Precisely**: Store visual references (`knowledge/style-references/`), distilled notes, 3-tier color tokens, typography pairings, and reusable prompts (`designs/*/prompt.md`).
2. **Build a Living Gallery**: Showcase finished style explorations in `dashboard/` with color swatches, descriptions, live previews, and one-click prompt copying.
3. **Ship Award-Level Portfolios & Engineering Showcases**: Pair style exploration with `.agents/skills/irfan-website-builder/SKILL.md` (Awwwards / FWA standard) where engineering case studies, CAD/GLB 3D models, specs tables, demo videos, and prototype-vs-final sliders are first-class content.
4. **Compound Design Knowledge**: Record proven patterns (`knowledge/techniques.md`), untested experiments (`knowledge/ideas-not-proven.md`), and external dissections (`studies/`).

---

## Irfan's Personal Taste Profile
> Derived from `irfan-website-builder` (source: `ifanshmy/my-skills`). Agents must read and honor this profile on every design and build.

- **Quality Bar & Positioning**: Awwwards / FWA standard — one art-directed page, one memorable hero signature moment, one disciplined motion system, and production-grade performance & accessibility. Tuned for engineers, builders, and makers.
- **Working Order**: **Design and assets first, code second, polish last.** Ship in 3 releases (`v1 Static` → `v2 Motion` → `v3 Signature`) so a clean live site is never blocked by heavy effects.
- **Color Leanings**:
  - Restrained 4-role palette: **one ground**, **one ink**, **one accent**, plus **one dark surface** that contrasting sections switch to cleanly (via pixel dissolve, hard cut, or accent border).
  - Accent used sparingly (eyebrows, primary CTAs, one focal word, or a contrasting full stop after mastheads).
  - Strict 3-tier token architecture: raw hex literals only in Tier 1, semantic roles in Tier 2, theme utilities in Tier 3.
- **Typography Likes**:
  - **Max 2 font families**: a bold, uppercase **display face** (tight line-height `0.9–0.95`, stat figures at `-0.08em` tracking) for names, mastheads, and metrics + a clean **text face** for conversational copy and UI.
  - Clear structural details: corner brackets (single SVG path rotated 4 ways), chamfered buttons with left-to-right accent flood, mastheads ending in an accent full stop.
- **Motion & Interaction Style**:
  - **One signature moment only** (WebGL hero via React Three Fiber in Full builds, or lightweight 2D canvas/CSS signature in Lite builds).
  - **One unified motion clock**: Lenis smooth scroll driven by GSAP's ticker; Motion (`motion/react`) for one-off reveals/hovers/menus; GSAP ScrollTrigger for scroll-scrubbed parallax and sticky receding stacks (`StackLayer`). Named spring presets only; hover dimming of sibling work items to `0.3` opacity; `prefers-reduced-motion` honored everywhere.
- **Copywriting Style**:
  - Direct, concrete, proof-driven formulas (*what you build + for whom/where + proof/numbers*).
  - **Banned phrases**: *"passionate"*, *"innovative solutions"*, *"cutting-edge"*, *"leveraging"*, *"seamless"*, *"Hi, I'm X 👋"*, *"Welcome to my portfolio"*, *"I love turning ideas into reality"*.
- **Hard Avoid List (Never looks AI-made or templated)**:
  - Purple-to-blue or rainbow gradients; neon glows everywhere
  - Emoji used as icons; mixed icon sets
  - Generic glassmorphism cards; drop shadows on everything
  - Three identical feature cards in a row; unjustified bento grids
  - Everything center-aligned; uniform spacing with no rhythm
  - Stock photos of laptops/handshakes; AI-generated user portraits
  - More than one accent color; more than two font families
  - Animated gradient blobs as the hero signature moment
  - *"Scroll to explore"* with no visual reason to scroll
- **Languages & Deployment Preferences**:
  - English (`en`) or bilingual English + Bahasa Melayu (`en` + `ms` via `next-intl`).
  - Default production stack: Next.js (App Router) + TypeScript + Tailwind v4 + R3F + Lenis + Motion + GSAP + MDX + Resend/zod + Playwright/axe.
  - Hosting: GitHub → **Vercel** (default) or **Netlify**, cookie-free analytics (Vercel Analytics + Speed Insights, or Plausible).
- **Benchmark References (Study principles — pacing, restraint, type scale; never copy layouts or assets)**:
  - `bruno-simon.com` — explorable 3D interactive world
  - `lusion.co` — studio-grade WebGL art direction
  - `activetheory.net` — craft, pacing, and WebGL polish
  - `igloo.inc` — scroll-driven 3D storytelling
  - Awwwards & FWA portfolio collections filtered by WebGL, shader, and scroll craft
