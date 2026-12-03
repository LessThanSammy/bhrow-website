# Changelog

All notable updates to the Burnt Hills Rowing Association (BHROW) website are tracked here for board members, coaches, and volunteers to review.

> **Versioning Convention:** Pre-launch beta previews use **`0.x.y`** semantic versions (displayed in the site footer and `/build-info.json`). Version **`1.0.0`** will mark the official public launch and `bhrow.com` domain cutover.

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
