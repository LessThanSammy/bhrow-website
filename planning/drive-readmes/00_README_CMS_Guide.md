# BHROW Website — Google Sheets CMS Guide

Welcome! The **Burnt Hills Rowing Association (`bhrow.com`)** website is powered directly by the **5 Google Sheets** in this `cms/` folder. You never need to touch code or log into a website builder — just edit cells here and publish.

---

## The 5 Workbooks (and Who Edits Each)

| Workbook | Typical Editors | What It Controls on `bhrow.com` |
| :--- | :--- | :--- |
| **`BHROW_Site_and_News`** | Communications / President / Webmaster | Global site settings, top announcement banner, CrewLAB/Store/Venmo links, Homepage News, FAQs, and Forms/River Links |
| **`BHROW_Programs_and_Coaches`** | Head Coach / Registrar / Board | All 6 Program pages (Learn-to-Row, Spring, Fall, Winter, Summer, Masters), pricing tiers, Coaches & Board directory, and Athletes & Alumni bios |
| **`BHROW_Regattas_and_Results`** | Coaches / Regatta Director | Upcoming & Completed Regatta schedule, live results & Google Photos links, Mohawk Fall Classic hub, and Championship Medalists |
| **`BHROW_Sponsors_and_Support`** | Fundraising / Treasurer | Club Sponsors & Partners, Fundraising Events (Marathon Row, Mohawk Fall Classic, Scholarship), and support links |
| **`BHROW_Collegiate_Alumni`** | Coaches / Alumni / Webmaster | Interactive Collegiate Destinations Oar-Blade Wall (`Schools` tab) and Athletes & Alumni directory (`Athlete` tab) on `/rowers/recruiting` & `/about/alumni` |

---

## Workbook-by-Workbook Tab Guide

### 1. `BHROW_Site_and_News`
* **`Site_Config`** (`key` / `value` pairs — edit the **value** column only, never change the `key` names):
  * `banner_active`: Set to `TRUE` to show the maroon announcement ribbon at the very top of every page, or `FALSE` to hide it.
  * `banner_text` & `banner_link`: The ribbon message and destination (e.g., `/programs/spring`).
  * `email_program_director`: Program Director email (e.g., `sjackson@bhrow.com`) featured on `/contact`, the site footer, `/rowers/recruiting`, and youth program pages so rowing/program inquiries reach coaching leadership directly. *(Alongside `email_info`, `email_president`, `email_treasurer`, `email_masters`.)*
  * `show_recruiting_page`: Set to **`TRUE`** (default) to show the `/rowers/recruiting` page in navigation and hubs, or **`FALSE`** to hide it cleanly from navigation and pause the page if opt-in bios aren't ready yet.
  * `stat_rowers` / `stat_river_miles` / `mission`: Club stats (`75+`, `10 Miles`) and mission statement (athletes listed first) shown across the homepage and About page.
  * `crewlab_url`, `uniform_store_url`, `merch_store_url`, `venmo_handle`: Global club links. *(Any value containing `TBD` is automatically hidden on the live site so placeholders never leak!)*
  * `behold_feed_id`: Optional Behold.so widget ID for live `@ROWBHRA` Instagram embeds (leave blank to show the auto-shuffling `photos/highlights/` grid).
  * `google_calendar_embed_url`: Public BHRA Google Calendar embed URL shown on `/rowers/schedule`.
  * `contact_apps_script_url`: Optional Apps Script relay URL for `/contact` (when blank, the form cleanly opens a pre-filled email).
* **`News`**: Homepage "Latest Club News" items. Set `pinned` = `TRUE` to keep an item near the top; set `active` = `FALSE` to archive old news without deleting it.
* **`FAQs`**: Grouped automatically by `category` (`Getting Started`, `Safety & Equipment`, `Racing & Families`, `Rowing Lingo`) on `/rowers/faqs`.
* **`Resources`**: Controls the Forms, River Conditions (primary USGS Freemans Bridge gauge `01354500`, paired with our live `/conditions` page), and Gear links on `/rowers` and `/about`. Use `/docs/<filename>.pdf` for PDFs stored in the `documents/` folder. *(Note: The paper Medical Treatment of Minors PDF is retired — medical waivers are now e-signed inside CrewLAB.)*

### 2. `BHROW_Programs_and_Coaches`
* **`Programs`**: One row per program (keep exact `slug` values: `learn-to-row`, `spring`, `fall`, `winter`, `summer`, `adult` — `learn-to-row` powers **Youth Learn-to-Row Camps**, and `adult` powers the **Masters Rowing** page, with `/programs/masters` redirecting to it automatically).
  * **`start_date` & `end_date`** *(optional `YYYY-MM-DD`, e.g., `2026-12-01` / `2027-02-20`)*: Drives automatic **chronological sorting** starting from the current or next active season (rotating automatically on every weekly publish!) and displays visual season date ranges (`Dec – Feb`, `Mar – Jun`, etc.) on the homepage and `/programs`. *(Backwards-compatible: if left blank, the site falls back to canonical seasonal dates.)*
  * **`status`** controls the status badge and CrewLAB registration button across all **5 supported statuses**:
    * **`Open`** (green badge) → Active **"Register on CrewLAB ↗"** button *(requires a program-specific CrewLAB deep link in `Program_Tiers`; bare `https://www.crewlab.io/` automatically stays in the safe pending state)*.
    * **`Closing Soon`** (urgent warm-orange badge) → Active **"Register on CrewLAB ↗"** button *(with program-specific deep link)* to create deadline urgency.
    * **`In Progress`** (maroon active-season badge) → Indicates a season currently underway; switches button to muted/notify state.
    * **`Coming Soon`** (amber badge) → Safely shows **"Registration Opens Soon on CrewLAB"** + notify link.
    * **`Closed`** (slate badge) → Safely shows **"Registration Opens Soon on CrewLAB"** / notify link.
  * **`requires_school_reg`**: Set to **`TRUE`** for **Spring** (displays the **3-step** BH-BL School Registration checklist: 1. BH-BL School Athletics, 2. CrewLAB Registration & E-Waivers, 3. USRowing Basic Membership `XA7BH`); **`FALSE`** shows the **2-step** Club checklist (CrewLAB + USRowing). *(Paper Medical Treatment PDF has been retired — waivers are e-signed in CrewLAB.)*
