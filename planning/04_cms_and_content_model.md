# Phase 4: Content Model & Google Workspace CMS

**Status:** Approved (v1)  
**Date:** 2026-11-29  
**Repo:** `LessThanSammy/bhrow-website`

---

## 1. Self-Contained Google Drive Structure

All volunteer-managed CMS assets live in one **completely independent folder** (`Antigravity/bhrow-website/`) so the entire folder can be transferred cleanly to BHRA's official club Google Drive later with minimal config changes (just updating folder/sheet IDs in one config file).

```text
Antigravity/bhrow-website/
├── cms/
│   ├── BHROW_Site_and_News           (Google Sheet — Communications / Board)
│   ├── BHROW_Programs_and_Coaches    (Google Sheet — Coaches / Program Leads)
│   ├── BHROW_Regattas_and_Results    (Google Sheet — Regatta Director / Coaches)
│   └── BHROW_Sponsors_and_Support    (Google Sheet — VP Fundraising / Treasurer)
├── documents/
│   ├── bhra-handbook.pdf
│   ├── medical-treatment-of-minors.pdf
│   ├── mohawk-fall-classic-course-map.pdf
│   ├── mohawk-fall-classic-site-map.pdf
│   ├── mohawk-fall-classic-volunteers.pdf
│   └── 30th-anniversary/             (Program & speeches PDFs)
└── photos/
    ├── brand/                        (Official BHRA logo, favicon, icons)
    ├── hero/                         (High-res shots for homepage hero rotator)
    ├── boathouse/                    (Facility, docks, Breslin gym photos)
    ├── coaches/                      (Coach headshots)
    ├── athletes/                     (Opt-in Junior/Senior & Alumni bios — one subfolder or named files per athlete)
    ├── highlights/                   (Curated river/team highlights — also serves as Instagram fallback)
    ├── sponsors/                     (Sponsor logos)
    └── regattas/
        ├── 2026-mohawk-fall-classic/ (Drop top 6–16 photos here -> auto-gallery!)
        ├── 2026-head-of-the-fish/
        └── ...                       (One subfolder per regatta slug)
```

---

## 2. Role-Scoped Google Sheets Schema (100% Sheet-Driven Content)

Splitting into **4 separate workbooks** keeps permissions clean and prevents board members or coaches from accidentally overwriting another role's data.

### Workbook 1: `BHROW_Site_and_News` *(Board / Communications)*
- **`Site_Config`**: `key`, `value`, `notes`
  - Announcement ribbon (`banner_active`, `banner_text`, `banner_link`), stats (`stat_founded`, `stat_rowers`, `stat_river_miles`, `stat_gym_sqft`), Venmo handle & QR file, Uniform Store URL, Merch Store URL, CrewLAB portal URL, USRowing club code (`XA7BH`), Google Calendar embed ID, Boathouse & PO Box addresses, role emails, social URLs.
- **`News`**: `date`, `title`, `category` (`Regatta Recap` / `Club News` / `Registration`), `summary`, `body`, `link_url`, `link_label`, `photo_file`, `pinned`, `active`
- **`FAQs`**: `category`, `question`, `answer`, `order`, `active`
- **`Resources`**: `category` (`Forms` / `Parent Guides` / `River Conditions` / `Gear`), `title`, `description`, `url_or_doc_file`, `order`, `active`
- **`Page_Copy`**: `page_slug`, `section_key`, `heading`, `body` *(allows editing evergreen copy like Mission, Boathouse intro, and History without touching code)*

