# Bean Gallery — Fauzi (2027) UI Redesign

**Theme name:** Fauzi — A Battalion Who Fights Alone  
**Design direction:** Cinematic 1942 period war dark mode · charred olive-obsidian · burnished antique brass · blazing ember-orange  
**Release date:** `2027-04-14` (one-time theatrical release event, IST)  
**Scope:** Complete occasion UI theme, including the gallery, folders, settings, dialogs, media previews, and uploader page.  
**Base reference:** [UI-DESIGN-REFERENCE.md](../general/UI-DESIGN-REFERENCE.md).

## 1. Visual concept

Inspired by the *Fauzi* (2027) theatrical posters (Prabhas & Hanu Raghavapudi), this theme evokes a 1942 Azad Hind battlefield dusk: deep smoked olive-charcoal surfaces, weathered antique brass highlights, warm parchment ivory typography, and blazing molten ember-orange primary actions.

- Keep photos, videos, and documents in their unmodified original colors inside previews.
- Use olive-charcoal for primary surfaces, blazing Fauzi ember-orange (`#F27D35`) for active tabs/primary buttons/selection outlines, and antique khaki-gold for subtle framing and secondary badges.
- Keep the gallery header transparent with no divider; keep the sticky search toolbar solid opaque (`--sticky-bg: #141511`).

## 2. Design tokens

| Role | Fauzi value | Usage |
| --- | --- | --- |
| Background `--bg` | `#141511` | Solid fallback and base |
| Sticky toolbar `--sticky-bg` | `#141511` | Opaque sticky search toolbar |
| Panel `--panel` | `#20231B` | Gallery cards, standard panels |
| Raised panel `--panel-raised` | `#2B2F24` | Menus, dialogs, folder tiles |
| Inset `--inset` | `#171913` | Summaries, wells, placeholders |
| Input `--input-bg` | `#131510` | Search, filters, forms |
| Text `--text` | `#FAF2E4` | Main readable text |
| Muted `--muted` | `#C4BBA8` | Secondary text and metadata |
| Border `--line` | `#4A493A` | Default separators and edges |
| Primary `--accent` | `#F27D35` | Primary buttons, selected tabs, focus |
| Primary hover `--accent-hover` | `#FFA15E` | Hover and pressed highlights |
| On primary `--on-accent` | `#1B130B` | Text and icons on ember-orange |
| Secondary `--secondary` | `#383B2B` | Neutral/secondary controls |
| Brand mark | `★` | Compact battalion emblem beside app title |

### Background gradient

```css
background-color: #141511;
background-image:
  radial-gradient(ellipse at 6% 0%, rgba(232, 93, 36, .30), transparent 44%),
  radial-gradient(ellipse at 96% 4%, rgba(217, 164, 65, .24), transparent 42%),
  radial-gradient(ellipse at 82% 100%, rgba(91, 99, 66, .20), transparent 48%),
  linear-gradient(135deg, #252119 0%, #141511 56%, #241611 100%);
```

## 3. Icon pack (`fauzi/`)

All 31 app icon roles are provided in `fauzi/` (29 transparent **1080×1080 Full HD** `.webp` assets + 2 HD animated `.gif` files) matching the canonical filename contract in [studio/roles.mjs](../studio/roles.mjs) and registered in [occasions.json](../occasions.json):

- **Header & Navigation:** 2K studio portrait of Prabhas from the official *Fauzi* poster in a 1080×1080 medallion (`favicon.webp`), smoky fiery battlefield polaroid stack (`gallery-icon.webp`), olive-khaki military cuff thumbs-up (`likes-icon.webp`), molten ember & antique gold sync arrows (`sync-icon(1).webp`), gunmetal-bronze gear Prabhas settings (`settings-open(1).webp`, `settings-closed(1).webp`).
- **Settings & Actions:** All 15 action/status icons rendered at 1080×1080 in weathered olive-khaki, burnished brass, parchment ivory, and molten ember-orange.
- **Folder Controls:** All 8 folder icons rendered at 1080×1080 in weathered antique military brass-gold with fiery ember & gold tactical ribbon accents.
- **Animated GIFs:** 480×480 30-frame animated *Fauzi* official release poster `waiting.gif` with breathing zoom, rising ember sparks, and olive-ember-gold border; 512×512 12-frame transparent `mr-bean-sync-v2.gif` with 2K Prabhas Fauzi medallion inside molten ember & brass-gold spinning arrows.
