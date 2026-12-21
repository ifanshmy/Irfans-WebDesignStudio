# Color Knowledge Base

> Read before choosing any palette or writing CSS color tokens.

## Core Rules
- **4-Role Studio Palette**: One **ground**, one **ink**, one **accent**, plus one **dark surface** (`--surface-black`) that contrasting sections can switch to cleanly.
- **60 / 30 / 10 Balance**:
  - **60%** dominant canvas (`--background` / `--bg`)
  - **30%** secondary surfaces, dark bands, dividers (`--surface`, `--surface-black`, `--border-muted`)
  - **10%** primary ink & focal accent (`--foreground`, `--accent`)
- **Single Accent Restraint**: Use **one accent color**, never multiple competing accents. Reserve `--accent` for eyebrows, primary CTAs, one emphasized headline word, or the contrasting full stop after mastheads.
- **Consistent Light/Dark Section Joins**: Join light and dark bands the same way across a site—using a pixel dissolve, a hard cut, or an accent border.
- **Avoid pure `#000000` and pure `#FFFFFF` by default**: Soft ink (`#090A0B`, `#141413`) on tinted light grounds (`#F5F2EB`, `#F7FAFB`) reduces glare while maintaining > 14:1 contrast.
- **Tint your neutrals**: Add `1–4%` saturation from your palette hue into grays so surfaces feel cohesive.

## Three-Tier Token Discipline (`irfan-website-builder`)
Raw hex values appear **only** in Tier 1. Components must reference semantic roles (`bg-accent`, `var(--accent)`), never literal hex codes.

```css
:root {
  /* Tier 1 — raw values (ONLY place literal hex values appear) */
  --raw-paper-50: #F5F2EB;
  --raw-paper-200: #D4CEC1;
  --raw-ink-950: #141413;
  --raw-vermilion-600: #C53018;

  /* Tier 2 — semantic roles */
  --background: var(--raw-paper-50);
  --foreground: var(--raw-ink-950);
  --surface-black: var(--raw-ink-950);
  --border-muted: var(--raw-paper-200);
  --accent: var(--raw-vermilion-600);
}

/* Tier 3 (Tailwind v4) — theme mapped from semantic roles */
/* @theme inline { --color-background: var(--background); --color-accent: var(--accent); ... } */
```

> **Note for OG images & favicons**: Because `opengraph-image.tsx` and favicons cannot read CSS variables, mirror Tier 1 raw hex values in `site.og` (`src/content/site.ts`).

## Accessibility Thresholds (WCAG 2.1)
- **Normal text**: >= `4.5:1` (AA), `7.0:1` (AAA)
- **Large text** (`>= 24px` regular or `>= 18.66px` bold): >= `3.0:1`
- **Interactive UI borders, icons, focus rings**: >= `3.0:1`
- Never rely on color alone to convey state—pair color with text labels, icons, or weight changes.

## Anti-Patterns
- Purple-to-blue or rainbow gradients; neon glows used everywhere.
- More than one accent color fighting for attention.
- Light gray caption/placeholder text (`#999` on `#FFF` is only `2.85:1` — fails AA).
- Hard-coding raw hex values inside components or Tailwind arbitrary classes (`bg-[#...]`).

## References
- [W3C WCAG 2.1 Contrast (Minimum)](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html)
- [OKLCH Color Space & CSS Color 4 (MDN)](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/oklch)
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
