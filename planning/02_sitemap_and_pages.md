# Phase 2: Sitemap, Navigation & Page Blueprints

**Status:** Approved (v1)  
**Date:** 2026-11-29  
**Repo:** `LessThanSammy/bhrow-website`

---

## 1. Global Navigation Structure

### Top Header (6 Items + 1 Primary CTA)
1. **Programs** *(dropdown)*
   - All Programs Overview (`/programs`)
   - Learn to Row — Beginner Youth & Adult (`/programs/learn-to-row`)
   - Youth Fall (`/programs/fall`)
   - Youth Winter (`/programs/winter`)
   - Youth Spring (`/programs/spring`)
   - Youth Summer — Returning & Competitive (`/programs/summer`)
   - Adult / Masters (`/programs/adult`)
2. **Regatta** (`/regatta` — Mohawk Fall Classic Regatta Hub)
3. **Rowers & Families** *(dropdown — athlete-first label that welcomes parents handling logistics)*
   - Rowers & Families Hub (`/rowers` — Quick Actions: Calendar, Uniform/Merch Store, Forms, Volunteering, CrewLAB)
   - Regatta Schedule & Results (`/rowers/schedule`)
   - FAQs (`/rowers/faqs`)
   - College Recruiting & Upperclassmen (`/rowers/recruiting`)
4. **About** *(dropdown)*
   - About & Boathouse (`/about` — includes Live Mohawk River Conditions links)
   - Coaches & Board (`/about/coaches`)
   - History & 30th Anniversary (`/about/history`)
   - Alumni & Medalists (`/about/alumni`)
5. **Support** (`/support` — Donate via Venmo/Check, Marathon Row, Judson Lee Rudgers Scholarship, Sponsors)
6. **Contact** (`/contact`)
- **Primary Header CTA Button:** **`Join / Register`** → `/programs` (or active registration section)

### Footer
- Club mission statement + Boathouse address (`801 Maritime Center Dr, Alplaus, NY 12008`) & Mailing (`PO Box 248, Burnt Hills, NY 12027`)
- Role emails (`info@`, `president@`, `treasurer@`, `masters@bhrow.com`)
- Quick links (Programs, Mohawk Fall Classic, Rowers & Families Hub, Donate, Uniform/Merch Store)
- Social links (`@ROWBHRA` Instagram, Facebook `BHRowing` & `BHRA Alumni`, X `@ROWBHRA`)
- Subtle **"Powered by CrewLAB"** partner badge

---

## 2. Homepage Blueprint (7-Band Editorial Flow)

> **Design Note:** No cluttered quick-action utility bar on the homepage — utility links (Uniform Store, Forms, Volunteering, CrewLAB) live cleanly inside `/rowers` and each `/programs/*` page.

1. **Top Announcement Ribbon** *(Sheet-driven)* — Toggleable high-visibility strip for urgent/seasonal alerts (e.g., *"Fall Registration Open"*, *"Mohawk Fall Classic Results Posted"*).
2. **Full-Bleed Hero** — Dramatic Mohawk River rowing photography, recruiting-first headline (*"Excellence in Motion on the Mohawk River"*), concise mission subhead, and two clean CTAs (**Explore Programs** + **Learn to Row**).
3. **"New to Rowing?" vs. "Experienced Rowers" Split Funnel** — Two clear, high-contrast pathways:
   - *New to Rowing?* → Youth Learn-to-Row, Novice Youth Programs, FAQs, Why BHROW.
   - *Returning / Experienced?* → Seasonal Youth Programs (Fall/Winter/Spring/Summer), Adult Masters, CrewLAB Registration.
4. **Next-Regatta Countdown + Tabbed `Upcoming` / `Recent Results` Strip** — Auto-calculated countdown to the next race in the `Regattas` Sheet tab + compact toggle between upcoming regattas and recent finishes.
5. **Boathouse & Mohawk River Feature + "By the Numbers" Stat Bar** — Highlights the Alplaus Boathouse, 12 miles of Mohawk River water, and 4,500 sq ft heated Patrick C. Breslin Strength Training Facility alongside a 4-stat bar (`Est. 1993` | `100+ Active Rowers` | `12 Miles of Water` | `4,500 sq ft Gym`).
6. **Latest Team News / Regatta Recaps + `@ROWBHRA` Instagram Showcase** — Weekly in-season race recaps & club bulletins (from the `News` Sheet tab) paired with a live/synced `@ROWBHRA` Instagram photo strip.
7. **Sponsors & Partners Strip** — Impact-driven local sponsor cards (logo + what they support) + featured **CrewLAB** Official Platform Partner recognition.

