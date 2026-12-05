# BHROW Website — Project Handoff & Remaining Steps

**Last Updated:** 2026-12-05  
**Version:** `v0.4.3-beta`  
**Repo:** `LessThanSammy/bhrow-website` (branch `main`)  
**Live Preview:** `https://bhrow-website.lessthansammy.workers.dev/`  
**Target Launch:** Prior to **Spring Registration** (pre-March preseason)  
**Original Plan Reference:** `planning/06_launch_roadmap.md`

---

## 1. Current State Snapshot (Ready for Future Conversations)

### Live Infrastructure & Exact IDs
* **Hosting:** Cloudflare Workers (Static Assets via `wrangler.jsonc`, `assets.directory = "./dist"`, zero-cost static hosting)
* **Build Command:** `npm run build` (`node scripts/sync-cms.mjs && astro build`) — verified ~80s end-to-end with automatic Sharp WebP conversion, retry/backoff on Google API 5xx, and build-abort safety guard (keeps last good site live on any major Sheet error).
* **Service Account (Read-Only):** `bhrow-website-reader@stellar-depth-516323-r3.iam.gserviceaccount.com`
* **Club Google Drive Root (`webmaster@bhrow.com` → `BHROW Website`):** `1_WJdeO-3aAWmgR3ZWaaz5l06aLOj2hIU`
  * `cms/` (`1rBBTFdo9uQmFCgUrZinz8K6fie_WBCS4`) — includes `00_README_CMS_Guide` Google Doc + 5 native Sheets:
    * `SHEET_ID_SITE_AND_NEWS` = `11wL3idLbYY4-XLUpSVvaE5mcb4GeVTl0lD8JjyhLdYc` (`BHROW_Site_and_News`)
    * `SHEET_ID_PROGRAMS_AND_COACHES` = `1nhRwcMGF2GuEB4sf6Bt6BqvOLZOCsFy9eRTJdRTq2Gg` (`BHROW_Programs_and_Coaches`)
    * `SHEET_ID_REGATTAS_AND_RESULTS` = `1JIIHQ9eHGAHSrl-s7x5bFETArRKkEFbW_jYDBrfompo` (`BHROW_Regattas_and_Results`)
    * `SHEET_ID_SPONSORS_AND_SUPPORT` = `1TtnWBmA6XxkoI9plkz4I6y74Vjx81FLME_VbEhkUFOc` (`BHROW_Sponsors_and_Support`)
    * `SHEET_ID_COLLEGIATE_ALUMNI` = `1GpPGrrLHACre7TjAHwr5yumw_Tx2PE5_X2dbZnZ6jVQ` (`BHROW_Collegiate_Alumni` — `Schools` + `Athlete` tabs; also auto-discovered by name inside `cms/` if unset)
  * `photos/` (`1y2sQBnlnskFpZs7-VkiK5kCj_hAjgous`) — includes `00_README_Photos_Guide` Google Doc + `hero/`, `highlights/`, `boathouse/`, `coaches/`, `sponsors/`, `colleges/`, `regattas/`, `athletes/`, `brand/`
  * `documents/` (`1B5ZQodacnzvXih1_RYaK0z0afEBS6_9m`) — includes `00_README_Documents_Guide` Google Doc + `bhra-handbook.pdf` *(paper `medical-treatment-of-minors.pdf` retired — waivers e-signed in CrewLAB)*

### Quality & Craft Status
* **Impeccable Critique & Technical Audit:** Upgraded from `17/36` Design & `11/20` Technical → **`34/36 (94.4%)` Design** & **`19.5/20 (97.5%)` Technical** (`0` live desktop / `0` live mobile / `0` `src/` detector findings).
* **Brand & Tech Guardrails:** Always spell **`CrewLAB`** (capital `LAB`); keep Spartan Maroon (`#551825`) & White + restrained Gold (`#FFC72C`); `Barlow Condensed` + `IBM Plex Sans`; live CMS JSON loaded via Vite `import.meta.glob('../data/live/*.json', { eager: true })` in `src/lib/cms.ts` (zero `node:fs` runtime calls).

