# Style References

Store screenshots, moodboards, and visual inspiration here, organized by `[style-name]/`.

## Structure
```text
knowledge/style-references/
└── [style-name]/
    ├── reference-1.png
    ├── reference-2.png
    └── notes.md        ← Distilled rules from the images (agents read THIS)
```

## Why `notes.md` Matters
1. **Faster & cheaper sessions**: Agents read `notes.md` directly instead of re-inspecting large PNGs on every chat.
2. **Explicit taste capture**: Writing down *why* you like a screenshot (e.g., "generous 96px top margin", "hairline borders instead of shadows", "tight -0.03em headline tracking") makes the style reproducible.
3. **Git-friendly**: Keep images reasonably sized (WebP/PNG under ~1 MB) so the Git repo stays fast, or keep pure text notes when images aren't needed.
