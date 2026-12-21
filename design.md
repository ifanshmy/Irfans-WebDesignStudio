# WebDesignStudio — Studio Design Rules & Version

- **Studio Version**: `1.0.0`
- **Last Updated**: `2026-12-21`
- **Owner**: Irfan — Personal Website Preferences & Portfolio Studio

## Studio Aesthetic (Dashboard & Docs)
The gallery dashboard (`ARCHIV.01`) is a dark architectural museum shell built to frame every template with dramatic restraint:
- **Canvas**: `#0B0B0D` (deep espresso obsidian)
- **Card Surface**: `#121216`
- **Primary Ink**: `#F2EFE9` (warm bone paper)
- **Muted Ink**: `#A4A098`
- **Rule / Hairline**: `rgba(242, 239, 233, 0.12)`
- **Accent**: `#E0532C` (vermilion signal, paired with `#0B0B0D` ink at `5.1:1`)
- **Fonts**: `Syne` (display) + `Instrument Serif` (editorial italics) + `IBM Plex Mono` (coordinates, tokens, prompts)

## Architectural Invariants
1. **Zero build pipeline**: Plain HTML, CSS, JS, JSON, and Markdown—anyone can double-click `start-dashboard.bat` and browse instantly.
2. **Git-first storage**: Every preference, palette, style recipe, study, and demo is text-diffable and version-controlled.
3. **Tool-agnostic AI layer**: Canonical instructions live in `AGENTS.md` and `.agents/` (native to Antigravity), with `.claude/CLAUDE.md` pointing to them so Claude Code stays automatically in sync.
4. **One folder = one self-contained design**: Each `designs/[slug]/` must carry `index.html`, `design.json`, and `prompt.md`.
