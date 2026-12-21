---
name: build-site
description: >-
  Use this skill when building a new finished single-file website design in
  designs/[style-name]/, creating its design.json and reusable prompt.md,
  checking contrast, and registering it in dashboard/designs-list.json.
---

# Build Site Skill

Create a complete, self-contained single-file design inside `designs/[style-name]/` and publish it to the `dashboard/` gallery.

> **When NOT to use this skill**: If the user wants a full production portfolio, personal site, or engineering showcase with Next.js + Tailwind v4 + R3F + Lenis + Motion + GSAP + MDX case studies, activate `.agents/skills/irfan-website-builder/SKILL.md` instead.

## Prerequisites
Before writing any code, read:
1. `.agents/STUDIO_BRIEF.md` (Irfan's personal taste profile & avoid list)
2. `errorlog.md` (mistakes to avoid)
3. `knowledge/color.md`, `knowledge/hierarchy.md`, `knowledge/hci.md`, `knowledge/techniques.md`
4. `.agents/skills/[style-name]/SKILL.md` (if it exists; otherwise draft one or derive rules from the user's request)
5. `knowledge/style-references/[style-name]/notes.md` (if it exists — read `notes.md`, not raw PNGs)
6. `designs/README.md` (exact JSON schema and rules)

## Steps
1. **Pick a realistic concept & real copy**: Give the site an original brand name, clear positioning using `knowledge/hierarchy.md` copy formulas, and zero Lorem Ipsum or banned AI clichés (*"passionate"*, *"innovative solutions"*, *"cutting-edge"*, *"seamless"*, *"Welcome to..."*).
2. **Create `designs/[style-name]/index.html`**:
   - Single self-contained HTML file with inline `<style>` and `<script>`.
   - Use **3-tier / semantic CSS tokens** in `:root` (raw values → semantic roles `--bg`, `--surface`, `--ink`, `--muted`, `--accent`). Never scatter raw hex values through component styles.
   - Stick to **max 2 font families** (or +1 mono for technical metadata when the style explicitly calls for it) and **one accent color** used sparingly.
   - If the style includes smooth scroll, damped springs, or lightweight Three.js in a single file, reuse **Appendix A** of `.agents/skills/irfan-website-builder/SKILL.md` (pinned CDN import map + single `ticker` + `Spring` + `progress()`).
   - Ensure responsive behavior down to `375px` and landscape phones (`max-height: 500px`), with `prefers-reduced-motion: reduce` respected everywhere.
3. **Art-director & Avoid-List check**:
   - Verify nothing violates the Avoid List in `knowledge/hierarchy.md` (no purple-blue gradients, no emoji icons, no generic glassmorphism/drop-shadow soup, no 3 identical filler cards).
   - Verify primary CTA is visible above the fold and one clear focal point leads the viewport.
4. **Verify contrast**: Follow `.agents/skills/check-contrast/SKILL.md` on all foreground/background color pairs (WCAG AA >= 4.5:1 normal text, >= 3:1 large text/UI).
5. **Create `designs/[style-name]/design.json`**:
   - Must match the schema in `designs/README.md` (`slug`, `name`, `style`, `purpose`, `summary`, `description`, `colors` array of 3 hex values, `fonts`, `tags`, `created`).
6. **Create `designs/[style-name]/prompt.md`**:
   - Write a standalone, reusable prompt capturing the exact visual tokens, layout grammar, typography, and interaction rules so this aesthetic can be reproduced for any future project.
7. **Register on the dashboard**:
   - Add `"[style-name]"` to `dashboard/designs-list.json`.
   - Mark the style as `Done` in `knowledge/style-roadmap.md`.
8. **Wrap up**:
   - Run the `update-changelog` skill (minor version bump) and update `handoff.md`.
