---
name: next-step
description: >-
  Use this skill when the user asks what to work on next or starts a new session
  without a specific task. Reads handoff.md, errorlog.md, and style-roadmap.md
  to propose concrete, prioritized next actions.
---

# Next Step Skill

Quickly orient a new session and recommend the highest-value next move.

## Steps
1. Read `handoff.md` to see where the last session paused.
2. Read `errorlog.md` to surface any active watch-outs.
3. Read `knowledge/style-roadmap.md` and `dashboard/designs-list.json` to see studio progress.
4. Present a crisp 3-option menu to the user:
   - **Option 1 (Recommended)**: Direct continuation from `handoff.md` or next unbuilt style on the roadmap.
   - **Option 2 (Study / Research)**: Analyze a reference site/prompt (`study-site`) or deepen a knowledge file (`research-design`).
   - **Option 3 (Studio Polish)**: Improve `dashboard/`, `portfolio-studio/`, or personal taste profile in `.agents/STUDIO_BRIEF.md`.
5. Wait for the user's pick before making edits.
