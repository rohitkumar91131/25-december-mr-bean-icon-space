# Bean Gallery — Dune: Part Three UI Redesign

**Theme name:** Dune: Part Three — Arrakis Desert Gold & Fremen Spice-Blue  
**Design direction:** Cinematic sci-fi desert dark mode · Arrakis obsidian night · burnished sandstone gold · electric Fremen Spice-Blue (`Eyes of Ibad`)  
**Release date:** `2026-12-18` (`repeatYearly: true`, IST — Dune Day / theatrical release anniversary)  
**Scope:** Complete occasion UI theme covering Gallery, Work & Voice, Folders, Settings, dialogs, media previews, and uploader page.  
**Base reference:** [UI-DESIGN-REFERENCE.md](../general/UI-DESIGN-REFERENCE.md).

## 1. Visual concept

Inspired by Denis Villeneuve's *Dune: Part Three* (2026), this theme pairs deep Arrakeen sandstone-obsidian surfaces with warm burnished desert gold ambient light and piercing electric Fremen Spice-Blue (`#3CC8FF`) accents for primary controls, focus rings, and active selection states.

- Keep photos, videos, and documents unmodified inside media viewers.
- Use warm desert obsidian for cards/panels, glowing Fremen Spice-Blue (`#3CC8FF`) for primary actions and selected tabs, and burnished Arrakis gold (`#E8AA4C`) for ambient highlights and icons.
- Keep the gallery header transparent with no divider; keep the sticky search toolbar solid opaque (`--sticky-bg: #110D09`).

## 2. Design tokens

| Role | Dune value | Usage |
| --- | --- | --- |
| Background `--bg` | `#110D09` | Solid fallback and base |
| Sticky toolbar `--sticky-bg` | `#110D09` | Opaque sticky search toolbar |
| Panel `--panel` | `#1E1711` | Gallery cards, standard panels |
| Raised panel `--panel-raised` | `#2B2118` | Menus, dialogs, folder tiles |
| Inset `--inset` | `#15100B` | Summaries, wells, placeholders |
| Input `--input-bg` | `#120E0A` | Search, filters, forms |
| Text `--text` | `#FBF2E1` | Main readable text |
| Muted `--muted` | `#C9B99F` | Secondary text and metadata |
| Border `--line` | `#4F3E2D` | Default separators and edges |
| Primary `--accent` | `#3CC8FF` | Primary buttons, selected tabs, focus (Eyes of Ibad) |
| Primary hover `--accent-hover` | `#78DCFF` | Hover and pressed highlights |
| On primary `--on-accent` | `#08161F` | High-contrast text and icons on spice-blue |
| Secondary `--secondary` | `#3A2D20` | Neutral/secondary desert-bronze controls |
| Brand mark | `◈` | Geometric Arrakis spice sigil beside app title |

### Background gradient

```css
background-color: #110D09;
background-image:
  radial-gradient(ellipse at 6% 0%, rgba(232, 170, 76, .32), transparent 46%),
  radial-gradient(ellipse at 96% 6%, rgba(60, 200, 255, .22), transparent 42%),
  radial-gradient(ellipse at 82% 100%, rgba(196, 118, 46, .18), transparent 48%),
  linear-gradient(135deg, #24190F 0%, #110D09 56%, #0D171F 100%);
```

## 3. Icon pack (`dune/`)

All **47** app icon roles are provided in `dune/` (**45 transparent `1080×1080` Full HD `.webp` assets** + **2 HD animated `.gif` files**) matching the canonical filename contract in [studio/roles.mjs](../studio/roles.mjs) and registered in [occasions.json](../occasions.json):

- **Header & Navigation:** 2K lossless character poster portrait of Paul Atreides (Timothée Chalamet in Fremen stillsuit mask with glowing blue Eyes of Ibad) in a triple obsidian-gold-blue medallion (`favicon.webp`), custom Arrakis sand-dunes & Ornithopter polaroid stack (`gallery-icon.webp`), Fremen stillsuit cuff thumbs-up (`likes-icon.webp`), Arrakis gold & spice-blue sync arrows (`sync-icon(1).webp`), brushed desert-bronze gear Paul Atreides settings (`settings-open(1).webp`, `settings-closed(1).webp`).
- **Settings & Actions (19 icons):** Full HD `1080×1080` icons including `show-preview` / `hide-preview` with glowing Fremen Spice-Blue eyes over Arrakis dunes, plus all 4 new Settings icons (`occasion-selector`, `voice-ai-package`, `download-video`, `frontend-update`).
- **Work & Voice (12 icons):** Full HD `1080×1080` Arrakis sand-gold & Fremen spice-blue task, calendar, tag, notes, attachment, and voice-dictation icons.
- **Folder Controls (8 icons):** Full HD `1080×1080` desert-gold folders with Fremen spice-blue & gold diagonal tactical ribbon and diamond spice sigil (`◈`).
- **Animated GIFs:** `480×480` 30-frame official *Dune: Part Three* golden-sun theatrical poster `waiting.gif` with breathing zoom and drifting golden/blue spice dust; `512×512` 12-frame transparent `mr-bean-sync-v2.gif` with Paul Atreides medallion inside spinning Arrakis gold & spice-blue arrows.
