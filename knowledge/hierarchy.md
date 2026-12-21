# Visual Hierarchy, Typography & Copy Knowledge Base

> Read before defining type scales, spacing systems, section layouts, or writing copy.

## Font Discipline (`irfan-website-builder`)
- **Max 2 font families per site**:
  1. **Display face**: Bold, uppercase, tight line-height (`0.9–0.95`) for names, mastheads, and big metrics. Use tight negative tracking (`-0.08em`) on stat figures.
  2. **Text face**: Clean, legible grotesque/sans or editorial serif for body copy, labels, and UI controls.
- Load fonts through `next/font` in Next.js projects (zero layout shift), or pinned Google Fonts + system fallbacks in single-file gallery demos.

## The 4 Levers of Hierarchy
Establish contrast using **size**, **weight**, **color/contrast**, and **whitespace**—ideally changing 2 levers together rather than cranking all 4 at once.

1. **Impact / Hero (`--text-impact`)**: `~6rem` (`96px` at `1440px` frame) or `clamp(2.5rem, 6vw, 6rem)`, line-height `0.92–0.98`, tight negative tracking.
2. **Display / Section H2 (`--text-display`)**: `~3.25rem` (`52px`), line-height `0.95–1.1`.
3. **Body Copy (`--text-lead` / `--text-body`)**: `1rem`–`1.125rem`, line-height `1.55–1.7`, measure capped at **`55–72ch`** (`max-width: 60ch–72ch`).
4. **Eyebrows & Metadata (`--text-eyebrow`)**: `0.75rem`, uppercase, generous tracking (`+0.06em` to `+0.1em`), accent or muted ink.

## Spacing & Rhythm
- Tight internal pairing (label + value): `4px–8px`
- Component padding: `12px–24px`
- Column gaps & card gutters: `20px–32px`
- Section separation: `64px–120px` (outer whitespace must always exceed inner spacing)
- **One clear focal point per viewport**, with the primary CTA visible above the fold without scrolling.
- Never put `overflow-hidden` on a tight display text reveal wrapper—tight line-heights (`0.9–0.95`) clip descenders.

## Copywriting Formulas (Hero Positioning)
The hero line must state **what you build**, **for whom or where**, and **with what proof**:
- `"I build [what] for [who / where]."` — *I build robots and sensors for farms that can't afford downtime.*
- `"[Role] turning [input] into [output]."` — *Mechanical engineer turning CAD into working prototypes in days.*
- `"[Number] [things] built, [proof]."` — *12 machines built, 3 in production.*

### Banned Copy Phrases
Never use: *"passionate"*, *"innovative solutions"*, *"cutting-edge"*, *"leveraging"*, *"seamless"*, *"Hi, I'm X 👋"*, *"Welcome to my portfolio"*, *"I love turning ideas into reality"*. Every claim needs a **number**, a **name**, or a **real build photo/demo**.

## No AI-Looking Design Avoid List
Audit every screen before finishing—reject immediately if you see:
- Purple-to-blue or rainbow gradients; neon glows used everywhere
- Emoji used as icons; mixed icon sets
- Generic glassmorphism cards; drop shadows on everything
- Three identical feature cards in a row; bento grids with no structural reason
- Everything center-aligned; uniform spacing with no visual rhythm
- Stock photos of laptops or handshakes; AI-generated portraits of the user
- More than one accent color; more than two font families
- Animated gradient blobs as the hero signature moment
- *"Scroll to explore"* with no visual reason to scroll

## References
- [Butterick's Practical Typography](https://practicaltypography.com/)
- [Utopia — Fluid Type & Space Calculators](https://utopia.fyi/)
- [MDN — CSS Grid Layout](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout)
