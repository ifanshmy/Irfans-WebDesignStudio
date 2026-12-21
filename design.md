# WebDesignStudio — Studio Design Rules & Version

- **Studio Version**: `0.3.1`
- **Last Updated**: `2026-12-21`
- **Owner**: Irfan — Personal Website Preferences & Portfolio Studio

## Studio Aesthetic (Dashboard & Docs)
The gallery dashboard itself stays deliberately neutral so individual designs take center stage:
- **Canvas**: `#F6F5F1` (warm neutral stone)
- **Card Surface**: `#FFFFFF`
- **Primary Ink**: `#161615`
- **Muted Ink**: `#595752`
- **Rule / Hairline**: `#DCD8CE`
- **Accent Hover**: `#C53018`
- **Fonts**: `Inter` (UI) + `JetBrains Mono` (metadata, hex codes, prompts)

## Architectural Invariants
1. **Zero build pipeline**: Plain HTML, CSS, JS, JSON, and Markdown—anyone can double-click `start-dashboard.bat` and browse instantly.
2. **Git-first storage**: Every preference, palette, style recipe, study, and demo is text-diffable and version-controlled.
3. **Tool-agnostic AI layer**: Canonical instructions live in `AGENTS.md` and `.agents/` (native to Antigravity), with `.claude/CLAUDE.md` pointing to them so Claude Code stays automatically in sync.
4. **One folder = one self-contained design**: Each `designs/[slug]/` must carry `index.html`, `design.json`, and `prompt.md`.
