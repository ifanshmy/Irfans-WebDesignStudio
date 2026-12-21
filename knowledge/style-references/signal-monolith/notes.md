# Visual Reference Notes — Signal Monolith

> Agents: read this distilled guide instead of loading raw JPGs (`reference-1.jpg`–`reference-3.jpg`). Exact React/GLSL/CSS source snippets are archived in `components-reference.md`.

## Source Images
- **`reference-1.jpg`** — Dark full-screen mobile index drawer: compact header (`Work [31]` | center glyph | `Close ×`), `Index` / city live clock sub-row, oversized tight-tracked rows (`01 Home`, `02 Work [31]`, `03 Studio`, `04 News`, `05 Contact`) over a monochrome halftone pixel/dither mosaic rising from the bottom, anchored by `New business` email and outbound links.
- **`reference-2.jpg`** — Dark split inquiry experience: organic dotted monochrome topographic contour map spanning the left canvas with bottom-left headline (`Have a project in mind?`), paired with an elevated charcoal inquiry panel (`1px` border) topped by a pixel-dither header strip, hairline dark inputs, toggleable scope/budget chips, crisp white primary action, and a **10-block segmented `Brief 0%` progress meter**.
- **`reference-3.jpg`** — Stark archival light editorial stack: slim top bar (`Work [31] Studio News` · city + live clock · center geometric glyph · socials · `Let's Talk ■`), giant left-aligned hero wordmark beside a sculptural ASCII monogram, hard-cut **IPA phonetic masthead** (`/'lɛmə/`) over a 2-column dictionary-definition + bold studio statement layout, horizontal **ASCII waveform divider rule**, stark black active filter pill, and razor-sharp `0px` editorial cards.

## Distilled Visual DNA
1. **Hard-Cut Dual Polarity**: Alternate unapologetically between Obsidian Void (`#08090C`) and Archival Ice (`#F6F8FF`) with crisp `0px` transitions—never muddy gray mid-tones.
2. **Signal Cobalt Restraint**: Use `#1E3FD8` as the single primary UI accent (CTAs, masthead full stop, active telemetry dots). Confine sky highlights (`#38BDF8`, `#A5D8FF`, `#7EC9FF`) inside procedural ASCII/WebGL2 shader canvases.
3. **Two-Font Discipline**:
   - **Display & UI**: `Inter` (`-0.045em` tight tracking on heroes/IPA masthead, `0.92–0.98` leading, `-0.06em` tabular figures).
   - **Telemetry & Index**: `JetBrains Mono` (`11–12px` uppercase, `0.06–0.08em` tracking, live city clock, tiny `01–05` indices, `[24]` square counter badges).
4. **Pixel & ASCII Texture as Structure**: Replace decorative gradients with living data-like textures—ASCII horizon fields, horizontal ASCII waveform rules, monochrome dither strips/mosaics, and dotted contour topography.
5. **Physical, Non-Generic Interaction**:
   - **`GradientASCII`**: Horizon wave field (`" =+xX0S8#@"`, `cellSize: 18`), pointer scramble, click radial wave pulse.
   - **`SignalOrb`**: WebGL2 volumetric haze sphere driven by state (`idle`, `listening`, `thinking`, `speaking`) + pointer light direction.
   - **`RefineFrame`**: WebGL2 mipmap fog/silk/starlight progressive reveal that disposes its GL context cleanly on `complete`.
   - **`SlingButton`**: Hyperbolic rubberband pull-to-send button (`d = (R * raw) / (R + raw)`), SVG tangent tension bands, charge arc, directional guide dots, damped spring recoil, and particle launch burst.
   - **`GhostFibers`**: Dotted twisted depth-of-field fiber threads. Keep monochrome/cobalt by default in Signal Monolith; spectral violet (`#6F4AC5` / `#8B5CF6` / `#DFD1FC`) is an **optional dark-lab preset only**—never bleed purple gradients onto UI chrome.

## Original Brand Requirement
Never reuse the reference studio's name (`Lemma`), location (`Belgrade`), or zeta glyph. Apply the grammar to an original concept (e.g., **Sonde Studio** — `/'sɒnd/`, Kuala Lumpur · Zürich).