---

## 2. Completed Against Original Plan (Milestones 1–4 + M5 Engineering)

- [x] **Milestone 1:** Harvested Wix & legacy `bhrow.com` content/media, locked in official BHRA Spartan crests (`bhra-crest.webp`, `bhra-full-crest.webp`, `favicon.png`), provisioned `webmaster@bhrow.com` Drive CMS + 4 populated Sheets + PDFs.
- [x] **Milestone 2:** Scaffolded Astro + Tailwind CSS v4 + Sharp, Latin-only fonts, responsive accessible Header/Mobile Drawer, Announcement Ribbon, Footer, `404.astro`, and 28 legacy 301 redirects (`public/_redirects`).
- [x] **Milestone 3:** Built all **22 static pages** (`/`, `/404`, `/programs` + 6 season pages, `/regatta`, `/conditions`, `/rowers` + `/schedule`, `/faqs`, `/recruiting`, `/about` + `/coaches`, `/history`, `/alumni`, `/support`, `/contact`, plus unlisted `/banquet` showcase).
- [x] **Milestone 4 (Core Sync):** Built & verified live Google Sheets + Drive sync (`scripts/sync-cms.mjs`) on Cloudflare Workers across all **5 Workbooks** and **8 Drive photo folders** (`hero`, `highlights` with per-load random 4-photo shuffle, `boathouse`, `coaches`, `sponsors`, `colleges`, `regattas/<slug>`, `athletes`).
- [x] **Beta Iterations (`v0.2.0`–`v0.4.3`):** Completed Head Coach walkthrough updates (Youth + Masters positioning, 5-state date-driven program badges, CrewLAB deep-link gating, 4 Club Committees, retired paper Medical PDF), live `/conditions` river & wind dashboard (USGS Freemans Bridge `01354500`, Open-Meteo, NWS Albany), interactive Collegiate Destinations Oar-Blade Wall (55 programs, Concept2 Big Blade SVG, 111+ alumni across 26 class years synced from `BHROW_Collegiate_Alumni`), 100% authentic BHROW photography (zero canned/stock images), CrewLAB sponsor copy cleanup, and unlisted `/banquet` showcase page with feedback QR code.
- [x] **Volunteer Documentation:** Created & uploaded `00_README_CMS_Guide`, `00_README_Photos_Guide`, and `00_README_Documents_Guide` as Google Docs inside the 3 Drive folders (backed up in `planning/drive-readmes/`).

---

## 3. Remaining Steps (Checklist to Launch)

### A. Publish Automation & Infrastructure (~15 min — One-Time Setup)
- [x] **Create Cloudflare Deploy Hook:** Cloudflare Dashboard → Workers & Pages → `bhrow-website` → **Settings → Builds → Deploy hooks** → `BHROW CMS Publish` on branch `main`.
- [x] **Install `"BHROW Website → Publish Site Now"` Button in Original 4 Sheets:** Open each Sheet in `BHROW Website/cms/` → **Extensions → Apps Script** → paste `scripts/apps-script/publish-site-now.gs`, paste your Deploy Hook URL on line 9, Save, and authorize once.
- [ ] **Install `"BHROW Website → Publish Site Now"` Button in 5th Sheet (`BHROW_Collegiate_Alumni`):** Confirm the same Apps Script menu is installed on Workbook 5.
- [x] **Enable Weekly Automatic Publish:** Added `CLOUDFLARE_DEPLOY_HOOK_URL` secret on GitHub (`LessThanSammy/bhrow-website`) and verified `.github/workflows/weekly-publish.yml` via live test run.
- [ ] *(Optional)* **Connect Native Contact Form Relay:** Deploy `scripts/apps-script/contact-form.gs` as a Google Apps Script Web App (`info@bhrow.com`) and paste the URL into `BHROW_Site_and_News → Site_Config → contact_apps_script_url`. *(Until then, `/contact` cleanly discloses direct-email mode and opens a pre-filled email.)*
- [ ] **Tidy Drive Share List:** Remove the old typo `hrow-website-reader@stellar-depth-516323-r3.iam.gserviceaccount.com` and unused `bhrow-website-reader@bhrow.com` entries from the `BHROW Website` root folder.

