# BHROW Website — Google Drive Photos Guide

This `photos/` folder powers every photo gallery and portrait on **`bhrow.com`**. Just drag and drop photos into the right subfolder — the website automatically optimizes them when it builds!

---

## Automatic Optimization (Zero Prep Required)

Every time the site builds, our build pipeline automatically:
* **Converts** `.jpg`, `.jpeg`, `.png`, and `.webp` files into fast, modern **WebP** images (shrinking 15–40 MB DSLR photos down to ~100–350 KB!)
* **Auto-rotates** phone photos so they never appear sideways
* **Resizes** to the ideal width for each section
* **Skips unsupported files** safely (with a warning, never breaking the site)

> **Important Format Rule:** Upload **`.jpg`**, **`.png`**, or **`.webp`** only. Do **not** upload raw iPhone **`.heic`** files or videos (`.mov` / `.mp4`) — they will be skipped automatically.

---

## Folder-by-Folder Guide

### 1. Drag-and-Drop Folders (Any Filename Works)

| Folder | Where It Appears on `bhrow.com` | Cap & Size | Best Photos to Pick |
| :--- | :--- | :--- | :--- |
| **`hero/`** | Homepage full-width rotating banner | Up to **7** photos (`1600px` wide) | **Wide landscape (horizontal) shots only.** BHRA uniforms/blades only, featuring both **Youth and Masters** crews; prefer **blades in the water near the catch**, dramatic sunrise water, and room on the left for white headline text. |
| **`highlights/`** | Homepage Highlights grid (next to Latest News) | Up to **12** synced (`1200px` wide) | Action & community shots! The homepage automatically **shuffles and displays 4 random distinct photos** from this folder on every page load. |
| **`boathouse/`** | Homepage + About & Boathouse page | Up to **6** photos (`1400px` wide) | **1st photo** (alphabetically) = main Alplaus Boathouse hero photo; next **3 photos** = thumbnail strip underneath (docks, river view, and high-energy indoor **Breslin Strength Training Facility** workout shots). |

### 2. Auto-Matched Folders (Named After a Person, Sponsor, or Regatta)

Spaces, capitals, and punctuation are normalized automatically (e.g., `Jane Doe.jpg` and `jane-doe.jpg` both match `Jane Doe`).

| Folder | Where It Appears | How Naming Works | Cap & Size |
| :--- | :--- | :--- | :--- |
| **`coaches/`** | Coaching Staff cards on `/about/coaches` | Name the file after the coach in `Coaches_Board` (e.g., `Jane Doe.jpg`) **or** type the filename in the Sheet's `photo_file` column. *(Falls back to maroon initials if no photo is uploaded.)* | Up to **20** (`600px`) |
| **`sponsors/`** | Sponsor cards on `/support` & sponsor badge on `/regatta` | Name the logo after the sponsor in `Sponsors` (e.g., `CrewLAB.png` — also powers the **"Sponsored by CrewLAB"** badge on `/regatta`) **or** type it in the Sheet's `logo_file` column. Transparent `.png` works great! | Up to **20** (`600px`) |
| **`regattas/<subfolder>/`** | Completed regatta cards on `/rowers/schedule` | Create a **subfolder** matching the regatta's `slug` or `name` (e.g., `mohawk-fall-classic-2026` or `Head of the Fish 2026`), and drop any filenames inside. | Up to **16** synced / **6** shown per regatta (`1400px`) |
| **`athletes/`** | Opt-in Junior/Senior/Collegiate/Alumni/Olympian bios on `/rowers/recruiting` & `/about/alumni` | Drop a single photo named after the athlete (`Jane Doe.jpg`), create a subfolder (`athletes/jane-doe/`), **or** set `photo_folder_slug` in the Sheet. | Up to **6** per athlete (`1000px`) |
| **`fleet/`** | Named racing shell showcase & shell review on `/about/fleet` | Drop a single shell photo named after the boat (e.g., `flacke-attack.jpg`, `the-spud-02.jpg`, `harry-j-darling.jpg`) or create a subfolder (`fleet/flacke-attack/`) for multiple angles. | Up to **60** (`1200px`) |
| **`colleges/`** *(optional; `blades/` also accepted)* | Collegiate Destinations wall on `/rowers/recruiting` | Name each file after the university or rowing program (e.g., `Syracuse.png`, `Union College.png`) — supports OarSpotter collegiate blades (with permission) or official university/team logos. Transparent `.png` works great! *(Optional folder: if empty or omitted, the page falls back cleanly.)* | Up to **40** (`400px`) |

*(Note: **`brand/`** is archival storage for official BHRA crests and logos — the website already bundles optimized crests in the header and footer.)*

---

## Rowing Photography Quality Standards (Head Coach Guidelines)

When curating photos for `hero/`, `highlights/`, `boathouse/`, and `regattas/`, follow Head Coach Sean Jackson's visual standards so every image showcases Burnt Hills rowing at its best:

1. **BHRA Uniforms Only:** Only upload photos of Burnt Hills athletes wearing official Spartan maroon & white unisuits or BHRA gear — do **not** upload shots of competing clubs' rowers or single scullers.
2. **Blades in the Water Near the Catch:** Prioritize action shots where oars/blades are **buried in the water near the catch** (strong, athletic rowing form — avoid awkward finish or recovery angles).
3. **Clean Technique & Level Eights (8+):** If blades are out of the water, technique must look sharp and unified. For **eights (8+)**, pick shots where all eight blades are **dead-level** or compelling **full-boat / team** compositions.
4. **Show the Whole Club:** Aim for a balanced mix of **Youth (Varsity & Modified)**, **Masters**, and **high-energy indoor Breslin gym** shots.

---

## Hybrid Workflow: Google Photos vs. Google Drive

We keep **hundreds** of full regatta photos in **Google Photos** and only the **"Best Of" highlights** here in Drive:
1. Upload the full race-day archive (hundreds of shots) to a shared **Google Photos album**.
2. Paste that album's share link into `google_photos_album_url` in `BHROW_Regattas_and_Results`.
3. Drop only the **top 6–12 favorite shots** into `photos/regattas/<slug>/` here in Drive so the website stays blazing fast.

---

## Youth Privacy, Photo Consent & Do-Not-Publish Process

* Action and group rowing photos are great for `hero/`, `highlights/`, and `regattas/`.
* **Check the Do-Not-Publish List First:** Seasonal registration in **CrewLAB** includes a family **Photo Consent** preference. Before uploading close-up or identifiable athlete photos to Google Drive, confirm none of the featured athletes appear on the club's **Do-Not-Publish list**. If a family requests removal at any time, delete the photo from Drive and run **`BHROW Website → Publish Site Now`** (takes ~90 seconds).
* **Strict Opt-In for Named Bios:** Never put minors' full names in `hero/`, `highlights/`, or `regattas/` filenames or captions. Named Junior/Senior/Alumni cards only appear when **`opt_in_confirmed = TRUE`** and `active = TRUE` in `BHROW_Programs_and_Coaches` (never include personal student emails or phone numbers).
