# Reusable Prompt — Signal Monolith

Use this prompt whenever you want to generate a website with the **Signal Monolith** aesthetic (creative engineering, spatial interfaces, WebGL/shader studios, robotics & hardware telemetry):

---

Design a responsive website in the **Signal Monolith** aesthetic—high-contrast monolithic editorial design powered by real procedural ASCII, WebGL2 shaders, and tactile physics controls.

### 3-Tier Visual Tokens
- **Obsidian Dark Ground**: `#08090C` (`--dark-bg`)
- **Elevated Dark Panel**: `#101218` (`--dark-surface`) with `#252936` hairline borders
- **Archival Ice Light Ground**: `#F6F8FF` (`--light-bg`) with `#CFD5E6` hairline dividers
- **Muted Text**: `#A1A6B8` on dark (`>= 7.5:1`), `#4E5363` on light (`>= 7.0:1`)
- **Single Primary UI Accent (Signal Cobalt)**: `#1E3FD8`
- **Shader / ASCII Highlights Only**: `#38BDF8`, `#7EC9FF`, `#A5D8FF` (optional dark-lab violet preset `#DFD1FC` / `#8B5CF6` / `#6F4AC5` only on the fiber canvas, never across UI chrome)
- **Typography (Max 2 Families)**:
  - Display & UI: `Inter` (`400;500;600;700`, `-0.055em` tracking on heroes/IPA mastheads, `0.92–0.98` line-height, `-0.06em` tabular stat figures)
  - Telemetry & Index: `JetBrains Mono` (`400;500`, `11–12px`, uppercase, `0.06–0.08em` tracking, `font-variant-numeric: tabular-nums`)

### Required Sections & Signature Mechanics
1. **Persistent Minimal Top Bar**: `Work [count]` inverted square badge, section links, city + live 12h clock, bespoke center geometric glyph, `Let's Talk ■` CTA, and `Index` drawer trigger.
2. **Full-Screen Dark Index Drawer**: Accessible modal (`role="dialog" aria-modal="true"`, `Escape` closes), oversized rows `01–05`, animated monochrome pixel-dither mosaic rising across the lower half.
3. **Obsidian Hero (`GradientASCII` Horizon)**: Character ramp `" =+xX0S8#@"`, `cellSize: 18`, cobalt-to-sky horizon wave, pointer scramble radius, click expanding radial wave pulse, corner-bracketed telemetry label, massive wordmark with accent full stop, primary CTA above the fold.
4. **Hard-Cut Archival Ice Editorial Band**: Oversized IPA phonetic masthead (e.g., `/'sɒnd/`), 2-column dictionary-definition + bold studio statement layout, 4-column tabular hairline metrics strip.
5. **ASCII Waveform Divider + Live Optical Lab**: Animated horizontal ASCII wave rule, two real WebGL2 modules (`SignalOrb` volumetric state sphere with `idle / listening / thinking / speaking` modes + `RefineFrame` progressive mipmap fog/silk/starlight reveal that disposes its GL context on `complete`), followed by filterable work index rows with `0.3` sibling hover dimming.
6. **Obsidian Split Inquiry + `SlingButton`**: Dotted topographic fiber canvas (`GhostFibers`-inspired monochrome/cobalt depth field) paired with an elevated dark inquiry panel, pixel-dither header strip, hairline inputs, toggleable Scope/Budget chips, 10-block segmented `Brief %` meter, and a hyperbolic rubberband pull-to-send **`SlingButton`** (`d = (R * raw) / (R + raw)`).

### Performance & Anti-AI-Slop Guardrails
- Zero purple-blue gradient soup on UI chrome, zero emoji icons, zero generic glassmorphism card stacks, zero Lorem Ipsum or cliché copy.
- Single shared RAF ticker; pause off-screen canvases via `IntersectionObserver`; honor `prefers-reduced-motion: reduce`; provide CSS fallbacks if WebGL2 fails; verify WCAG AA (`>= 4.5:1`) contrast across every text pairing.
