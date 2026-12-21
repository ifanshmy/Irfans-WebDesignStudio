# WebDesignStudio

Irfan's personal, **Git-backed website preferences, cinematic portfolio builder, and design-system storage**.

Save visual references, distilled design notes, UX/color/motion standards, reusable style prompts, live single-file HTML demos, and production Next.js portfolio blueprints—all in one clean repository.

---

## Directory Overview

```text
WebDesignStudio/
├── AGENTS.md                     ← Core AI rules (auto-loaded by Antigravity)
├── .claude/CLAUDE.md             ← Pointer so Claude Code shares the exact same rules
├── .agents/
│   ├── STUDIO_BRIEF.md           ← Studio goals & Irfan's personal taste profile + avoid list
│   ├── launch.json               ← Local preview server config
│   ├── agents/                   ← Specialist roles (design-researcher, web-designer)
│   └── skills/
│       ├── irfan-website-builder/← Production cinematic portfolio & engineering site builder
│       ├── swiss-editorial/      ← Style skill (#01)
│       ├── build-site/           ← Single-file gallery design builder
│       ├── study-site/           ← External website & prompt dissection
│       ├── research-design/      ← Design knowledge researcher
│       ├── check-contrast/       ← WCAG 2.1 contrast verifier
│       ├── update-changelog/     ← SemVer + changelog + handoff updater
│       └── next-step/            ← Session kickoff advisor
├── knowledge/                    ← Color, HCI/QA, hierarchy/copy, motion/WebGL techniques, 33-style roadmap & references
├── designs/                      ← Finished standalone single-file designs shown on the dashboard
├── studies/                      ← Dissections of other people's websites & prompts
├── dashboard/                    ← Interactive gallery (search, tags, swatches, prompt modal)
├── portfolio-studio/             ← Portfolio gallery & blueprint aligned with irfan-website-builder
├── design.md                     ← Studio's own design rules & SemVer version
├── changelog.md                  ← Version history
├── handoff.md                    ← Session handoff (read at the start of every chat)
├── errorlog.md                   ← Mistakes logged once so they never repeat
└── start-dashboard.bat           ← Double-click to open the gallery in your browser
```

---

## Quick Start

### 1. Open the Gallery
Double-click **`start-dashboard.bat`** (Windows), or run from this folder:
```powershell
python -m http.server 8080
```
Then visit `http://localhost:8080/dashboard/`.

### 2. Push to GitHub (or Any Git Remote)
```powershell
git remote add origin https://github.com/<your-username>/WebDesignStudio.git
git push -u origin main
```

---

## Day-to-Day Workflows

### A. Build a Production Portfolio / Personal / Engineering Site
Ask your agent:
> *"Use `irfan-website-builder` to design and build my portfolio site."*

Follows the full Awwwards/FWA workflow: 1-page spec → 3-tier tokens → 1440px design-pixel geometry → **v1 Static** (Next.js + Tailwind v4 + `src/content/site.ts` + MDX case studies + CAD/Specs/Video blocks + Resend + SEO + Playwright/axe) → **v2 Motion** (Lenis + Motion + GSAP) → **v3 Signature** (R3F WebGL or Lite 2D canvas).

### B. Build a New Single-File Style for Your Gallery
Ask your agent:
> *"Use `build-site` to create a `[style-name]` design and register it on the dashboard."*

Creates `designs/[style-name]/index.html`, `design.json`, and `prompt.md`, checks WCAG contrast and the Avoid List, and updates `dashboard/designs-list.json`.

### C. Save New Visual Inspiration
1. Drop screenshots into `knowledge/style-references/[style-name]/reference-1.png`.
2. Ask your agent to summarize them into `notes.md` and draft `.agents/skills/[style-name]/SKILL.md`.

### D. Learn from Someone Else's Site or Prompt
Ask your agent:
> *"Use `study-site` to analyze this prompt / website and save our takeaways in `studies/[study-name]/`."*

### E. End Every Session Cleanly (Git Routine)
Ask your agent to run `update-changelog`, then commit and push:
```powershell
git status
git add .
git commit -m "feat(designs): add <style-name> design (v0.3.0)"
git push
```