### Workbook 2: `BHROW_Programs_and_Coaches` *(Coaches / Program Leads)*
- **`Programs`**: `slug` (`learn-to-row`, `fall`, `winter`, `spring`, `summer`, `adult`), `audience` (`New` / `Returning` / `Adult`), `title`, `season_label`, `status` (`Open` / `Coming Soon` / `Full` / `Closed`), `eligibility_note` *(e.g., "BH-BL Students Grades 7–12" on Spring)*, `short_desc`, `full_desc`, `dates_summary`, `schedule_summary`, `grades_or_age`, `requires_school_reg`, `school_reg_url`, `contact_email`, `image_file`, `order`, `active`
- **`Program_Tiers`**: `program_slug`, `tier_name`, `grades`, `dates`, `practice_times`, `days_per_week`, `price`, `crewlab_url`, `notes`, `order`, `active`
- **`Coaches_Board`**: `group` (`Coach` / `Officer` / `Director`), `name`, `role`, `bio`, `photo_file`, `email`, `order`, `active`
- **`Recruiting_Alumni`**: `slug`, `group` (`Junior` / `Senior` / `Collegiate` / `Alumni` / `Olympian`), `name`, `grad_year`, `college_team`, `bio`, `quote`, `photo_files_or_folder`, `opt_in_confirmed`, `active`
  - *Privacy & Continuity Rule:* Strictly **opt-in only** (Juniors, Seniors, and Alumni — zero underclassmen rosters, zero personal email/phone). Designed so Senior Spotlight bios seamlessly evolve into **ongoing Collegiate/Alumni profiles** following athletes through college!

### Workbook 3: `BHROW_Regattas_and_Results` *(Regatta Director / Coaches)*
- **`Regattas`**: `slug`, `start_date`, `end_date`, `name`, `location`, `season`, `status` (`Upcoming` / `Completed`), `summary_or_results`, `regatta_central_url`, `results_url`, `photo_folder_slug`, `google_photos_album_url`, `volunteers_needed`, `active`
- **`Mohawk_Fall_Classic`**: `key`, `value` *(Date, Course length `3700m`, Venue `Freedom Park / Jumpin' Jacks`, Regatta Central link, Rowtown.org link, Course Map PDF, Site Map PDF, Parking/Spectator notes, Volunteer sign-up link, `google_photos_album_url`)*
- **`Medalists`**: `year`, `regatta_name`, `event_boat`, `medal` (`Gold` / `Silver` / `Bronze` / `Finalist`), `notes`, `active`

### Workbook 4: `BHROW_Sponsors_and_Support` *(VP Fundraising / Treasurer)*
- **`Sponsors`**: `name`, `tier` (`Partner` / `Gold` / `Silver` / `Community`), `impact_note`, `logo_file`, `website_url`, `order`, `active` *(includes **CrewLAB** as Official Platform Partner)*
- **`Fundraising_Events`**: `name`, `season_or_date`, `description`, `venmo_or_link`, `doc_file`, `active` *(e.g., September Marathon Row, Judson Lee Rudgers Scholarship)*

---

## 3. Social, Media & Interactive Integrations

- **Homepage Instagram (`@ROWBHRA`) with Automatic Fallback:** Auto-updating free-tier Instagram feed widget (Behold.so, authorized by board member) displaying latest `@ROWBHRA` posts. If the widget auth ever fails or isn't connected yet, the homepage automatically falls back to a curated photo strip from `photos/highlights/` + a bold **Follow `@ROWBHRA`** button.
- **Homepage Hero Rotator:** Build script pulls up to **5 approved images** from `photos/hero/` (optimized to WebP/AVIF) and smoothly crossfades between them.
- **Per-Regatta Photo Galleries + Google Photos Archive (Hybrid):**
  - **Google Drive (`photos/regattas/<slug>/`):** Coaches/volunteers drop the **top 6–16 highlight shots** here; the build script optimizes them into a fast on-site photo gallery right alongside that regatta's results.
  - **Google Photos (`google_photos_album_url`):** Photographers and families keep uploading all 200–300+ full-resolution regatta photos to the club's shared Google Photos albums. Each regatta card displays a clean **`View Full Regatta Album (Google Photos) →`** button beneath the curated gallery *(avoiding Google Photos API restrictions and expiring direct image URLs while giving families the best of both worlds)*.
- **Contact Form (`/contact`):** Native, on-brand HTML form submitting via `POST` to a lightweight **Google Apps Script** web app → emails `info@bhrow.com` + appends a log row to a `Contact_Submissions` Sheet (with basic honeypot spam protection, \$0/mo).
- **Public Google Calendar:** Dedicated **"BHRA Public Website Calendar"** created by the Club President, set to public read-only, embedded cleanly on `/rowers/schedule` *(keeps internal board/coach calendars private and transfers cleanly to the club account)*.
- **Documents (`/docs/`):** All PDFs in `documents/` sync directly into static `/docs/<filename>.pdf` during build — volunteers simply upload/replace a PDF in Drive with the same filename to update it site-wide.
