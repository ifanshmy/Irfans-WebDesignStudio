# Human-Computer Interaction (HCI), Accessibility & QA Knowledge Base

> Read before designing navigation, forms, animations, interactive controls, or running pre-ship audits.

## Foundational UX Laws
- **Fitts's Law**: Keep touch targets >= `44x44px` (`36px+` dense desktop).
- **Hick's Law**: Limit primary navigation to `4–6` clear items; keep one unmistakable primary CTA visible above the fold.
- **Jakob's Law**: Keep core conventions predictable (logo links home, `Escape` closes menus/modals, visible underlined or distinct links).
- **Miller's Law / Chunking**: Group related controls into chunks of `3–5` items with clear visual separation.
- **Aesthetic-Usability Effect**: Art direction elevates trust—never sacrifice legibility, keyboard access, or failure feedback for spectacle.

## Accessibility & Interaction Standards (`irfan-website-builder`)
- **Semantic Structure**: Exactly one `<h1>` per page; each major band is a `<section>` with an `<h2>`.
- **Motion & Reduced Motion**:
  - Honor `prefers-reduced-motion: reduce` across Lenis, Motion (`useReducedMotion`), GSAP (`gsap.matchMedia`), and WebGL (play entrance once, then freeze / `frameloop="demand"`).
  - Never animate the same element with both Motion and GSAP.
- **Screen-Reader Hygiene**:
  - Any `SplitText` animation renders a clean `<span class="sr-only">{text}</span>` alongside `aria-hidden` animated word/letter spans.
  - All decorative WebGL/2D canvases carry `aria-hidden="true"`.
- **Dialogs & Mobile Menus**:
  - Full-screen mobile menu uses `role="dialog" aria-modal="true"`, moves focus to the close button on open, closes on `Escape`, and calls `lenis.stop()` to lock background scroll while open.
- **On-Demand Heavy Media**:
  - Only **one** live WebGL canvas at a time. On case-study pages, 3D CAD viewers (`ModelViewer`) render a static poster until clicked—never auto-mount WebGL on page load.
  - Every failed asset/model load displays a clear `role="alert"` fallback message, never a silent blank box.
  - Demo videos include `preload="none"`, a poster frame, and `.vtt` captions when speech is present.
- **Forms**:
  - Server-validated (`zod`), honeypot field for spam, inline `role="status" aria-live="polite"` feedback, plus a visible `mailto:` fallback link.

## Responsive & Automated Verification Matrix
- **Tested widths**: `375`, `768`, `1024`, `1280`, `1440`, `1920` px — **zero horizontal overflow**.
- **Landscape phone check**: `844x390` (`max-height: 500px` `short:` variant) — primary CTA stays visible.
- **Automated Gate**: Playwright + `@axe-core/playwright` (`wcag2a`, `wcag2aa`) across `/`, every `/work/[slug]`, and the `404` page, saving full-page screenshots for art-director self-review.
- **External UX Audit Scope**: If `ui-ux-pro-max` is available, run focused UX/a11y/performance queries only—never override studio art direction, palette, or typography.

## Performance Budgets (Core Web Vitals)
- **LCP**: `< 2.5s` | **CLS**: `< 0.1` | **INP**: `< 200ms`
- **Lighthouse Performance**: `>= 90` desktop, `>= 85` mobile
- **First-load JS**: `<= 200 KB` transferred (excluding lazily loaded 3D chunks)
- **Off-screen pause**: Pause every WebGL (`frameloop={visible ? "always" : "never"}`) and canvas loop via `IntersectionObserver` when scrolled out of view or tab-hidden.

## References
- [Laws of UX](https://lawsofux.com/)
- [Nielsen Norman Group — 10 Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/)
- [MDN — prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)
- [WCAG 2.1 Quick Reference](https://www.w3.org/WAI/WCAG21/quickref/)
