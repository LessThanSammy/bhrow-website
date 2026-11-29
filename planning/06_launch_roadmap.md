# Phase 6: Build Milestones, Content Gaps & Launch Roadmap

**Status:** Approved (v1)  
**Date:** 2026-11-29  
**Repo:** `LessThanSammy/bhrow-website`  
**Target Launch Window:** Prior to **Spring Registration** (pre-March preseason; board preview live on `*.pages.dev` well ahead of cutover)

---

## 1. Account & Infrastructure Prerequisites (Parallel Track)

These administrative items can happen in parallel while we build the site against seed data:

| Item | Owner | Status | Notes |
| :--- | :--- | :--- | :--- |
| **`bhrow.com` Domain Registrar & Email MX Check (CRITICAL)** | Club President / Webmaster | ⏳ Awaiting President Confirmation | **Do not forget!** Confirm `@bhrow.com` email runs on Google Workspace (not legacy WordPress host) and snapshot all DNS/MX/SPF/DKIM records *before* touching nameservers at M6. |
| **Venmo Charity Profile & 501(c)(3) Receipt Review** | Treasurer / Webmaster | ⏳ Review with Treasurer | Verify whether BHRA's Venmo is an official Venmo Charity Profile, grab official handle + QR code, and confirm tax receipt wording on `/support`. |
| **Club Google Cloud `webmaster` Account** | Club Admin / Webmaster | 🔄 In Progress | Club already has Google Cloud; once `webmaster` account is active, create the free read-only **Google Service Account** for build-time Sheets & Drive sync. |
| **Free Cloudflare Account + Web Analytics** | Webmaster | ⏳ To Create | Free tier (`dash.cloudflare.com`) — connect `LessThanSammy/bhrow-website` for automatic deploys, preview URLs, Deploy Hook, and **Cloudflare Web Analytics**. *(Step-by-step guide will be provided at M4.)* |
| **BHRA Public Website Google Calendar** | Club President | ⏳ Requested | Dedicated public read-only calendar for `/rowers/schedule` (keeps internal board/coach calendars private). |
| **Spring 4-Step Checklist Details** | Coaches / Webmaster | ⏳ Confirm Link | Verify BH-BL Online School Registration URL (FamilyID/ArbiterSports) for Step 1 of `/programs/spring` (4 steps: BH-BL School Reg → CrewLAB → USRowing `XA7BH` → Medical PDF). |

---

## 2. Build Milestones (Phased Execution)

### Milestone 1 — Media Harvest & Drive CMS Setup
- Download all **30 Wix Harmony images** + pull existing `BHROW_Redesign/images/` and PDFs so nothing depends on Wix.
- Review harvested logo files and lock in the official BHRA header/footer/favicon logo.
- Create independent Drive folder `Antigravity/bhrow-website/` (`cms/`, `documents/`, `photos/`).
- Populate initial seed data for all **4 role-scoped Google Workbooks** using verified copy from `planning/legacy_site_audit.md` and `planning/bhrow_site_audit.md`.

### Milestone 2 — Astro + Tailwind Scaffold & Design System
- Initialize **Astro + Tailwind CSS** in `LessThanSammy/bhrow-website`.
- Configure design tokens (Spartan Maroon `#551825`, Lighter Maroon `#7A2336`, White, Warm Stone `#F7F5F5`, Charcoal `#1A1718`, restrained Gold `#FFC72C`), `Barlow Condensed` + `Inter` fonts, `BaseLayout`, `AnnouncementRibbon`, responsive Header/Mobile Drawer, Footer, and `public/_redirects`.

