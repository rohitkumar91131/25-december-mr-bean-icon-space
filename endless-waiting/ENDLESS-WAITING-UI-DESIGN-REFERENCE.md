# Mr. Bean Theme — Endless Waiting

> *The world keeps moving, but a part of me is still waiting for you.*

**Silence · Loneliness · Anticipation · Hope**

| Property | Value |
| --- | --- |
| **Theme name** | Endless Waiting |
| **Theme ID** | `endless-waiting` |
| **Folder** | `endless-waiting/` |
| **Category** | Emotional |
| **Type** | Cinematic animated theme |
| **Activation** | Manual (Settings → Occasion Selector) |
| **Occasion** | Non-seasonal (`startDate: ""`, `endDate: ""`, `repeatYearly: false`) |
| **Animation** | Infinite loop (`waiting.gif`, `mr-bean-sync-v2.gif`, subtle moving fog) |
| **Base reference** | [UI-DESIGN-REFERENCE.md](../general/UI-DESIGN-REFERENCE.md) |

---

## 1. Theme concept

Endless Waiting represents a person who is waiting for someone or something, without knowing whether it will ever arrive.

*Duniya aage badh rahi hai, waqt guzar raha hai, lekin woh insaan aaj bhi usi intezaar mein khada hai. Kabhi peeche mudkar dekhta hai, jaise kisi ke aane ki umeed ho, phir saamne dekhne lagta hai.*

Distinct from the darker, moonlit `loneliness` theme (*Cheer Up the Lonely Day*), Endless Waiting is not rooted in sadness — its core emotion is **intezaar**: a quiet, luminous, unextinguished hope suspended in open misty daylight while time moves on.

### Visual symbolism

| Element | Meaning |
| --- | --- |
| Akela insaan | Loneliness |
| Tezi se badalta background | Waqt ka guzar jaana |
| Normal-speed human movement | Emotionally stuck in time |
| Peeche mudkar dekhna | Kisi ke aane ki umeed |
| Wapas saamne dekhna | Silent acceptance |
| Patthar | Emotional burdens |
| Khula aasman | Uncertainty and possibilities |
| Infinite loop | Kabhi khatam na hone wala intezaar |

---

## 2. Mr. Bean UI color theme

| Role | Token | Value | Usage |
| --- | --- | --- | --- |
| Main background | `--bg`, `--sticky-bg` | `#D8E5E6` | Primary misty pale daylight canvas & opaque sticky toolbar |
| Secondary background | `--inset`, `--secondary` | `#BFCED2` | Secondary controls, wells, recessed surfaces |
| Card surface | `--panel` | `#E7EFF0` | Luminous frosted gallery cards & panels |
| Raised surface | `--panel-raised` | `#F0F5F6` | Floating menus, dialogs, context panels |
| Input surface | `--input-bg` | `#EBF2F3` | Search bar, filter inputs, form controls |
| Primary accent | `--accent`, `--link` | `#46566F` | Primary buttons, selected tabs, focus rings, links |
| Primary accent hover | `--accent-hover` | `#36445A` | Hover & pressed primary state |
| On primary | `--on-accent` | `#F2F6F7` | High-contrast mist-white text/icons on `#46566F` |
| Secondary accent | `--control-line` | `#8998A3` | Borders, dividers, secondary chrome |
| Text color | `--text` | `#303844` | Crisp high-contrast primary text |
| Muted text | `--muted` | `#596678` | Secondary captions & metadata (AA+ readable on `#D8E5E6`) |
| Emotional accent | `--emotional-accent` | `#A79BA8` | Twilight lavender atmosphere, highlights, active whispers |
| Brand mark | `--brand-mark` | `◌` | Quiet horizon ring beside the Mr. bean title |

### Typography & motion

- **Headings:** `Cormorant Garamond`, Georgia, serif
- **UI & controls:** `Inter`, system-ui, sans-serif
- **UI transitions:** Slow, smooth atmospheric fades (`0.35s–0.45s cubic-bezier(0.22, 1, 0.36, 1)`)
- **Background atmosphere:** Soft layered radial mist gradient + subtle slowly drifting fog veil (`prefers-reduced-motion` respected)
- **Music mood:** Ambient piano, soft strings, and melancholic instrumental

---

## 3. Complete transparent icon pack (`endless-waiting/`)

All **47 canonical roles** from [studio/roles.mjs](../studio/roles.mjs) are included in `endless-waiting/` and registered in [occasions.json](../occasions.json):

- **45 transparent `512×512` RGBA `.webp` icons** — Zero solid square backgrounds, sculpted porcelain-mist (`#D8E5E6` / `#BFCED2`), deep slate (`#46566F` / `#303844`), and twilight lavender (`#A79BA8`) 3D bevels framing the supplied *Endless Waiting* lone-figure & stone artwork:
  - **Header & Navigation (6):** `favicon.webp`, `gallery-icon.webp`, `likes-icon.webp`, `sync-icon.webp`, `settings-open.webp`, `settings-closed.webp`
  - **Settings & Actions (19):** `hidden-icon.webp`, `recycle-bin-icon.webp`, `show-preview-icon.webp`, `hide-preview-icon.webp`, `storage-icon.webp`, `changes-icon.webp`, `clear-index-icon.webp`, `choose-folders-icon.webp`, `download-uploader-icon.webp`, `copy-run-command-icon.webp`, `upload-status-icon.webp`, `sort-new-files-icon.webp`, `resume-gallery-icon.webp`, `background-sync-icon.webp`, `logout-icon.webp`, `occasion-selector-icon.webp`, `voice-ai-package-icon.webp`, `download-video-icon.webp`, `frontend-update-icon.webp`
  - **Work & Voice (12):** `work-icon.webp`, `work-add-icon.webp`, `work-today-icon.webp`, `work-upcoming-icon.webp`, `work-all-icon.webp`, `work-done-icon.webp`, `work-daily-icon.webp`, `work-tag-icon.webp`, `work-notes-icon.webp`, `work-attach-icon.webp`, `work-voice-icon.webp`, `work-delete-icon.webp`
  - **Folder Controls (8):** `folder-icon.webp`, `folder-icons-icon.webp`, `delete-all-files-icon.webp`, `folder-add-icon.webp`, `folder-delete-icon.webp`, `folder-back-icon.webp`, `folder-move-icon.webp`, `folder-rename-icon.webp`
- **2 animated `.gif` files:**
  - `waiting.gif` — `360×360` 1:1 40-frame seamless infinite loop built from the supplied Waiting artwork: zero-zoom lone figure grounded on smooth stones while a fast-changing 24-hour misty sky (morning `#D8E5E6` → warm afternoon haze → lavender dusk `#A79BA8` → starlit slate night `#303844` → pale dawn `#BFCED2`) and drifting fog pass endlessly behind.
  - `mr-bean-sync-v2.gif` — `360×360` 24-frame **transparent-background** infinite loop: sculpted circular *Endless Waiting* medallion surrounded by smoothly rotating frosted-porcelain and dusty-lavender sync arrows.
