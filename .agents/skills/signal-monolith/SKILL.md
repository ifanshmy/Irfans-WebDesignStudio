---
name: signal-monolith
description: >-
  Style skill for Signal Monolith websites: stark hard-cut obsidian and archival
  ice polarity, single signal-cobalt accent, IPA phonetic typography, ASCII
  horizon/waveform structures, WebGL2 SignalOrb & RefineFrame modules, dotted
  topographic fibers, and SlingButton pull-to-send physics.
---

# Style Skill: Signal Monolith

## Visual DNA & 3-Tier Tokens
- **Mood**: Precision creative-engineering studio, European design-tech monograph, kinetic signal telemetry, zero ornament.
- **Tier 1 Raw Palette**:
  - `--raw-void-950: #08090C` (obsidian dark ground)
  - `--raw-panel-900: #101218` (elevated dark surface)
  - `--raw-rule-dark: #222530` (dark hairline border)
  - `--raw-ice-50: #F6F8FF` (stark archival ice light ground)
  - `--raw-ice-100: #EBF0FC` (subtle light tint surface)
  - `--raw-rule-light: #CFD5E6` (light hairline border)
  - `--raw-cobalt-600: #1E3FD8` (single primary UI accent)
  - `--raw-sky-400: #38BDF8` (shader/ASCII highlight only)
  - `--raw-sky-200: #A5D8FF` (shader/ASCII glow tint only)
  - `--raw-slate-300: #A1A6B8` (muted ink on dark — `>= 7.5:1`)
  - `--raw-slate-600: #4E5363` (muted ink on light — `>= 7.0:1`)
- **Tier 2 Semantic Roles**: Map dark bands and light bands through `--bg`, `--surface`, `--ink`, `--muted`, `--rule`, `--accent`—never scatter raw hex codes in component rules.
- **Typography (Max 2 Families)**:
  - Display & UI: `Inter` (`400;500;600;700`), tight tracking (`-0.045em` display, `-0.06em` stat figures), leading `0.92–0.98`.
  - Telemetry / Index / ASCII: `JetBrains Mono` (`400;500`), `11–12px` uppercase, `0.06–0.08em` tracking, `font-variant-numeric: tabular-nums`.

## Layout & Signature Grammar
1. **Top Utility Bar**: `Work [count]` square inverted badge, section links, city + live 12h clock, minimal bespoke center glyph, `Menu` drawer trigger, `Let's Talk ■` CTA.
2. **Full-Screen Dark Index Drawer**: `role="dialog" aria-modal="true"`, `Escape` closes and restores focus, oversized rows `01–05`, monochrome halftone pixel-dither mosaic rising across the lower viewport.
3. **Obsidian Hero (`GradientASCII` horizon)**: Character ramp `" =+xX0S8#@"`, `cellSize: 18`, cobalt-to-ice-to-sky wave band, pointer scramble, click radial pulse, corner-bracketed telemetry tag, asymmetric display headline with cobalt full stop.
4. **Hard-Cut Archival Ice Editorial Band**: Oversized IPA phonetic masthead (e.g., `/'sɒnd/`), 2-column dictionary-definition + bold positioning statement, tabular hairline metrics strip.
5. **ASCII Waveform Rule + Interactive Optical Lab**: Horizontal animated ASCII wave divider, stark square active filter chips, WebGL2 **`SignalOrb`** (state buttons: `Idle`, `Listening`, `Thinking`, `Speaking`) and WebGL2 **`RefineFrame`** (progressive fog/silk/starlight reveal using offline canvas textures to avoid CORS errors, disposing GL context on `complete`), plus filterable case-study rows with `0.3` sibling hover dimming.
6. **Obsidian Split Inquiry + `SlingButton`**: Dotted topographic fiber canvas (`GhostFibers`-inspired monochrome/cobalt depth field) on the left; dark `#101218` panel on the right with pixel-dither header strip, hairline inputs, toggleable Scope/Budget chips, 10-block segmented `Brief %` meter, and hyperbolic rubberband **`SlingButton`** dispatch physics.

## Motion & Performance Rules
- Drive canvas loops from **one shared RAF ticker**; pause off-screen loops via `IntersectionObserver`.
- Never place `overflow: hidden` on tight-leading headline reveal wrappers (prevents clipping descenders).
- Honor `prefers-reduced-motion: reduce` everywhere (static ASCII frame, frozen WebGL shaders, instant SlingButton click flash).
- Provide clean CSS fallbacks if WebGL2 context creation fails.

## Anti-AI-Slop Guardrails
- Never spread purple-blue/rainbow gradients across UI chrome (keep `GhostFibers`'s violet preset opt-in inside a dark lab only).
- Zero emoji icons, zero generic glassmorphism card grids, zero rounded-pill soup, zero Lorem Ipsum or cliché copy.
- Never copy existing studio names, locations, or brand glyphs (`Lemma`, `Belgrade`, zeta mark).
