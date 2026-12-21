---
name: research-design
description: >-
  Use this skill when researching a web design topic (color, typography, HCI,
  visual hierarchy, motion, or a new aesthetic movement) and saving structured
  notes with references into knowledge/.
---

# Research Design Skill

Turn web design research into concise, high-signal markdown files in `knowledge/` that agents read before building.

## Steps
1. **Check existing files**: Inspect `knowledge/` so you append to the right file (`color.md`, `hci.md`, `hierarchy.md`, `techniques.md`, or a new topic file) instead of duplicating.
2. **Collect authoritative facts**:
   - Focus on measurable rules (ratios, WCAG thresholds, type scales, spacing grids, Fitts's/Hick's laws, optical adjustments).
   - Include clickable source links (MDN, W3C/WCAG, Laws of UX, typography foundries, design engineering writeups).
3. **Structure the output cleanly**:
   - Short summary at top ("When to read this").
   - Bullet points or tables of concrete rules & CSS snippets.
   - "Anti-patterns to avoid" section.
   - "References" list with URLs.
4. **Separate proven vs. experimental**:
   - Verified in a real build → `knowledge/techniques.md`
   - Interesting idea not yet tested → `knowledge/ideas-not-proven.md`
5. **If researching a visual style**:
   - Summarize reference screenshots into `knowledge/style-references/[style-name]/notes.md`.
   - Draft or update `.agents/skills/[style-name]/SKILL.md` so `build-site` can execute it consistently.
6. **Update logs**: Note the new knowledge entry in `changelog.md` and `handoff.md`.