---

## 3. Full Page Inventory (19 Pages)

| Route | Page | Primary Audience | Content Source |
| :--- | :--- | :--- | :--- |
| `/` | Home | All (Recruiting-first) | Mixed (Static shell + Sheets + Instagram) |
| `/programs` | Programs Hub | Prospective & Returning | Sheets (`Programs`) |
| `/programs/learn-to-row` | Learn to Row (Youth & Adult Beginners) | Brand-New Families & Adults | Sheets (`Programs`, `Program_Tiers`) |
| `/programs/fall` | Youth Fall Club Racing | Youth 7–12 | Sheets (`Programs`, `Program_Tiers`) |
| `/programs/winter` | Youth Winter Indoor Training | Youth 7–12 | Sheets (`Programs`, `Program_Tiers`) |
| `/programs/spring` | Youth Spring Scholastic Sprint | BH-BL Youth 7–12 | Sheets (`Programs`, `Program_Tiers`) |
| `/programs/summer` | Youth Summer (Returning & Competitive) | Returning Youth | Sheets (`Programs`, `Program_Tiers`) |
| `/programs/adult` | Adult / Masters Rowing | Adults 18+ | Sheets (`Programs`, `Program_Tiers`) |
| `/regatta` | **Mohawk Fall Classic Regatta Hub** | Visiting Teams, Spectators, Volunteers | Sheets (`Regatta_Config`, `Resources`) + Static |
| `/rowers` | Rowers & Families Hub | Current Athletes & Parents | Sheets (`Resources`, `Site_Config`) |
| `/rowers/schedule` | Regatta Calendar & Results | Current Athletes & Parents | Sheets (`Regattas`) + Google Calendar |
| `/rowers/faqs` | Frequently Asked Questions | Prospective & Current Families | Sheets (`FAQs`) |
| `/rowers/recruiting` | College Recruiting & Upperclassmen (Jr/Sr) | HS Rowers & Parents | Sheets (`College_Commitments` / `Upperclassmen`) |
| `/about` | About BHROW & Boathouse | All | Static + Live Mohawk River Gauge Links |
| `/about/coaches` | Coaches & Board of Directors | All | Sheets (`Coaches_Board`) |
| `/about/history` | Club History & 30th Anniversary Archive | All / Alumni | Static (Harry Darling essay + 30th PDFs) |
| `/about/alumni` | Alumni & Medalists Showcase | Prospective Families & Alumni | Sheets (`Medalists_Alumni`) |
| `/support` | Donate, Fundraising & Sponsors | Donors, Families, Businesses | Sheets (`Sponsors`, `Site_Config`) + Venmo/Check |
| `/contact` | Contact Us | All | Static + Google Form / Apps Script |

*(Note: Every seasonal program page includes a standardized **3-Step Registration Checklist**: 1. Register on CrewLAB, 2. USRowing Basic Membership `XA7BH`, 3. Medical Treatment of Minors PDF — plus BH-BL School Registration on Spring.)*

---

## 4. Legacy `bhrow.com` 301 Redirect Map

When `bhrow.com` DNS cuts over to the new static host (e.g., Cloudflare Pages `_redirects`), all legacy URLs will cleanly 301-redirect so zero bookmarks or search links break:

| Legacy `bhrow.com` Path | New Path |
| :--- | :--- |
| `/youth/` | `/programs` |
| `/fall/` | `/programs/fall` |
| `/winter/` | `/programs/winter` |
| `/spring/` | `/programs/spring` |
| `/summer/` | `/programs/summer` |
| `/adult/` | `/programs/adult` |
| `/learn-to-row/` | `/programs/learn-to-row` |
| `/regatta/` | `/regatta` |
| `/faqs/` | `/rowers/faqs` |
| `/our-team/` | `/about/coaches` |
| `/people/` | `/about/coaches` |
| `/history/` | `/about/history` |
| `/history/bhra-30th-anniversary/` | `/about/history#30th-anniversary` |
| `/donate/` | `/support` |
| `/contact-us/` | `/contact` |
