---
description: Core operating rules for WebDesignStudio — Irfan's personal website preferences, design system library, cinematic portfolio standards, and visual gallery.
---

# WebDesignStudio — Agent Rules

This repository is Irfan's personal **website preferences & design-system storage** ("WebDesignStudio"). Every design, style recipe, reference takeaway, engineering showcase pattern, and study stored here captures personal aesthetic taste, layout discipline, typography pairings, color tokens, motion rules, and reusable prompts for future websites.

## 1. Session Startup Protocol

At the start of every new conversation in this workspace:
1. Read `handoff.md` to see where the last session stopped.
2. Read `errorlog.md` so past mistakes are never repeated.
3. Read `design.md` to confirm the current studio version and rules.
4. Read `.agents/STUDIO_BRIEF.md` for Irfan's personal taste profile, craft standards, and avoid list.
5. Check `knowledge/which-skill-to-use.md` before starting a task so you activate the right skill.

## 2. Two Complementary Build Tracks

WebDesignStudio supports two workflows—choose the right one for the task:

- **Track A — Style Gallery Explorations (`designs/[style-name]/`)** via `build-site`:
  - Self-contained single-file `index.html` demos (inline `<style>` and `<script>`) so they open in `dashboard/` with zero build step.
  - When a gallery demo needs cinematic springs, smooth scroll, or WebGL in a single file, follow **Appendix A** of `.agents/skills/irfan-website-builder/SKILL.md` (pinned CDN import map + single `ticker` + `Spring` + `progress()`).
  - Every folder in `designs/[style-name]/` MUST contain: `index.html`, `design.json` (see `designs/README.md`), and `prompt.md`, and be registered in `dashboard/designs-list.json`.
- **Track B — Production Portfolios, Personal Sites & Engineering Showcases (`portfolio-studio/` or standalone sites)** via `irfan-website-builder`:
  - Fixed production stack: **Next.js (App Router) + TypeScript**, **Tailwind CSS v4** (3-tier tokens), **React Three Fiber** (Full build) or Canvas/CSS (Lite build), **Lenis**, **Motion** (one-off reveals) + **GSAP ScrollTrigger** (scroll-scrubbed) on one clock, **MDX case studies**, **Resend + zod** contact action, **Playwright + axe-core**, deployed via **GitHub → Vercel** (default) or **Netlify**.
  - Always work in order: **design and assets first, code second, polish last**, and ship in three releases (**v1 Static → v2 Motion → v3 Signature**).

## 3. Non-Negotiable Craft & Design Principles

- **Read knowledge before building**: Consult `knowledge/` (`color.md`, `hci.md`, `hierarchy.md`, `techniques.md`) and `knowledge/style-references/[style]/notes.md` before writing code.
- **Read `notes.md`, not raw images**: Reference PNGs live in `knowledge/style-references/[style]/` for the user's eyes. Agents read `notes.md` unless explicitly asked to inspect a new image.
- **Three-tier token discipline**: Raw hex/literals appear only in Tier 1 (`:root` raw tokens), mapped to Tier 2 semantic roles (`--background`, `--foreground`, `--surface-black`, `--accent`), and consumed via roles/theme classes—never scattered raw hex values.
- **One signature moment**: Exactly one focal heavy effect (WebGL hero, cursor reveal, contour canvas, etc.). Keep everything else restrained.
- **One motion system**: Motion for one-off triggers, GSAP ScrollTrigger for scroll-tied effects, both driven by one Lenis/GSAP clock. Never animate the same element with both.
- **No AI-looking design**: Check every screen against the Avoid List in `.agents/STUDIO_BRIEF.md` and `knowledge/hierarchy.md` (no purple-blue/rainbow gradients, no emoji icons, no generic glassmorphism/drop shadows everywhere, no 3 identical feature cards, no banned cliché copy).
- **Real content, never lorem ipsum**: Write specific, domain-authentic copy using numbers, names, or real proof; mark genuinely missing user data `{/* TODO: replace */}`.
- **Art direction stays in-house**: External UX skills (e.g., `ui-ux-pro-max`) are used strictly for UX/accessibility audits, never for picking style, palette, or fonts.
- **Accessibility & responsiveness**: WCAG AA contrast (>= 4.5:1 body, >= 3:1 large/UI), full keyboard focus styles, `prefers-reduced-motion` everywhere, zero horizontal scroll down to `375px` and landscape phone (`max-height: 500px`).

## 4. Versioning & Git Hygiene

- Follow Semantic Versioning (`MAJOR.MINOR.PATCH`) tracked in `design.md` and `changelog.md`:
  - `PATCH` (`0.1.x`): tweaks, bug fixes, knowledge additions, doc updates.
  - `MINOR` (`0.x.0`): new finished design, new style/builder skill, new study, or dashboard feature.
  - `MAJOR` (`x.0.0`): studio-wide redesign or structural overhaul.
- Before ending a session:
  1. Run `update-changelog` to update `design.md`, `changelog.md`, and `handoff.md`.
  2. Log any non-obvious mistake in `errorlog.md`.
  3. Suggest a clean Conventional Commit message (`feat:`, `docs:`, `fix:`, `style:`).
