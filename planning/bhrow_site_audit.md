# BHROW Wix Harmony Site Audit & Migration Blueprint

Scraped directly from `https://lessthansammy.wixsite.com/bh-rowing` (7 published pages + design tokens + 30 media assets).

---

## 1. Site Map & Navigation Structure

| Route (Wix) | Proposed Clean Route | Page Title | Summary |
| :--- | :--- | :--- | :--- |
| `/` | `/` | Home | Hero, "Powered by Crew Lab" badge, 4 Core Programs, Boathouse feature strip, Latest Team News (4 cards), Upcoming Regattas (3 cards), Quick Links |
| `/programs` | `/programs` | Programs | Overview of all 5 programs (Fall, Winter Indoor, Spring Sprint, Summer LTR/Tuning, Adult & Masters) + Contact / Registration CTAs |
| `/youth-club-racing` | `/programs/fall-youth-racing` | Fall Youth Racing | Fall 2026 HS (9–12) & MS (7–8) schedules/pricing, Logistics, Requirements (CrewLAB, USRowing code `XA7BH`, Medical PDF), 3-step registration checklist |
| `/about-the-club` | `/about` | About the Club | Est. 1993 intro, hub cards linking to Boathouse / Coaches / History, Community Highlights |
| `/about-the-club/boathouse` | `/about/boathouse` | Boathouse | Mohawk River location, facility layout, erg/strength & boat storage bays (with photo galleries) |
| `/coaches` | `/about/coaches` | Coaches | Coach directory + bios + Coaching Philosophy |
| `/history` | `/about/history` | History | "Our Origins: A Legacy on the Mohawk" essay by Harry Darling (1875 → 1993 ECAC → 1994 BHRA → 1999 Boathouse → 2007 Patrick C. Breslin Strength Training Facility) |

> [!TIP]
> **Missing from Wix draft (from `BHROW_Redesign/copy/legacy_page_hierarchy.md`):**
> - **Parents & Regatta Hub / Resources** (`/resources` — referenced by the Home hero button and quick links, not yet a page on Wix)
> - **Support / Donate / Sponsors** (`/support`)
> - **Contact** (`/contact` — referenced in Programs CTA and Footer)

---

## 2. Extracted Design Tokens

### Brand Color Palette
| Role | Hex | RGB (Wix Token) |
| :--- | :--- | :--- |
| **Primary Brand (Spartan Maroon)** | `#551825` | `85, 24, 37` (`--color_15`) |
| **Accent (Athletic Gold)** | `#FFC72C` | `255, 199, 44` (`--color_18`) |
| **Secondary Muted Maroon** | `#916971` | `145, 105, 113` (`--color_14`) |
| **Border / Subtle Tint** | `#CCBABE` | `204, 186, 190` (`--color_13`) |
| **Warm Surface / Section BG** | `#EEE8E9` | `238, 232, 233` (`--color_12`) |
| **Body Text (Charcoal)** | `#222222` | `34, 34, 34` (`--color_23`) |
| **Background (White)** | `#FFFFFF` | `255, 255, 255` (`--color_11`) |

### Typography
- **Display / Headings (Wix):** `madefor-display-bold` (geometric grotesque) → clean open-source web equivalent: **Plus Jakarta Sans** or **Outfit** (700/800)
- **Body Text (Wix):** `madefor-text` → **Inter** or **Plus Jakarta Sans** (400/500/600)
- **UI / Eyebrows:** `din-next-w01-light` → **Barlow** / uppercase tracked sans

---

## 3. Content Cleanup Items Caught During Scrape

> [!NOTE]
> Moving these sections into Google Sheets will prevent copy-paste drift and stale dates going forward.

1. **Coaches page (`/coaches`):** Lists real BHRA coach names at the top (`Sean Jackson`, `Matteo Rossini`, `John Short`, `Nathan Friedman`, `Emma Maturo`) followed by Wix placeholder bios (`Mark Randall`, `Sarah Jenkins`, `David Miller`, `Elena Rossi`, `Tom Henderson`).
2. **Fall Youth Racing (`/youth-club-racing`):**
   - Step 2 ("Join US Rowing") button is mislabeled `Middle School Registration` (should link to USRowing with club code `XA7BH`).
   - Registration buttons don't yet have live CrewLAB deep links attached.
3. **History (`/history`):** Paragraph 2 ("Rowing, in general, fell into bad times...") is duplicated back-to-back.
4. **Home (`/`) & About (`/about-the-club`):**
   - Upcoming Regattas show placeholder `October 2024` dates.
   - About page mixes `EST. 1993` (BHRA's actual origin) with `1974` in two placeholder highlight blurbs, plus a typo (`A Traditon of Excellence`).
   - Social links in footer currently point to generic `facebook.com` / `instagram.com` (should point to `@ROWBHRA`, etc.).

---

## 4. Proposed Google Sheets CMS Schema

A single Google Sheet (`BHROW Website CMS`) with clean tabs that volunteers/coaches can edit:

| Tab Name | Columns | Powers |
| :--- | :--- | :--- |
| `Site_Config` | `key`, `value`, `notes` | Announcement banner, address (`801 Maritime Drive, Alplaus, NY 12008`), USRowing code (`XA7BH`), CrewLAB portal URL, social URLs |
| `Programs` | `slug`, `season`, `title`, `short_desc`, `full_desc`, `dates`, `schedule`, `grades`, `pricing_notes`, `crewlab_url`, `image_file`, `featured`, `active`, `order` | Home Core Programs, `/programs`, and detail pages like `/programs/fall-youth-racing` |
| `Program_Tiers` | `program_slug`, `tier_name`, `grades`, `dates`, `practice_times`, `price`, `days_per_week`, `crewlab_url` | High School (`$765` Varsity / `$715` Freshman) & Middle School (`$625`) cards |
| `News` | `date`, `title`, `summary`, `body_md`, `link_url`, `link_label`, `pinned`, `active` | Home "Latest Team News" & Parent Hub updates |
| `Regattas` | `start_date`, `end_date`, `name`, `location`, `details`, `regatta_central_url`, `volunteers_needed`, `active` | Home "Upcoming Regattas" & Schedule |
| `Coaches_Board` | `group`, `name`, `role`, `bio`, `photo_file`, `email`, `order`, `active` | `/about/coaches` and Board directory |
| `Resources` | `category`, `title`, `description`, `url_or_file`, `order`, `active` | Parent & Regatta Hub, Handbook PDF, Medical Form PDF, USRowing waiver |
| `Sponsors` | `name`, `tier`, `logo_file`, `url`, `active` | Support / Sponsors section |

---

## 5. Assets Inventory
- **30 media images** found on `static.wixstatic.com/media/5688f3_*` (can be downloaded once into the repo / synced to your `BHROW_Redesign/images/` Drive folder so nothing depends on Wix hosting).
- **Medical Treatment of Minors PDF** (already exists in your Drive at `BHROW_Redesign/documents/medical-treatment-of-minors.pdf`, plus `bhra-handbook20.pdf` in `scraped_site/bhrow.com/`).
