# Which Skill to Use

Quick routing table mapping common requests to the right skill in `.agents/skills/`.

| What you want to do | Skill to use | Key outputs |
| :--- | :--- | :--- |
| Build a production cinematic portfolio, personal site, profile, landing page, or engineering showcase (Next.js + Tailwind v4 + R3F/Canvas + Lenis + Motion + GSAP + MDX case studies) | `irfan-website-builder` | 1-page spec, 3-release build (`v1 Static` → `v2 Motion` → `v3 Signature`), `src/content/site.ts`, `/work/[slug]` MDX case studies, Playwright/axe tests, deploy guide |
| Build a single-file style exploration for the studio gallery | `build-site` + `[style-name]` (and `irfan-website-builder` Appendix A if adding springs/Lenis/Three.js) | `designs/[style]/index.html`, `design.json`, `prompt.md`, updated `designs-list.json` |
| Analyze another site, screenshot, or prompt to learn from | `study-site` | `studies/[name]/source.md` (or `prompt.md`), `study.md`, optional `index.html` |
| Research a design topic (color, typography, HCI, layout, style) | `research-design` | Updated `knowledge/*.md` or `knowledge/style-references/[style]/notes.md` |
| Check WCAG text & UI color contrast | `check-contrast` | Verified contrast table + hex fixes if needed |
| Finish a session, bump version, update logs | `update-changelog` | Updated `design.md`, `changelog.md`, `handoff.md` |
| Decide what to build or study next | `next-step` | Prioritized 3-option recommendation |

## Subagent Roles (for larger jobs)
- **Deep research task** → `.agents/agents/design-researcher.md`
- **Full single-style gallery build** → `.agents/agents/web-designer.md`
- **External UX audit tool (optional)**: If `ui-ux-pro-max` is installed, use it strictly for UX & accessibility verification—never for picking style, palette, or fonts (art direction stays in `irfan-website-builder` and `.agents/STUDIO_BRIEF.md`).
