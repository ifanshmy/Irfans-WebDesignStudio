# Error Log (Never Make the Same Mistake Twice)

> Whenever a subtle bug, design mistake, or workflow trap happens once, log it here with its prevention rule.

## Format
- **Date — Short Title**
  - *What went wrong*: ...
  - *Rule to prevent it*: ...

---

## Entries
- **2026-12-18 — Opening `dashboard/index.html` directly via `file://` blocks `fetch()`**
  - *What went wrong*: Browsers block `fetch('./designs-list.json')` over `file://` due to CORS restrictions, leaving the gallery blank.
  - *Rule to prevent it*: Always preview via `start-dashboard.bat` (or `python -m http.server 8080` from the repo root) at `http://localhost:8080/dashboard/`, and keep the friendly `file://` warning banner in `dashboard/script.js`.

- **2026-12-18 — Checking WCAG contrast on bright vermilion buttons**
  - *What went wrong*: Bright orange-reds like `#D9381E` can dip just below `4.5:1` with white button text (`#FFFFFF`).
  - *Rule to prevent it*: Always run `.agents/skills/check-contrast/SKILL.md` before shipping. Darken accent fills slightly (e.g., `#C53018` gives `> 5.1:1` against `#FFFFFF`) or use dark ink on light accents.
