# Phase 5: Technical Architecture, Hosting & Auto-Publish

**Status:** Approved (v1)  
**Date:** 2026-11-29  
**Repo:** `LessThanSammy/bhrow-website`

---

## 1. Core Technology Stack (\$0/Month Recurring)

| Layer | Choice | Rationale |
| :--- | :--- | :--- |
| **Frontend Framework** | **Astro + Tailwind CSS** | Zero-JS static HTML by default, built-in Sharp image optimization (WebP/AVIF), fast mobile loads at the river, tiny interactive islands only where needed. |
| **Hosting & CDN** | **Cloudflare Pages** | \$0/month, unlimited bandwidth, global edge CDN, automatic GitHub deploys + PR preview URLs, native `_redirects` for legacy `bhrow.com` 301s, free HTTPS, built-in Deploy Hook. |
| **Source Control** | **GitHub (`LessThanSammy/bhrow-website`)** | Clean code ownership for technical maintainers + Antigravity AI coding workflow. |
| **CMS & Media Auth** | **Read-Only Google Service Account** | Free, stored as an encrypted secret in Cloudflare Pages / GitHub Actions. Share `Antigravity/bhrow-website/` with the service account email (`Viewer` role) — no public "Anyone with link" sharing required. |
| **Contact Form Backend** | **Google Apps Script Web App** | \$0/month serverless endpoint: validates honeypot, emails `info@bhrow.com`, logs submission to a Sheet tab. |
| **Instagram Feed** | **Behold.so (Free Tier) + Drive Fallback** | Auto-displays `@ROWBHRA` posts on the homepage; automatically falls back to `photos/highlights/` strip if widget auth ever fails. |
| **Analytics** | **Cloudflare Web Analytics** | \$0/month, zero cookies (no cookie-consent banner required), built into Cloudflare Pages — directly tracks our Phase 1 traffic growth goal. |

---

## 2. Build-Time Data & Media Pipeline (`scripts/sync-cms.mjs`)

Nothing relies on fragile runtime `drive.google.com/uc?id=...` URLs or client-side Google Sheets fetches. Everything is fetched, validated, and baked into static assets at build time:

```mermaid
flowchart LR
    GS["4 Google Sheets Workbooks"] --> Sync["scripts/sync-cms.mjs"]
    GD["Google Drive (photos/ & documents/)"] --> Sync
    Sync --> Data["src/data/*.json (validated)"]
    Sync --> Assets["src/assets/drive/* (WebP/AVIF via Astro)"]
    Sync --> Docs["public/docs/*.pdf"]
    Data --> Build["Astro Static Build"]
    Assets --> Build
    Docs --> Build
    Build --> CF["Cloudflare Pages (bhrow.com)"]
```

### Resilience & Safety Rules (Stress-Tested)
1. **Two-Tier Schema Validation (Zero Broken Live Pages):**
   - *Minor issues* (blank optional cells, `"TBD"` dates, extra spaces): normalized/skipped cleanly with a build log warning.
   - *Major issues* (missing required tab, deleted/renamed required column header, unreachable workbook): **`sync-cms.mjs` aborts the build cleanly** with a clear error so Cloudflare Pages keeps the **last known good site live** with zero downtime.
2. **Smart Photo Build Guardrails:**
   - **Folder caps:** Max **5** Hero photos (`photos/hero/`), max **16** photos per regatta gallery (`photos/regattas/<slug>/`), max **6** per athlete bio (`photos/athletes/<slug>/`).
   - **Auto-resize & format safety:** Supported images (`.jpg`, `.jpeg`, `.png`, `.webp`) are resized to max **1600px** width and converted to WebP/AVIF at build time. Unsupported uploads (`.heic`, `.mov`, `.mp4`, giant raw files) are **cleanly skipped with a clear log warning** so a volunteer upload can never crash or bloat the build.
3. **Local Dev Mode:** Repo includes clean seed/cached JSON data (`src/data/seed/`) so developers and Antigravity can run `npm run dev` and `npm run build` locally even without live Google credentials.
4. **Clean Portability:** All 4 Google Sheet IDs and the root Google Drive Folder ID live in one small environment config (`.env` / Cloudflare Pages env vars). Moving from `Antigravity/bhrow-website/` to BHRA's official club Google Drive later only requires sharing the moved folder with the service account and updating 5 IDs.

---

## 3. Auto-Refresh & On-Demand Publish Workflow

### A. Weekly Scheduled Rebuild (Safety Net)
- A lightweight **GitHub Actions cron workflow** (`.github/workflows/weekly-publish.yml`) runs **once per week** (e.g., **Monday 5:00 AM ET**, right after weekend regattas) and sends an HTTP `POST` to the Cloudflare Pages **Deploy Hook URL**.

### B. On-Demand "Publish Site Now" Button (Instant Volunteer Control)
- A small **Google Apps Script** attached to the 4 CMS workbooks adds a custom menu item in Google Sheets:
  - **`BHROW Website → Publish Site Now`**
- Clicking it sends a `POST` request to the Cloudflare Pages Deploy Hook URL and shows a confirmation toast (*"Publish started! Your changes will be live on bhrow.com in ~2 minutes."*).
- Ideal for urgent announcement ribbons, opening seasonal CrewLAB registration, or posting Sunday afternoon regatta results/photos immediately.

---

## 4. Repository Layout (Planned)

```text
bhrow-website/
├── planning/                  # All planning docs & audits (01–06 + benchmarks)
├── scripts/
│   ├── sync-cms.mjs           # Google Sheets + Drive sync & validation
│   └── apps-script/           # Contact form & "Publish Site Now" Apps Script code
├── public/
│   ├── _redirects             # Legacy bhrow.com 301 redirect map
│   ├── docs/                  # Synced PDFs (handbook, medical form, regatta maps)
│   └── favicon.svg
├── src/
│   ├── assets/                # Synced & optimized images (hero, regattas, coaches, etc.)
│   ├── components/            # Reusable UI (Header, HeroRotator, Countdown, SplitFunnel, etc.)
│   ├── data/                  # Generated/seed JSON from Google Sheets
│   ├── layouts/               # BaseLayout (SEO, fonts, AnnouncementRibbon, Nav, Footer)
│   ├── pages/                 # All 19 routes (index, programs/*, regatta, rowers/*, about/*, support, contact)
│   └── styles/                # Tailwind config + Maroon/White/Gold design tokens
└── .github/workflows/
    └── weekly-publish.yml     # Weekly scheduled Cloudflare Pages deploy hook
```
