# Ideas Not Proven Yet

> Scratchpad for promising design, CSS, or UX ideas we haven't tested in a real build yet.
> Once validated inside a `designs/` build or `studies/` experiment, move it to `knowledge/techniques.md`.

## Layout & Visual Experiments
- **CSS Scroll-Driven Reveal Animations** (`animation-timeline: view()`): Test progressive enhancement fallback across Chromium, Firefox, and Safari.
- **Subgrid Card Footers**: Use `grid-template-rows: subgrid` so card descriptions and CTA bars align horizontally across varying copy lengths.
- **Container Queries for Gallery Cards**: Swap card internal layout from stacked to horizontal based on container width (`@container`) rather than viewport width.

## Typography & Color Experiments
- **`color-mix(in oklch, ...)` Dynamic Tints**: Derive hover surfaces and subtle borders directly from `--accent` and `--bg` without manually hand-picking 10 shades.
- **Variable Font Axis Hover Transitions**: Animate `font-variation-settings` (`wght`, `opsz`) gently on navigation hover states.

## Studio Workflow Ideas
- **Tag-based Style Mixing**: Combine two style skills (e.g., *Swiss Editorial* layout + *Japanese Minimal* palette) to invent signature hybrid styles.
- **Automated Screenshot Capture**: Add an optional script to render thumbnail previews for every design in `designs/` for the gallery cards.
