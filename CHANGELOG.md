# Changelog

All notable updates to the Burnt Hills Rowing Association (BHROW) website are tracked here for board members, coaches, and volunteers to review.

> **Versioning Convention:** Pre-launch beta previews use **`0.x.y`** semantic versions (displayed in the site footer and `/build-info.json`). Version **`1.0.0`** will mark the official public launch and `bhrow.com` domain cutover.

---

## [0.8.1] — 2026-12-19 *(Beta Fix — Link Original 30th Anniversary Program & Speech PDFs)*

### Added
- **30th Anniversary Original PDFs (`/docs/` & Drive `documents/`):** Added clean copies of `bhra-30th-program.pdf` and all 5 speaker speeches (`harry-30th-speech.pdf`, `martha-30th-speech.pdf`, `steve-30th-speech.pdf`, `brandon-30th-speech.pdf`, `paul-30th-dedication-speech.pdf`) to `public/docs/` and Google Drive `documents/`, linked directly from `/about/history` (`#30th-anniversary`), `/about/alumni` (Dr. Stephen Ives '01), and documented in `00_README_Documents_Guide.md`. *(Per club privacy policy, `BHRA History 2023.pdf` remains held offline until `Current_Athletes_Audit` permissions are completed.)*

---

## [0.8.0] — 2026-12-19 *(Beta — Phase 4: Cross-Site Heritage, Founding Values & Conversion Polish)*

### Added
- **Home (`/`) & Learn-to-Row (`/programs/learn-to-row`):** Highlighted Harry Darling's founding promise (*No Cuts · No Tryouts · Everyone Races*), the Judson Lee Rudgers Scholarship's 20+ rower impact, and parent/past-president community quotes from Brandon Cheely and Martha Flacke.
- **About (`/about`) & Coaches (`/about/coaches`):** Added Harry Darling's college-visit boathouse quote, credited Patrick Calvin Breslin '05, the Breslin Family, Turner Construction, and Canadian Olympic S&C Coach Ed McNeely, M.Sc., and highlighted BHRA's 30+ year *Coaches From Within* tradition.
- **Winter Training (`/programs/winter`):** Credited Ed McNeely, M.Sc.'s Olympic-designed facility and highlighted multi-sport BH-BL winter participation (Field Hockey, Lacrosse, Wrestling, Swimming, Football).
- **Mohawk Fall Classic (`/regatta`):** Added a *25 Years of Autumn Racing on the Mohawk* heritage timeline (2001 Spartan Sweepstakes 12,000m → 2009 3,700m → 2013 Freedom Park/Jumpin' Jack's → 2016 Mohawk Fall Classic → ~200 boats).
- **Support & Donate (`/support`):** Added Martha Flacke's *"amazing families"* quote, updated scholarship impact (`20+` athletes supported), and added a **Dedicate a Racing Shell** callout linking to `/about/fleet`.

---

## [0.7.0] — 2026-12-19 *(Beta — Phase 3: Championship Honor Roll & Graduated Alumni Rosters)*

### Added
- **30-Year Historical Archive (`src/data/history-archive.json`):** Structured 1994–2023 club records from *BHRA History 2023* — 24 NY State Championship crews with full winning lineups, 52 National & International podiums/finals (SRAA Nationals, USRowing Youth & Club Nationals, Royal Canadian Henley, CSSRA, Head of the Charles, Head of the Fish), 27 NYS medal boat classes, 14 Section II Championships, and 30 seasons of graduated alumni rosters (Classes of 1994–2026 only).
- **Interactive Championship Honor Roll (`/about/alumni`):** Added a 4-stat trophy strip, 3 tabbed views (`NY State Champions`, `National & International`, `NYS Medals & Section II`), and instant search across athletes, boat classes, and years.
- **Graduated Alumni Rosters Archive & First Legacy Rower Spotlight (`/about/alumni`):** Added a collapsible, searchable 30-season roster directory with instant name highlighting (strictly excluding current high school classes `'27` and `'28`, which remain private in `Current_Athletes_Audit`) and a multi-generational spotlight honoring first legacy rower Isabel Sisson '20 and founding member Emily (Delgado) Sisson '94.

---

## [0.6.0] — 2026-12-19 *(Beta — Phase 2: Photo-Ready Named Fleet & Shell Review)*

### Added
- **Interactive `/about/fleet` Showcase (`src/pages/about/fleet.astro` & `src/data/fleet.json`):** Cataloged all 22 named/dedicated BHRA racing shells (from the 1990 Vespoli Challenger *Harry J Darling* through the 2023 *Dan & Donica Anderson* 30th Anniversary dedications) plus early Union College hand-me-downs (*Atalanta*, *Peter B. Schwab '93*, *Roger H. Hull*), with live boat-class filters (`Eights`, `Quads & Fours`, `Small Boats`), search, and boat dedication CTA.
- **Google Drive `photos/fleet/` Sync (`scripts/sync-cms.mjs`, `src/lib/cms.ts`, `00_README_Photos_Guide.md`):** Created the `photos/fleet/` folder in Google Drive and wired build-time WebP optimization (supporting both single shell photos and multi-photo subfolders per boat) so volunteers can drop in shell photos without code changes.
- **Site-Wide Navigation & Cross-Links:** Added **Our Named Fleet** to the `About` header dropdown, `/about` hub cards, `/about/history` Named Fleet CTA, `/support`, and the `/banquet` tour playlist.

---

## [0.5.0] — 2026-12-19 *(Beta — Phase 1: 30th Anniversary Heritage, Boathouse Story & Live Sheet Fixes)*

### Added
- **Overhauled `/about/history` Heritage Hub:** Added *The Making of a Boathouse* 4-chapter story (1993–2011), expanded 10-milestone timeline, Harry Darling's founding principles callout, the **Dan & Donica (Nalbert) Anderson '01** 30th Anniversary Boat Dedication spotlight, accurate cards & pull-quotes for all 5 anniversary speakers, a 6-shell **Named Fleet** preview, and the **BHRA Club Presidents (1993–Present)** & *Coaches From Within* leadership roll.
- **Current-Athlete Permission Audit Tab (`Current_Athletes_Audit`):** Added a private audit tab inside `BHROW_Programs_and_Coaches` pre-populated with the Class of `'27` and `'28` athletes from *BHRA History 2023* (excluded from public rendering pending permission review).

### Changed
- **Standardized Matthew Kochem '04 Credentials:** Updated site pages (`/about/alumni`, `/about`, `/rowers/recruiting`), `scripts/sync-cms.mjs`, local seeds, and live Google Sheets (`BHROW_Programs_and_Coaches`, `BHROW_Collegiate_Alumni`) to **U.S. National Team & 3× World Rowing Championships (2009–2011, Men's Lightweight 8+)**.
- **Fixed Misattributed Alumni Quote & Enriched Bios (Live Sheets + Seeds):** Restored Martha Flacke's closing quote to Martha on `/about/history`, added Dr. Stephen Ives '01's actual 30th Anniversary quote and Skidmore College credentials, upgraded verified bios for Sean Jackson '17, Matteo Rossini '22, Nate Friedman '21, James Flacke '08, and Paul Rouis, and expanded the **Judson Lee Rudgers Scholarship** impact copy (`20+` rowers assisted) in `BHROW_Sponsors_and_Support`.

---

## [0.4.3] — 2026-12-05 *(Beta — Collegiate Alumni & Schools Managed via Google Sheets CMS)*

### Added
- **Workbook 5 (`BHROW_Collegiate_Alumni`) in Drive `cms/`:** Created a native Google Sheet with `Schools` (55 programs) and `Alumni` (114 rows) tabs inside `BHROW Website/cms/`.
- **Automatic Live CMS Sync (`scripts/sync-cms.mjs`):** Auto-discovers `BHROW_Collegiate_Alumni` inside `cms/` during every build, automatically recomputes each school's alumni class years and counts from the `Alumni` tab, and publishes updates directly to `/rowers/recruiting` and `/about/alumni`.

---

## [0.4.2] — 2026-12-04 *(Beta — CrewLAB Sponsor Copy Cleanup)*

### Changed
- **CrewLAB Sponsor Copy (`/regatta` & `sponsors-and-support.json`):** Removed `"3-Year Event Sponsor"` / `"3-year sponsor"` wording from CrewLAB sponsor copy.

---

## [0.4.1] — 2026-12-04 *(Beta — 100% Authentic BHROW Photography & Regatta Archives)*

### Changed
- **Zero Canned / Stock Photos Site-Wide:** Deleted all 8 legacy placeholder images from `public/images/` and updated `/`, `/about`, `/regatta`, and `/rowers/schedule` so every hero, highlight, boathouse, and regatta thumbnail pulls exclusively from real BHROW Google Drive photos or verified BHROW photography.
- **Populated Drive Regatta Archives (`photos/regattas/`):** Added real BHROW DSLR & Mohawk River photo folders for `2026-head-of-the-fish` (6 photos), `2026-head-of-the-genesee` (4 photos), and `2026-mohawk-fall-classic` (4 photos).

---

## [0.4.0] — 2026-12-04 *(Beta — Promo Deck Tier A/B Photography & National Racing Reach)*

### Added
- **Program & Championship Photography (`public/images/`):** Added 6 optimized WebP photos from the BHRA promo deck across `/programs/learn-to-row` (`ltr-carrying-shell.webp`, `youth-rower-shoulder.webp`), `/programs/summer` (`sculler-bhra-blades.webp`, `henley-boys-2x.webp`), and `/programs/spring` (`nys-medalists-boathouse.webp`, `bhra-crew-sign-oar.webp`).
- **National & International Racing Proof Points (`/about`, `/programs/spring`, `/programs/summer`, `/rowers/recruiting`):** Added **USRowing Youth National Championships (Sarasota, FL)** and **Royal Canadian Henley (St. Catharines, ON)** alongside **35+ New York State Championships** and **Scholastic Nationals**.

---

## [0.3.3] — 2026-12-04 *(Beta — Athletes & Alumni Directory Across 26 Class Years)*

### Added
- **Full Athletes & Alumni Directory (`/rowers/recruiting`):** Loaded all **111 BHRA collegiate & national team alumni** across **26 graduation years (Class of 1997 through Class of 2026)**, merged seamlessly with coach-curated bio/quote profiles from the Google Sheet, with live search (by athlete name, college, or class year) and an **Expand All / Collapse All** toggle.

### Changed
- **Removed `"Opt-In"` Copy (`/rowers/recruiting`):** Renamed **"Opt-In Athlete & Alumni Bios"** to **"Athletes & Alumni"** and updated page descriptions and privacy copy to sound natural and welcoming to families.

---

## [0.3.2] — 2026-12-04 *(Beta — Authentic Concept2 Big Blade / Hatchet Crew Oars)*

### Changed
- **Collegiate Destinations Wall Oar Silhouette (`CollegiateDestinationsWall.astro`):** Replaced the symmetrical paddle placeholder SVG with an authentic asymmetrical **Concept2 Big Blade / Hatchet** silhouette (`25×52 cm` proportions with carbon loom, flared throat, deep asymmetrical spoon, and angled cleaver tip) across all 55 programs.

---

## [0.3.1] — 2026-12-04 *(Beta — 2024–2026 Recent Collegiate Alumni Update)*

### Added
- **6 New / Updated Collegiate Wall Programs (55 total):** Added **Sacred Heart University** (`'25`), **Embry-Riddle Aeronautical University** (`'25`), **Loyola University Maryland** (`'25`), **Hobart College** (`'24, '25`), and **University of Rhode Island** (`'25`), and separated **University at Albany (NCAA DI)** (`'26`) from the historical **University at Albany (Club)** (`'99, '02, '04`) program.
- **Updated Alumni Years:** Added Class of 2024–2026 graduation years for **High Point University** (`'26`), **Marist University** (`'24`), and **University of New Hampshire** (`'25`), updating the stats strip to `110+ Collegiate Alumni` and `NCAA DII / DIII`.

---

## [0.3.0] — 2026-12-04 *(Beta — Boathouse Specs, Promo Photos & Collegiate Oar-Blade Wall)*

### Added
- **Interactive Collegiate Destinations Oar-Blade Wall (`/rowers/recruiting` & `/about/alumni`):** Launched the 49-program **"Where BHRA Alumni Row"** showcase featuring original geometric SVG rowing blades in each school's colors (auto-upgrading if logos are added to `photos/colleges/`), division filter pills (`NCAA DI / IRA`, `NCAA DIII`, `Collegiate Club`, `US National Team`), live search by school or graduation year, BHRA alumni class years on every card, and direct links to each college's official rowing/crew website.
- **Boathouse, Gym & Marathon Row Photography:** Added optimized WebP photography from the BHRA promo deck for the Alplaus Boathouse shell bay (`boathouse-shell-bay.webp`), the Patrick C. Breslin Strength Training Facility (`breslin-strength-facility.webp`), and the Marathon Row at Erie Canal Lock 12 (`marathon-row-lock-12.webp`) across `/about`, `/programs/winter`, and `/support`.

### Changed
- **Facility & Fleet Specs:** Added concrete specs across `/`, `/about`, `/programs/winter`, and FAQs — **3-bay, 12,000 sq ft** boathouse, **50+ rowing shells**, **150+ oars**, **200+ ft launch docks**, **28 Concept2 rowing machines**, **8 stationary bikes**, **4 Olympic barbell platforms**, and free weights.
- **Boathouse Drive Time:** Updated drive time from BH-BL schools to **10–15 minutes** site-wide.
- **Marathon Row Put-In:** Added the **Schoharie Crossing** put-in location to `/programs/fall` and `/support`.
- **Pre-Launch Beta Alumni Profiles:** Relaxed the `opt_in_confirmed` gate during pre-launch beta review on `/rowers/recruiting` and `/about/alumni` so active profiles display while the board finalizes launch policies.

---

## [0.2.0] — 2026-12-03 *(Beta — Head Coach Walkthrough & Fall Kickoff Update)*

### Added
- **Live Mohawk River Conditions Dashboard (`/conditions`):** Bookmarkable real-time river and wind page powered by the modernized **USGS Water Data OGC API v1** (Freemans Bridge station `01354500`: gage height, streamflow, and mean water velocity), **Open-Meteo** live Alplaus wind speed, gusts, compass direction, temperature, and hourly wind outlook, plus **NWS Albany** active weather alerts and direct official fallback links.
- **Boathouse Drop-Off & Pickup Safety Guide (`/about#boathouse-pickup`):** Added Maritime Center Dr traffic flow rules (line up before the buoy until your rower texts, pull into the gravel turnaround, and stay out of the private Synervation Physical Therapy parking circle) alongside the WebP-optimized aerial turnaround diagram (`public/images/boathouse-pickup-map.webp`).
- **Why CrewLAB Highlights (`/programs` & `/rowers`):** Added parent and athlete CrewLAB benefits (tagged practice video, daily wellness check-ins, SafeSport parent visibility, time-critical weather/practice alerts, and unified registration/e-waivers/payments).
- **4 Official BHRA Committees & Family Volunteering (`/about/coaches#committees` & `/rowers`):** Surfaced the Boathouse, Merchandise, Regatta, and Events/Fundraising committees along with no-experience-needed family volunteer roles.
- **Collegiate Destinations Wall & Launch Toggle (`/rowers/recruiting`):** Added a CMS/Drive-ready **"Where BHRA Alumni Row"** logo/blade showcase (`photos/colleges/`), graduation-year grouped opt-in athlete bios, and a `show_recruiting_page` toggle in `Site_Config`.
- **Mohawk Fall Classic CrewLAB Sponsorship (`/regatta`):** Added a **"Sponsored by CrewLAB · 3-Year Event Sponsor"** hero badge (with synced logo slot), Friday/Saturday setup + Sunday race-day volunteer copy, and Regatta Director Melissa Sargent.
- **Program Director Contact Routing:** Added `email_program_director` (`sjackson@bhrow.com`, Sean Jackson) across `/contact`, Footer, and `/rowers/recruiting`.
- **5-State Program Status Badges & Chronological Season Sorting:** Added date-driven chronological sorting (`start_date` / `end_date` in the `Programs` Sheet), visual month ranges on the homepage schedule, and semantic badges for `Open`, `Closing Soon`, `In Progress`, `Coming Soon`, and `Closed`.
- **Site Versioning & Changelog:** Added beta versioning (`v0.2.0-beta`) to `package.json`, `/build-info.json`, and the site footer linking directly to this changelog.

### Changed
- **Youth + Masters Positioning:** Updated homepage hero, split program funnel, navigation, and program copy to feature both **Youth (grades 7–12)** and **Masters** athletes prominently, standardizing `"Adult"` → **`"Masters"`** site-wide with USRowing 21+ / BHRA 18+ explanatory copy and `/programs/masters` 301 redirects.
- **Club History Essay (`/about/history`):** Updated `#origins` with founder Harry Darling's revised essay (`HISTORY updated.pdf`), correcting ECAC to **Erie Canal Athletic Club**, adding the `12,000 sq ft` boathouse, `200+ ft` docks, `33 years`, 7.5-mile Spartan Sweepstake → Mohawk Fall Classic origin, 2-year modified sculling, and `35+ New York State Championships`, while preserving `#30th-anniversary` intact.
- **Streamlined Registration Checklist & CrewLAB Gating (`ProgramDetail.astro`):** Removed the retired paper Medical Treatment PDF (now e-signed inside CrewLAB) to create a cleaner **3-Step** Spring checklist and **2-Step** off-season checklist; gated active CrewLAB buttons so bare `crewlab.io` or closed/upcoming windows show a clear pending state; added a confidential **Judson Lee Rudgers Scholarship** callout beneath dues on Spring & Fall pages.
- **Clickable Homepage Regatta Scoreboard (`/`):** Added direct `Official Results ↗`, `Regatta Central ↗`, `Regatta Hub →`, and `Schedule & Photos →` links on the homepage Upcoming & Recent Results tabs.
- **Verified Club Metrics & Roster Sync:** Updated active rowers to **`75+`**, river stretch to **`10 Miles`** (fixing all `12 miles` references), dock length to **`200+ ft`**, primary gauge to **Freemans Bridge (`01354500`)**, and synced seed data with verified 2026–27 Board Officers (`Martin Rodgers`, `Pavlo Zadarej`, `Laura Jewell`, `Ailene Cavaliere`), Coaches (`Sean Jackson '17`, `Matteo Rossini '22`, `Emma Maturo`, `Nate Friedman`), and Fall 2026 regattas.
- **Alumni Medalists Cleanup (`/about/alumni`):** Automatically hides the Medalists section when no verified active podium rows exist.
- **CMS Resilience & Drive Guides:** Deep-merged nested CMS configs (`siteConfig`, `mohawkFallClassic`) over seed defaults in `src/lib/cms.ts`, and updated `planning/drive-readmes/` with Head Coach photography standards and athlete photo consent policies.

### Removed
- Retired paper **Authorization for Medical Treatment of Minors (PDF)** from Program Registration Checklists and `/rowers#forms` (handled electronically in CrewLAB).
- Removed Rexford USGS gauge (`01355475`) in favor of Freemans Bridge (`01354500`).

---

## [0.1.0] — 2026-12-01 *(Initial Beta Preview)*

### Added
- Built initial 20-page static **Astro + Tailwind CSS v4** BHROW website deployed on **Cloudflare Workers Static Assets** (`https://bhrow-website.lessthansammy.workers.dev/`).
- Connected zero-code build-time CMS syncing 4 role-scoped Google Sheets workbooks and 7 Google Drive photo/document folders via `scripts/sync-cms.mjs`, with automatic Sharp WebP resizing, API retry/backoff, and build-abort safety guard.
- Added `"BHROW Website → Publish Site Now"` Apps Script trigger, weekly GitHub Actions publish workflow, `/build-info.json` build metadata, 28 legacy `bhrow.com` 301 redirects, and volunteer Google Drive README guides.
- Replaced starter/AI images with authentic BHRA team photography and completed Impeccable design/accessibility hardening across desktop and mobile.
