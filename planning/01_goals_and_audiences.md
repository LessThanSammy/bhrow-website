# Phase 1: Goals, Audiences & Boundaries

**Status:** Approved (v1)  
**Date:** 2026-11-29  
**Repo:** `LessThanSammy/bhrow-website`

---

## 1. Primary Goals (Priority Order)

1. **Recruit & Retain Youth Athletes (Top Priority):** Attract prospective 7th–12th grade rowers and their families, showcase a strong, vibrant rowing culture, and keep current athletes engaged across all four seasons. *(Youth programs carry higher strategic weight than Adult/Masters.)*
2. **Guide & Serve Families:** Make seasonal registration into **CrewLAB** effortless and give returning families one clear place for schedules, regatta details, handbooks, FAQs, uniform links, and volunteer info.
3. **Host & Promote the Mohawk Fall Classic Regatta:** Serve as the authoritative, easy-to-navigate hub for BHRA's signature home regatta — a major club fundraising and community showcase event.
4. **Support Fundraising, Sponsors & Adult/Masters:** Make supporting the club simple (Venmo/check, Marathon Row, Judson Lee Rudgers Scholarship, local sponsors) and maintain a clean home for Adult Masters & Learn-to-Row.

### 6-Month Success Criteria
- **Higher site traffic:** Significant increase in site visits, especially from prospective youth families and regatta attendees.
- **Fewer repetitive questions:** Noticeable drop in basic athlete/parent emails and messages asking about schedules, registration steps, what to wear, or regatta logistics.
- **Zero-friction operations:** Board members and coaches update seasonal/weekly content in Google Sheets & Drive without touching code, at \$0/month hosting cost.

---

## 2. Target Audiences & Brand Positioning

### Core Audiences
| Audience | Primary Jobs on `bhrow.com` |
| :--- | :--- |
| **Prospective Youth Families (7th–12th)** | Understand what rowing is, feel confident in safety/culture, see collegiate pathway, find Learn-to-Row or next season, click to register. |
| **Current Athletes & Parents** | Check announcements/news ribbon, upcoming regattas & calendar, team gear/uniform store, handbook/forms, volunteer info, and CrewLAB link. |
| **Visiting Regatta Teams & Spectators** | Access Mohawk Fall Classic course/site maps, directions, parking, schedule, Regatta Central registration, and live results. |
| **Donors, Alumni & Sponsors** | Donate simply via Venmo or check, learn about Marathon Row & Judson Lee Rudgers Scholarship, see sponsor impact. |
| **Adult / Masters Rowers** | Find Adult Learn-to-Row and Summer Masters schedules, what to bring, and `masters@bhrow.com`. |
| **Board Members & Coaches (Editors)** | Update news, regatta recaps, seasonal dates/pricing/links, and photos via Google Sheets & Drive. |

### Brand Voice & Visual Tone
- **Positioning:** A **strong, vibrant, and healthy rowing club** where student-athletes excel and are prepared to succeed in **collegiate rowing environments** — while staying **family-oriented** and genuinely caring about every athlete's growth and wellbeing.
- **Visual Balance:** **Collegiate athletic polish & prestige** (Spartan Maroon `#551825` + Athletic Gold `#FFC72C`, crisp typography, strong photography) blended with **warm, approachable, beginner-friendly clarity**.
- **Club Identity:** Present consistently under **Burnt Hills Rowing Association / Club (BHROW)**. Avoid cluttering public-facing copy with internal organizational nuances (e.g., ECAC governance details) in v1.

---

## 3. System Boundaries & Explicit Non-Goals

### `bhrow.com` vs. `CrewLAB`
- **`bhrow.com` owns:** Public club showcase, recruiting funnel, program overviews/dates/pricing, Mohawk Fall Classic hub, Parent/Athlete resources & PDFs, FAQs, Boathouse/Coaches/History, Donations (Venmo/check), Merch/Uniform outbound links, and Instagram/photo highlights.
- **`CrewLAB` owns:** Athlete registrations, dues/ACH payments, SafeSport messaging, practice attendance, boat lineups, and workout tracking.
- **Partnership recognition:** Recognize **CrewLAB** cleanly as a supporting partner ("Powered by CrewLAB" / Partner highlight) and route seasonal registration buttons directly to CrewLAB URLs.

### Privacy & Content Guardrails
- **Rosters:** **No public athlete rosters** on the site, with the sole permitted exception of **Juniors & Seniors** (e.g., upperclassmen/captains/college-recruiting highlights if opted in).
- **Photography:** Group action photos, regatta recaps, medalist celebrations, and alumni/collegiate spotlights are encouraged.

### Explicitly Out of Scope (v1)
- ❌ Hosted member login portal or gated member accounts on `bhrow.com`
- ❌ E-commerce checkout / shopping cart (link out to external uniform & merch stores instead)
- ❌ Blogging platform or user comments
- ❌ Complex payment gateways (stick to **Venmo** + **Check** to PO Box 248 for donations)

---

## 4. Content Ownership, Social & Refresh Cadence

- **Content Editors (Non-Technical):** Board members and coaches edit structured copy, schedules, regatta recaps, announcements, and media exclusively via **Google Sheets** and **Google Drive**.
- **Code Maintainers (Technical):** Restricted to designated technical volunteers working in GitHub (`LessThanSammy/bhrow-website`) with AI coding assistance (Antigravity).
- **Instagram Integration:** Link prominently to `@ROWBHRA` and surface recent Instagram posts on the homepage (exact implementation — e.g., lightweight embed vs. automated sync — to be finalized in Phase 4/5).
- **Refresh Cadence:**
  - **Automated scheduled rebuilds:** Every **2–3 days** (or daily/weekly via GitHub Actions / Cloudflare Pages deploy hook) so Sheet/Drive updates — especially **weekly in-season regatta recaps**, news ribbons, and calendar updates — publish automatically without developer intervention.
  - **On-demand publish:** Optional one-click "Publish Site" trigger from Google Sheets for urgent updates (e.g., registration opening or weather/announcement ribbon).