### B. Club Content & Media Population (Milestone 5 — Edit in Google Sheets & Drive)
- [ ] **CrewLAB Links:** Paste live season-specific CrewLAB registration URLs into `BHROW_Programs_and_Coaches → Programs` and club login URL into `BHROW_Site_and_News → Site_Config`.
- [ ] **Spring BH-BL School Registration Link:** Confirm FamilyID/ArbiterSports URL for Step 1 of `/programs/spring`.
- [ ] **Treasurer Venmo & Tax Receipt Review:** Confirm whether BHRA has an official Venmo Charity Profile, confirm 501(c)(3) receipt wording on `/support`, and replace `@BHRA-Rowing-TBD` in `Site_Config` with the live handle (auto-reveals the Venmo box on `/support`).
- [ ] **Uniform & Merch Stores:** Replace `#uniform-store-tbd` and `#merch-store-tbd` in `Site_Config` and `Resources`.
- [ ] **Public Google Calendar:** Get the public read-only BHRA website calendar embed URL from the Club President and paste into `Site_Config → google_calendar_embed_url`.
- [ ] **Instagram Feed (Optional):** Connect `@ROWBHRA` on Behold.so and paste `behold_feed_id` into `Site_Config` (or keep the auto-shuffling `photos/highlights/` 2×2 grid!).
- [ ] **2026–27 Coaches & Board:** Verify roster/bios in `BHROW_Programs_and_Coaches → Coaches_Board` and drop coach headshots into `photos/coaches/`.
- [ ] **Sponsors & Logos:** Add active local sponsors to `BHROW_Sponsors_and_Support → Sponsors` and drop logos into `photos/sponsors/`.
- [ ] **Mohawk Fall Classic Assets:** Drop course map & site map PDFs into `documents/` (e.g., `mfc-course-map.pdf`), update `BHROW_Regattas_and_Results → Mohawk_Fall_Classic` with live Regatta Central, Rowtown, and volunteer signup URLs.
- [ ] **Additional Pro Photos:**
  - Drop 2–4 Alplaus Boathouse / dock / indoor gym photos into `photos/boathouse/`.
  - Upload full regatta archives to **Google Photos** and paste album URLs into `Regattas`, plus drop top 6–12 highlight shots into `photos/regattas/<slug>/`.
  - Add Junior/Senior/Alumni photos to `photos/athletes/` as bios are confirmed *(confirm launch policy for `opt_in_confirmed` gating before `v1.0.0`)*.

### C. Board QA & `bhrow.com` Domain Cutover (Milestone 6 — Pre-Spring Registration)
- [ ] **Board & Coach Preview QA:** Share `https://bhrow-website.lessthansammy.workers.dev/` with Board/Coaches; test on iPhone & Android.
- [ ] **Locate `bhrow.com` Registrar Login** and **SNAPSHOT ALL EXISTING DNS / MX / SPF / DKIM / DMARC RECORDS** before changing anything *(CRITICAL: `@bhrow.com` Google Workspace email is confirmed active!)*.
- [ ] **Attach Custom Domains in Cloudflare:** Add `bhrow.com` and `www.bhrow.com` to `bhrow-website` in Cloudflare, verify HTTPS certificate & canonical redirect.
- [ ] **Enable Cloudflare Web Analytics:** Turn on free privacy-first Web Analytics in Cloudflare Dashboard once `bhrow.com` is on Cloudflare DNS.
- [ ] **Verify Live 301 Redirects:** Test key legacy `bhrow.com` URLs from `public/_redirects` after DNS cutover.
- [ ] **Cancel/Archive Legacy Wix & WordPress Hosting** once `bhrow.com` is confirmed stable for 48 hours.
