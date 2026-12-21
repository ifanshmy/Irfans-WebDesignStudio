# Proven Techniques

> Tricks and CSS/HTML/JS/Next.js patterns that work reliably across our builds. Only add verified patterns.

## Layout & Responsive Geometry
- **1440px Design-Pixel Scaling (`irfan-website-builder`)**:
  - Hero & nav: root-scaled `rem` (`html { font-size: 16px }`, `@media (max-width: 1440px) { html { font-size: 1.111111vw } }`, `@media (max-width: 1279px) { html { font-size: 16px } }`).
  - Content sections: apply `container-type: inline-size` (`@container`) and convert design pixels with `px(v) = ((v / 1440) * 100).toFixed(4) + "cqw"`, floored for readability with `max(px(v), var(--type-min, 0px))` (`--type-min: 13px` below `1024px`).
  - Landscape phone variant: `@custom-variant short (@media (max-height: 500px));` to tighten hero vertical spacing on rotated phones.
- **Fluid Display Type without Breakpoint Jumps**: `font-size: clamp(2.25rem, 5vw + 0.5rem, 4.75rem);`.
- **Zero-Overflow Responsive Grids**: `grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));`.
- **Crisp 1px Grid Dividers without Double Borders**: `background: var(--rule); gap: 1px;` on the grid container with cell backgrounds set to `var(--bg)`.
- **Sticky Stack Safety**: Ancestors of `position: sticky` sections must use `overflow-x: clip`, **never** `overflow: hidden`. Transform the inner wrapper (`[data-inner]`), never the sticky container itself.

## Motion Architecture (One Unified Clock)
- **Next.js Production Stack**: Register Lenis on `gsap.ticker` (`autoRaf: false`, `gsap.ticker.lagSmoothing(0)`), bridge `lenis.on("scroll", ScrollTrigger.update)`, and keep Motion (`motion/react`) for one-off triggers (`Reveal`, `SplitText`) while GSAP handles scroll-scrubbed effects (`StackLayer`, `Parallax`).
- **Named Spring Presets** (consistent feel everywhere):
  - `reveal`: stiffness `90`, damping `26` (headlines, blocks)
  - `item`: stiffness `170`, damping `24` (list items, menu)
  - `figure`: stiffness `200`, damping `24` (stat numbers)
  - `copy`: stiffness `150`, damping `24` (body text)
  - `veil`: stiffness `70`, damping `24` (loader fade)
  - `settle`: stiffness `32`, damping `26` (slow dim)
- **Parallax Layer Depth**: Nearer layers travel further (`copy ~110px`, `side image ~60px`, `main image ~20px` in design px), centered symmetrically (`fromTo({ y: travel }, { y: -travel })`).
- **Single-File Gallery Motion Engine** (`irfan-website-builder` Appendix A): For zero-build `designs/*/index.html` demos that need spring physics or Lenis/Three.js, use a pinned `<script type="importmap">` + lightweight single-RAF `ticker`, `Spring` integrator (1ms substeps, 64ms frame cap), and `progress(el, start, end)` scroll reader guarded by `IntersectionObserver`.

## Signature Craft Details
- **Corner Brackets**: One minimal SVG path rotated 4 ways (`0° / 90° / 180° / 270°`) to frame info panels without heavy boxed borders.
- **Chamfered Button**: SVG frame with `preserveAspectRatio="none"` + `vector-effect="non-scaling-stroke"` + left-to-right accent flood (`250ms`, `cubic-bezier(0.33, 0, 0, 1)`).
- **Masthead Accent Full Stop**: End bold display headings with a contrasting accent period (`.`).
- **Sibling Hover Dimming**: In work lists/timelines, hovering one project plate dims sibling plates to `0.3` opacity (`150ms`, `cubic-bezier(0.2, 0, 0, 1)`).
- **Balanced Typography & Tabular Figures**: `text-wrap: balance;` on headings, `text-wrap: pretty;` on paragraphs, and `font-variant-numeric: tabular-nums;` on counters/dates/tables.

## Signature Moment Patterns (Pick ONE per Site)
1. **Depth-parallax portrait + cursor relight** (WebGL shader with depth + normal maps)
2. **Cursor-trail liquid reveal** (capsule-distance pointer trail uniform array + noise-warped mask)
3. **Animated contour backdrop** (GLSL `fract()`/`fwidth()` contours, or 2D canvas marching squares for Lite builds)
4. **Progressive path draw** (distance-revealed canvas path slowing through curves with glowing head)
5. **Reactive halftone field** (offscreen dot bake, redraw only lit dots per frame)
6. **Chequered / pixel dissolve** (deterministic per-cell hash scrubbed by scroll between light/dark sections)

> **WebGL Safeguards**: Prewarm textures/shaders before lifting loader; cap DPR by device tier (`mobile: 1`, `tablet: 1.25`, `desktop: 1.5`); pause `frameloop` off-screen; provide a static image fallback if WebGL fails.

## Interactive UX
- **Zero-Dependency Clipboard Copy**: `navigator.clipboard.writeText(text)` with brief label confirmation.
- **Native `<dialog>` Modals**: Built-in `Esc` handling, `::backdrop`, and focus restoration.
- **Plain Server Data Modules**: Never put `"use client"` on `src/content/site.ts` or `src/lib/geometry.ts` so Server Components receive real values instead of client references.