### Milestone 3 — Core Pages Build (19 Routes on Seed Data)
- Build Homepage (7-band editorial flow: Announcement Ribbon, Full-Bleed Hero Rotator, New vs. Experienced Split Funnel, Next-Regatta Countdown + Upcoming/Results Toggle, Boathouse + Stat Bar, Latest News + Instagram Strip, Sponsors & CrewLAB Partner Strip).
- Build `/programs` + all 6 dedicated subpages (`/learn-to-row`, `/fall`, `/winter`, `/spring`, `/summer`, `/adult`) with standardized 3-Step Registration Checklist.
- Build **Mohawk Fall Classic Regatta Hub** (`/regatta`) using the 3-audience layout (Competitors/Coaches, Spectators/Parking, Volunteers).
- Build **Rowers & Families** (`/rowers`, `/rowers/schedule`, `/rowers/faqs`, `/rowers/recruiting`), **About** (`/about`, `/about/coaches`, `/about/history`, `/about/alumni`), **Support** (`/support` — Venmo/Check, Marathon Row, Judson Lee Rudgers Scholarship, Sponsors), and **Contact** (`/contact`).

### Milestone 4 — Live Google Sheets & Drive Sync + Publish Automation
- Build & test `scripts/sync-cms.mjs` (read-only Google Service Account → validated JSON, WebP/AVIF optimized images from `photos/hero/` & `photos/regattas/<slug>/`, PDFs into `public/docs/`).
- Deploy **Google Apps Script** for native Contact Form (`/contact` → `info@bhrow.com` + Sheet log).
- Add **`BHROW Website → Publish Site Now`** Apps Script button to the 4 CMS workbooks + `.github/workflows/weekly-publish.yml` (weekly scheduled Cloudflare Pages deploy hook).

### Milestone 5 — Content Population, Polish & Board QA
- Swap placeholder links/copy for live club inputs (tracker below) page-by-page.
- Deploy live preview on Cloudflare Pages (`bhrow-website.pages.dev`) for Board & Coach review.
- Mobile-first QA (iPhone/Android), accessibility contrast check, broken-link check, Lighthouse performance check (target 95+).

### Milestone 6 — Domain Cutover & Volunteer Handoff
- Cut `bhrow.com` DNS over to Cloudflare Pages (double-checking email MX records remain intact).
- Verify HTTPS certificate, `www.bhrow.com` → `bhrow.com` canonical redirect, and all 15 legacy 301 redirects.
- Deliver a concise **1-Page Volunteer Editor Guide** (how to update Sheets, upload regatta photos, replace PDFs, and click *Publish Site Now*).

---

## 3. Club Content Inputs Tracker (Fill Iteratively During Build)

| Input Needed | Target Page(s) | Current Fallback | Status |
| :--- | :--- | :--- | :--- |
| Official BHRA Logo selection | Header / Footer / Favicon | Harvested Wix / Drive logos | ⏳ Pick from harvested set |
| Live **CrewLAB** registration URLs (by season) & club login URL | `/programs/*`, `/rowers` | `https://www.crewlab.io/` | ⏳ Collect per season |
| Official **Venmo** handle & optional QR image | `/support` | Placeholder + PO Box 248 Check | ⏳ Collect from Treasurer |
| External **Uniform Store** & **Merch Store** URLs | `/rowers`, Footer | Placeholder links | ⏳ Collect |
| Verified **2026–27 Coaches & Board** roster, bios & headshots | `/about/coaches` | Legacy `bhrow.com` roster | ⏳ Confirm with Board |
| **BHRA Public Website Calendar** embed ID | `/rowers/schedule` | Sheet-driven Regatta schedule | ⏳ From President |
| `@ROWBHRA` Instagram widget ID (Behold.so) | `/` (Home) | Follow `@ROWBHRA` card | ⏳ Connect at M5 |
| Club photographer high-res **Hero** & **Regatta** photos | `/`, `/rowers/schedule`, `/regatta` | Harvested Wix/Drive 8+ photos | ⏳ Drop into `photos/hero/` |
| Active **Sponsors** list, logos & impact notes | `/`, `/support` | CrewLAB + placeholder sponsors | ⏳ Collect from VP Fundraising |
| Updated **2026–27 Handbook** & **Mohawk Fall Classic** maps | `/rowers`, `/regatta` | Legacy PDFs in Drive | ⏳ Drop into `documents/` |
