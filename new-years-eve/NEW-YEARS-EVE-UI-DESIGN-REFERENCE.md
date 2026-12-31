# Mr. Bean Theme — New Year's Eve

> *The Last Night of the Year — Mr. Bean अपने Teddy को सीने से लगाकर रात के आसमान में चमकती आतिशबाजी देख रहा है। उसके चेहरे पर मासूम खुशी, उत्सुकता और आने वाले नए साल की उम्मीद दिखाई देती है।*

**Nostalgia · Celebration · Anticipation · Hope**

| Property | Value |
| --- | --- |
| **Theme name** | New Year's Eve |
| **Theme ID** | `new-years-eve` |
| **Folder** | `new-years-eve/` |
| **Category** | Festive / Cinematic |
| **Type** | Photorealistic animated celebration theme |
| **Activation** | Automatic every year on **31 December** (`00:00–23:59 IST`), plus manual pick via Settings → Occasion Selector |
| **Schedule** | `startDate: "2026-12-31"`, `endDate: "2026-12-31"`, `repeatYearly: true` (Asia/Kolkata) |
| **Animation** | Slowly falling golden confetti, background midnight fireworks, glowing golden particles, `waiting.gif`, `mr-bean-sync-v2.gif` |
| **Music mood** | Soft, nostalgic piano with cinematic orchestral ambience |
| **Artwork rules** | `1:1` ratio · No image text · Photorealistic, cinematic, warm and festive |
| **Base reference** | [UI-DESIGN-REFERENCE.md](../general/UI-DESIGN-REFERENCE.md) |

---

## 1. Theme concept

**The Last Night of the Year** captures the tender pause right before midnight on December 31: Mr. Bean holds Teddy close to his chest under a deep midnight-navy London sky illuminated by golden fireworks. The whole app feels like saying a warm farewell to the passing year while quietly awaiting a brand-new chapter.

### Emotional atmosphere

| Emotion | Expression |
| --- | --- |
| **Nostalgia** | बीत चुके साल की यादें — warm tweed brown (`#654733`), ivory highlights, soft piano ambience |
| **Celebration** | वर्तमान पल की खुशी — gleaming Celebration Gold (`#FFC65C`) gradients and gentle glow |
| **Anticipation** | नए साल का इंतजार — midnight navy sky (`#0B1020`) lit by blooming Firework Amber (`#FF943D`) bursts |
| **Hope** | एक नई शुरुआत की उम्मीद — softly glowing golden particles and warm ivory typography (`#F8E6C4`) |

---

## 2. Color palette & UI tokens

| Palette Name | Hex | Role & CSS Tokens |
| --- | --- | --- |
| **Midnight Navy** | `#0B1020` | `--bg`, `--sticky-bg` (opaque sticky search toolbar without backdrop blur), deep night canvas |
| **Celebration Gold** | `#FFC65C` | `--accent`, active navigation glow, thin golden card borders, primary gradient start |
| **Firework Amber** | `#FF943D` | `--firework-amber`, primary button gradient end, hover highlights, firework trails |
| **Classic Brown** | `#654733` | `--classic-brown`, warm Teddy/tweed accent undertones, folder tabs, subtle metallic trim |
| **Warm Ivory** | `#F8E6C4` | `--text`, navigation icons/labels, headings, starlight sparkles |

### App appearance rules

- **Background:** Deep midnight blue (`#0B1020`) layered with warm amber/gold midnight sky gradients, softly glowing golden particles, and animated distant fireworks (`prefers-reduced-motion` respected).
- **Header:** Transparent gallery header without a divider so the midnight sky continues smoothly behind the brand bar.
- **Sticky Search Toolbar:** Opaque `--sticky-bg: #0B1020` with no backdrop blur, positioned cleanly below the music player when visible.
- **Buttons:** Celebration Gold → Firework Amber gradient (`linear-gradient(180deg, #FFC65C 0%, #FF943D 100%)`) with high-contrast dark navy text (`#0B1020`) and a subtle warm golden glow.
- **Cards & Panels:** Dark navy glassmorphism (`rgba(15, 22, 43, 0.74)` + `backdrop-filter: blur(12px)`) with thin golden borders (`rgba(255, 198, 92, 0.28)` brightening to `#FFC65C` on hover).
- **Navigation:** Warm ivory (`#F8E6C4`) icons & tab labels with golden active states (`#FFC65C` → `#FF943D` + soft glow).
- **Animation:** Slowly drifting golden confetti ribbons and subtle midnight fireworks rendered on a non-interactive background canvas (`pointer-events: none`), paused when the tab is hidden or reduced motion is requested.
- **Music:** Independent Music Space discovery (`new-years-eve` / `new years eve`), styled in midnight navy & warm gold glass for soft nostalgic piano and cinematic orchestral tracks.

---

## 3. Complete transparent icon pack (`new-years-eve/`)

All **47 canonical roles** from [studio/roles.mjs](../studio/roles.mjs) are included in `new-years-eve/` and registered in [occasions.json](../occasions.json):

- **45 transparent `512×512` RGBA `.webp` icons** — Zero solid square backgrounds, zero image text, sculpted Celebration Gold (`#FFC65C`), Firework Amber (`#FF943D`), Midnight Navy (`#0B1020`), Classic Brown (`#654733`), and Warm Ivory (`#F8E6C4`) bevels featuring the Mr. Bean & Teddy golden-fireworks portrait:
  - **Header & Navigation (6):** `favicon.webp`, `gallery-icon.webp`, `likes-icon.webp`, `sync-icon.webp`, `settings-open.webp`, `settings-closed.webp`
  - **Settings & Actions (19):** `hidden-icon.webp`, `recycle-bin-icon.webp`, `show-preview-icon.webp`, `hide-preview-icon.webp`, `storage-icon.webp`, `changes-icon.webp`, `clear-index-icon.webp`, `choose-folders-icon.webp`, `download-uploader-icon.webp`, `copy-run-command-icon.webp`, `upload-status-icon.webp`, `sort-new-files-icon.webp`, `resume-gallery-icon.webp`, `background-sync-icon.webp`, `logout-icon.webp`, `occasion-selector-icon.webp`, `voice-ai-package-icon.webp`, `download-video-icon.webp`, `frontend-update-icon.webp`
  - **Work & Voice (12):** `work-icon.webp`, `work-add-icon.webp`, `work-today-icon.webp`, `work-upcoming-icon.webp`, `work-all-icon.webp`, `work-done-icon.webp`, `work-daily-icon.webp`, `work-tag-icon.webp`, `work-notes-icon.webp`, `work-attach-icon.webp`, `work-voice-icon.webp`, `work-delete-icon.webp`
  - **Folder Controls (8):** `folder-icon.webp`, `folder-icons-icon.webp`, `delete-all-files-icon.webp`, `folder-add-icon.webp`, `folder-delete-icon.webp`, `folder-back-icon.webp`, `folder-move-icon.webp`, `folder-rename-icon.webp`
- **2 animated `.gif` files (`360×360`, 1:1, no text):**
  - `waiting.gif` — 32-frame seamless loop built from the photorealistic Mr. Bean & Teddy portrait: zero-zoom steady foreground with sky-masked blooming golden & amber fireworks, softly twinkling sky particles, and gently drifting golden confetti.
  - `mr-bean-sync-v2.gif` — 24-frame **transparent-background** infinite loop: circular Mr. Bean & Teddy golden medallion surrounded by orbiting Celebration Gold & Firework Amber sync arrows and twinkling ivory sparkles.
