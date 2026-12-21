# Reusable Prompt — Swiss Editorial

Use this prompt whenever you want to generate a website with the **Swiss Editorial** aesthetic:

---

Design a single-file, responsive website in the **Swiss Editorial / International Typographic Style** aesthetic.

### Visual Tokens
- **Palette**:
  - Background (Archival Paper): `#F5F2EB`
  - Surface (Warm Tint): `#EDE8DC`
  - Primary Ink: `#141413`
  - Muted Ink: `#57534E` (WCAG AA compliant)
  - Hairline Divider: `#D4CEC1`
  - Single Accent (Vermilion): `#C53018` with `#FFFFFF` text on accent fills
- **Typography**:
  - Headings: `Space Grotesk` (bold `700`, tight tracking `-0.035em`, line-height `0.96–1.08`)
  - Editorial italic callouts: `Newsreader` (italic `400`)
  - Metadata, index numbers, nav, buttons: `JetBrains Mono` (`0.72–0.78rem`, uppercase, `letter-spacing: 0.08em`, `font-variant-numeric: tabular-nums`)

### Layout & Rules
- Use a strict **12-column grid** with visible `1px solid` hairline dividers separating sections, metrics, and cards.
- Keep corners sharp (`0px` radius) and completely flat—zero drop shadows, zero pastel gradients.
- Anchor the hero asymmetrically: oversized headline across columns 1–8, concise editorial summary and CTA buttons offset on columns 9–12 with a left vertical hairline.
- Include numbered sections (`01`, `02`, `03`), a tabular filterable index list with subtle hover shifts, and a clean colophon footer.
- Ensure crisp responsive layout down to `375px` mobile, WCAG AA contrast across all states, and `prefers-reduced-motion: reduce` support.
