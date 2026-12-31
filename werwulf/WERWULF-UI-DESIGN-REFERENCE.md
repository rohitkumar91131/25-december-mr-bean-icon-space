# Mr. Bean Theme — Werwulf

> *Moonlit forest iron, silver mist, and nocturnal folk-horror atmosphere.*

| Property | Value |
| --- | --- |
| **Theme name** | Werwulf |
| **Theme ID** | `werwulf` |
| **Folder** | `werwulf/` |
| **Schedule** | `2027-01-07` (`startDate: "2027-01-07"`, `endDate: "2027-01-07"`, `repeatYearly: false`, Asia/Kolkata) |
| **Brand mark** | `☾` |
| **Base reference** | [UI-DESIGN-REFERENCE.md](../general/UI-DESIGN-REFERENCE.md) |

---

## 1. Color palette & UI tokens

| Role | Token | Value | Usage |
| --- | --- | --- | --- |
| Main background | `--bg`, `--sticky-bg` | `#111511` | Deep pine-shadow night canvas & opaque sticky toolbar |
| Card surface | `--panel` | `#1C251F` | Dark forest slate gallery cards & panels |
| Raised surface | `--panel-raised` | `#29342C` | Floating menus, dialogs, context panels |
| Inset / input | `--inset`, `--input-bg` | `#141A16` / `#101510` | Recessed wells & search controls |
| Primary text | `--text` | `#ECEBE2` | Moonlit bone-ivory text |
| Muted text | `--muted` | `#B1B5AA` | Weathered moss metadata |
| Primary accent | `--accent`, `--accent-hover` | `#BCC7B6` / `#E0E7D9` | Silver moonlight buttons & focus rings |
| On accent | `--on-accent` | `#141914` | Dark forest ink on silver accents |
| Borders & secondary | `--line`, `--secondary` | `#455249` / `#344036` | Iron-edged borders & secondary controls |

---

## 2. Complete transparent icon pack (`werwulf/`)

All **47 canonical roles** from [studio/roles.mjs](../studio/roles.mjs) are included in `werwulf/` and registered in [occasions.json](../occasions.json):

- **45 transparent `512×512` RGBA `.webp` icons** — Zero solid square backgrounds, weathered iron & moonlit forest styling across Header & Navigation (6), Settings & Actions (19), Work & Voice (12), and Folder Controls (8).
- **2 animated `.gif` files:**
  - `waiting.gif` — `360×360` 32-frame 1:1 nocturnal moonlit wolf animation.
  - `mr-bean-sync-v2.gif` — `384×384` 32-frame **transparent-background** rotating forged-iron sync ring around the howling wolf moon medallion.
