# Portfolio Studio

The dedicated space for **award-level personal portfolios, engineering project showcases, and case-study layouts**, governed by [.agents/skills/irfan-website-builder/SKILL.md](../.agents/skills/irfan-website-builder/SKILL.md).

## Standard Stack (Full vs. Lite)
- **Full Build**: Next.js (App Router) + TypeScript + Tailwind CSS v4 (3-tier tokens) + React Three Fiber (`three`, `@react-three/drei`) + Lenis + Motion + GSAP ScrollTrigger + MDX (`@next/mdx`) + Resend/zod + Playwright/axe → **Vercel** (default) or **Netlify**.
- **Lite Build**: Same stack *minus* `three` / React Three Fiber, using a 2D canvas or CSS signature moment (animated contour backdrop, progressive path draw, reactive halftone field, or scroll pixel dissolve).

## Default 5-Section Blueprint
1. **Hero** — Display name (`~96px` at `1440px` frame), positioning line using a proof-driven formula, role/meta rows + Download CV, 1–2 corner-bracketed info panels, primary CTA above the fold, and **one** signature moment.
2. **About / Stats** — Dark surface band (`--surface-black`): masthead with accent full stop, concise intro, stat plate with tight `-0.08em` figures.
3. **Work / Timeline** — Alternating large & small image plates, parallax depth layers, sibling dimming (`0.3` opacity) on hover, each linking to `/work/[slug]` with one headline metric.
4. **Featured Story / Proof** — Return to light ground: full-bleed portrait or build photo, concise story, CTA.
5. **Contact / Footer** — Accent edge framing a dark panel, Resend contact form + `mailto:` fallback, Download CV, socials, legal row.

## Engineering Case Studies (`/work/[slug]`)
Every project lives in `src/content/site.ts` + `src/content/work/<slug>.mdx` with 5 fixed headings:
1. `## The problem`
2. `## My role`
3. `## Process`
4. `## Result` (real numbers first, then demo)
5. `## Built with`

Available MDX engineering blocks: `<ModelViewer />` (click-to-load Draco GLB with explode slider), `<Specs />`, `<DemoVideo />` (with poster + `.vtt` captions), `<LiveEmbed />`, and `<BeforeAfter />` (prototype vs. final slider).

## 3-Release Ship Plan
| Release | Scope | Exit Gate |
| :--- | :--- | :--- |
| **v1 — Static** | `site.ts`, all sections, MDX case studies, Resend form, SEO (`sitemap`, `robots`, `opengraph-image`, Person JSON-LD), analytics, 404/error pages | Live on Vercel/Netlify; Playwright + axe pass across 6 widths + landscape phone |
| **v2 — Motion** | Lenis + GSAP ticker bridge, Motion `Reveal`/`SplitText`, GSAP `StackLayer`/`Parallax` | Reduced motion verified; smooth at 4x CPU throttle |
| **v3 — Signature** | WebGL or 2D canvas hero, honest prewarmed loader, mobile/tablet/desktop device tiers | CWV targets (`LCP < 2.5s`, `CLS < 0.1`, `INP < 200ms`, JS `<= 200 KB`) still met |

## Asset Targets
- **Photos**: WebP/AVIF via `next/image` (hero `<= 300 KB`, others `<= 150 KB`)
- **CAD / 3D GLB**: Draco + WebP optimized (`<= 2 MB` hero, `<= 5 MB` viewer, `<= 200k` tris) + poster (`<= 150 KB`)
- **Demo Video**: H.264 MP4 `1920px` 30fps (`<= 8 MB/min`) + poster + `.vtt` captions
- **CV**: Embedded-font PDF (`<= 1 MB`)

Open `index.html` via the studio preview server (`http://localhost:8080/portfolio-studio/`).
