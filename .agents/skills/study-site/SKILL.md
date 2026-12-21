---
name: study-site
description: >-
  Use this skill when analyzing another person's website, prompt, or screenshot
  to extract reusable layout, typography, color, and interaction lessons into studies/[study-name]/.
---

# Study Site Skill

Dissect an external website, design reference, or third-party prompt so the studio learns *why* it works and what to adopt or avoid.

## Steps
1. **Create folder**: `studies/[study-name]/` (lowercase, hyphenated slug).
2. **Preserve the source**:
   - Save the original prompt word-for-word in `studies/[study-name]/prompt.md` OR save the source URL, context, and raw notes in `studies/[study-name]/source.md`.
3. **Build or compare** (optional when recreating a prompt):
   - Single build: `studies/[study-name]/index.html`
   - Before/after experiment: `studies/[study-name]/original/index.html` and `studies/[study-name]/improved/index.html`
4. **Write `studies/[study-name]/study.md`** with these sections:
   - **Source & Context**: What was studied and why.
   - **What Worked Well**: Visual hierarchy, rhythm, micro-interactions, copy, palette.
   - **What Felt Weak or Risky**: Contrast issues, clutter, brittle CSS, responsiveness gaps.
   - **Reusable Takeaways**: Concrete CSS/design patterns to promote into `knowledge/techniques.md` or `knowledge/ideas-not-proven.md`.
   - **Personal Preference Verdict**: Keep / Adapt / Skip (and why).
5. **Promote proven patterns**: If a technique is genuinely reusable, append it to `knowledge/techniques.md` (proven) or `knowledge/ideas-not-proven.md` (untested).
6. **Update logs**: Record the study in `changelog.md` and `handoff.md`.