* **`Program_Tiers`**: Pricing & schedule rows linked to each program via `program_slug` (`adult` for Masters — including Winter, Spring, Summer/Early Fall, October Add-On, Full Year Premium, and Masters Learn-to-Row, which populate both `/programs` and `/programs/adult`). Paste the **program-specific CrewLAB registration URL** into `crewlab_url` when a season opens; leave blank or root `https://www.crewlab.io/` to keep the registration button safely muted.
* **`Coaches_Board`**: Set `group` to `Coach`, `Officer`, or `Director`. Sorted by `order`. To show a coach portrait, drop a photo in `photos/coaches/` named after the coach (or put the filename in `photo_file`).
* **`Recruiting_Alumni`**: Opt-in profiles for `Junior`, `Senior`, `Collegiate`, `Alumni`, and `Olympian`. Supports optional `photo_folder_slug` (matching `photos/athletes/`) and `college_logo_file` (matching `photos/colleges/`). Controlled globally by the `show_recruiting_page` toggle in `Site_Config`.
  * **Privacy Guardrail:** A profile will **only** appear on the site if **`opt_in_confirmed` = `TRUE`** and `active` = `TRUE`. Never include personal phone numbers or personal student emails.

### 3. `BHROW_Regattas_and_Results`
* **`Regattas`**: Drives the Homepage countdown, Upcoming/Results tabs, and `/rowers/schedule`.
  * Set `status` to `Upcoming` before race day, then switch to `Completed` afterward and paste the `results_url` and `google_photos_album_url`.
  * Dates must use **`YYYY-MM-DD`** format (e.g., `2026-10-25`) — the site formats them automatically (e.g., `Oct 25, 2026`).
  * Set `photo_folder_slug` (or match `slug`) to a subfolder in `photos/regattas/` to show curated highlight thumbnails alongside the full Google Photos link.
* **`Mohawk_Fall_Classic`**: Key/value settings for the flagship `/regatta` hub (race date, distance, Regatta Central URL, Rowtown results URL, volunteer signup link, and course/site map PDF links using exact keys `course_map_pdf` and `site_map_pdf`).
* **`Medalists`**: Championship podium rows displayed on `/about/alumni`. *(If all rows have `active = FALSE`, the Medalists section hides automatically on `/about/alumni` so no empty placeholder table is shown.)*

### 4. `BHROW_Sponsors_and_Support`
* **`Sponsors`**: Club partners & local business sponsors displayed on `/`, `/support`, and `/regatta`. Drop a matching logo file in `photos/sponsors/` (e.g., `crewlab.png`, which also powers the **"Sponsored by CrewLAB"** badge on `/regatta`) and it renders automatically.
* **`Fundraising_Events`**: Annual initiatives (Mohawk Fall Classic, Marathon Row, Judson Lee Rudgers Scholarship) displayed on `/support`.

### 5. `BHROW_Collegiate_Alumni`
* **`Schools`**: Powers the interactive Collegiate Destinations Oar-Blade Wall on `/rowers/recruiting` and `/about/alumni` (school name, slug, division, official crew URL, and primary/secondary blade colors). Each school's alumni class years and counts are computed automatically from the `Athlete` tab during every build.
* **`Athlete`**: Powers the Athletes & Alumni directory across class years (`name`, `grad_year`, `school`, `division`, `crew_url`, `group`, `notes`, `active`). Set `active` = `FALSE` to hide a row without deleting it.

---

## Golden Rules (Read Before Editing!)

1. **Never rename Sheet tabs or Row 1 column headers.** The website looks up tabs and headers by exact name.
2. **Use `TRUE` / `FALSE`** for checkboxes/flags (`active`, `pinned`, `banner_active`, `show_recruiting_page`, `requires_school_reg`, `opt_in_confirmed`, `volunteers_needed`).
3. **Hide instead of delete:** To take something off the site temporarily, set `active` = `FALSE` — you can always turn it back on next season.
4. **Use `YYYY-MM-DD` for dates** in both `Programs` (`start_date` / `end_date`) and `Regattas` (e.g., `2027-04-24`).
5. **Built-in Safety Net:** If a required tab or header is accidentally broken, the website automatically aborts the build and **keeps the last known good site live** — you cannot accidentally break `bhrow.com`!

---

## How to Publish Your Changes

* **Automatic Weekly Publish:** Every **Sunday night**, the site automatically rebuilds from these Sheets and Drive folders.
* **Publish Immediately:** Once the "Publish Site Now" Apps Script is attached, open any of the 5 Sheets and click **`BHROW Website → Publish Site Now`** in the top menu bar. Your edits will go live in ~90 seconds.
