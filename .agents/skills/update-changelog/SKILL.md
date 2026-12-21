---
name: update-changelog
description: >-
  Use this skill at the end of a work session or milestone to bump the studio
  version in design.md, append a one-line entry to changelog.md, and refresh handoff.md.
---

# Update Changelog Skill

Keep versioning, history, and session handoff synchronized so every Git commit is easy to follow.

## Versioning Rules
- **PATCH** (`0.1.x`): Bug fix, copy tweak, contrast fix, research note, or doc edit.
- **MINOR** (`0.x.0`): New finished design, new style skill, new study, or dashboard enhancement.
- **MAJOR** (`x.0.0`): Studio architecture overhaul or major gallery redesign.

## Steps
1. Read the current version from `design.md` and the latest entry in `changelog.md`.
2. Choose the next SemVer version based on the work completed.
3. Update the version and "Last Updated" date in `design.md`.
4. Prepend a concise entry to `changelog.md`:
   `- **vX.Y.Z** (YYYY-MM-DD) — One-line summary of what changed.`
5. Update `handoff.md` with:
   - **Last Completed**
   - **Current State**
   - **Recommended Next Step**
   - **Open Questions / Decisions**
6. Suggest a clean Conventional Commit command for Git (e.g., `git add . && git commit -m "feat(designs): add brutalist-zine design (v0.2.0)"`).
