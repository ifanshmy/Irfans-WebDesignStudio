# Designs Directory Rules

Every subfolder inside `designs/` represents one finished, original design that can be displayed in the `dashboard/` gallery.

## Required Structure
```text
designs/
└── [style-name]/          # lowercase, hyphenated slug (matches designs-list.json)
    ├── index.html         # Self-contained single-file website (HTML + CSS + JS)
    ├── design.json        # Metadata read by dashboard/script.js
    └── prompt.md          # Reusable prompt to recreate this style on future projects
```

## `design.json` Schema
```json
{
  "slug": "swiss-editorial",
  "name": "Atelier Nord — Issue 04",
  "style": "Swiss Editorial",
  "purpose": "Architecture & Design Monograph",
  "summary": "Asymmetric 12-column editorial grid with hairline rules and vermilion accents.",
  "description": "A gallery-grade monograph site inspired by International Typographic Style. Combines warm archival paper, bold grotesque typography, monospace indexing, and zero-shadow hairline geometry.",
  "colors": ["#F5F2EB", "#141413", "#D9381E"],
  "fonts": ["Space Grotesk", "Newsreader", "JetBrains Mono"],
  "tags": ["editorial", "grid", "minimal", "light"],
  "created": "2026-12-18"
}
```

## Checklist Before Marking a Design Complete
1. Opens cleanly via `http://localhost:8080/designs/[style-name]/index.html`.
2. Works cleanly at `375px` mobile and `1440px` desktop without horizontal scrolling.
3. Passes WCAG AA contrast checks (`check-contrast` skill).
4. `colors` in `design.json` has exactly **3 hex codes** (dominant background, primary ink, focal accent).
5. Folder slug is added to `dashboard/designs-list.json`.
