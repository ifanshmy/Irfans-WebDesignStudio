---
name: check-contrast
description: >-
  Use this skill to verify WCAG 2.1 color contrast ratios for text, buttons,
  borders, and UI controls in any design or dashboard file.
---

# Check Contrast Skill

Verify that foreground and background color pairs meet accessibility standards before finalizing any design.

## Targets (WCAG 2.1)
| Element Type | Minimum (AA) | Enhanced (AAA) |
| :--- | :--- | :--- |
| Normal body text (< 18pt / < 24px, or < 14pt bold) | **4.5 : 1** | 7.0 : 1 |
| Large text (>= 24px regular, or >= 18.66px bold) | **3.0 : 1** | 4.5 : 1 |
| UI components, borders, focus rings, icons | **3.0 : 1** | — |

## Steps
1. Extract all `--bg`, `--surface`, `--ink`, `--muted`, and `--accent` hex tokens from the target `index.html` or CSS file.
2. Test every real pairing used on the page (body on bg, body on surface, muted on bg, muted on surface, button text on accent, link on bg, focus ring on bg).
3. Run a quick Python one-liner to calculate exact WCAG luminance contrast ratios:
   ```powershell
   python -c "def l(h): c=[int(h[i:i+2],16)/255 for i in (1,3,5)]; c=[v/12.92 if v<=0.03928 else ((v+0.055)/1.055)**2.4 for v in c]; return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]
   def r(a,b): x,y=l(a),l(b); return round((max(x,y)+0.05)/(min(x,y)+0.05),2)
   print('ink/bg:', r('#141413', '#F5F2EB'))"
   ```
4. Fix any failing pair immediately (darken muted grays, adjust accent fill/text polarity, or add a border).
5. Report the verified ratios clearly before finishing.
