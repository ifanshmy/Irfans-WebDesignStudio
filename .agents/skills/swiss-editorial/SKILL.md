---
name: swiss-editorial
description: >-
  Style skill for building Swiss Editorial / International Typographic Style
  websites with asymmetric grids, hairline rules, warm paper backgrounds, bold
  grotesque typography, and a single vermilion accent.
---

# Style Skill: Swiss Editorial

## Visual DNA
- **Mood**: Confident, architectural, gallery-grade, crisp print magazine translated to the web.
- **Palette (3 Core Colors + Surface/Muted)**:
  - Paper Background: `#F5F2EB`
  - Ink Primary: `#141413`
  - Vermilion Accent: `#C53018` (use sparingly: active markers, index numbers, primary CTA hover; >= 5.1:1 with `#FFFFFF`)
  - Hairline Rule: `#D8D3C8`
  - Muted Ink: `#57534E` (verified >= 6.5:1 on `#F5F2EB`)
- **Typography**:
  - Display / Headings: `Space Grotesk` or `Inter` (tight tracking `-0.03em`, bold `700`, line-height `0.98–1.05`)
  - Editorial Accent Serif (optional italic callouts): `Newsreader` or `Instrument Serif`
  - Metadata / Index labels: `JetBrains Mono` (`0.75rem`, uppercase, `letter-spacing: 0.08em`)

## Layout Grammar
- Visible **12-column grid discipline** with crisp `1px solid var(--rule)` dividers between bands.
- Generous asymmetric whitespace—never center-align everything; anchor headlines hard left with supporting copy offset to the right columns.
- Numbered sections (`01`, `02`, `03`) in monospace to create rhythmic scannability.
- Sharp corners (`0px` to `2px` radius) and flat elevation—depth comes from typographic scale and borders, not drop shadows.

## Signature Details
- Top metadata bar with issue number, live grid coordinates or date, and minimalist links.
- Large editorial hero headline paired with an interactive index or filterable archive table.
- Subtle `180ms cubic-bezier(0.2, 0.8, 0.2, 1)` hover transitions (border highlight, ink invert, or slight arrow nudge).

## Avoid
- Soft pastel gradients, rounded pill cards everywhere, heavy blurred box-shadows, or decorative emojis.
