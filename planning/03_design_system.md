# Phase 3: Visual Design System & Brand Identity

**Status:** Approved (v1)  
**Date:** 2026-11-29  
**Repo:** `LessThanSammy/bhrow-website`

---

## 1. Brand Identity & Color Tokens

BH-BL Spartans uniforms are **Maroon & White** — the site leads with crisp **Spartan Maroon & White** authority, supported by a lighter maroon tint, deep charcoal/black, and clean warm off-white surfaces (replacing heavy flat gray blocks). **Athletic Gold** is reserved **strictly for subtle accents, badges, and highlights** (never as a dominant fill).

| Token | Role | Hex | Usage |
| :--- | :--- | :--- | :--- |
| `--color-maroon-900` | Deep Spartan Maroon (Primary) | `#551825` | Hero overlay, Stat Bar, Regatta Countdown band, Footer, Primary headings & buttons |
| `--color-maroon-700` | Lighter Spartan Maroon | `#7A2336` | Button hover states, secondary badges, active nav indicators |
| `--color-maroon-100` | Soft Maroon Tint | `#F3E8EA` | Subtle callout backgrounds, pill tags |
| `--color-white` | Pure White | `#FFFFFF` | Primary page canvas, cards, high-contrast text on maroon bands |
| `--color-surface` | Warm Off-White / Stone | `#F7F5F5` | Alternating light editorial bands (cleaner & warmer than flat gray) |
| `--color-border` | Subtle Neutral Border | `#E5E0E1` | Card borders, table dividers, subtle rules |
| `--color-ink-900` | Deep Charcoal / Black | `#1A1718` | Primary body copy & dark headings (WCAG AAA contrast on white) |
| `--color-ink-600` | Muted Slate Gray | `#57534E` | Secondary metadata, dates, captions |
| `--color-gold-accent` | Spartan Gold *(Accent Only)* | `#EAB308` / `#FFC72C` | Small highlight bars, "Registration Open" indicator dots, medalist accents, focus rings |

---

## 2. Typography System (Option B — Collegiate Rowing Prestige)

Pairs **bold collegiate athletic display headings** (Union / Princeton / Harvard energy) with **clean, warm, highly readable body text** (zero-cost Google Fonts, self-hosted or preloaded):

- **Display & Headings:** **`Barlow Condensed`** (Weights `600`, `700`, `800`)
  - Used for hero headlines, section titles, Next-Regatta Countdown numbers, "By the Numbers" stat bar, and uppercase athletic eyebrow tags (`letter-spacing: 0.04em`).
- **Body & UI Copy:** **`Inter`** (Weights `400`, `500`, `600`, `700`)
  - Used for all paragraphs, program schedules, FAQs, navigation links, buttons, and tables — crisp, friendly, and ultra-legible on mobile.

### Type Scale (Mobile-First Responsive)
- **Hero H1:** `clamp(2.5rem, 6vw, 4.5rem)` — `Barlow Condensed` Bold, tight leading (`1.05`)
- **Section H2:** `clamp(1.875rem, 3.5vw, 2.75rem)` — `Barlow Condensed` Bold, uppercase or title-case with subtle maroon/gold accent rule
- **Card H3:** `1.375rem` — `Barlow Condensed` SemiBold
- **Body:** `1rem` (`16px`), line-height `1.65` (`Inter`)
- **Eyebrow / Kicker:** `0.75rem` (`12px`), uppercase, tracked `0.1em`, `Inter` SemiBold

---

## 3. Layout Rhythm, Components & Mobile-First Rules

- **Light-First Editorial Cadence:** Crisp `#FFFFFF` and `#F7F5F5` sections carry all reading-heavy content (programs, FAQs, schedules, regatta logistics), punctuated by **deep Spartan Maroon (`#551825`) anchor bands** for:
  1. Hero dark-maroon gradient overlay
  2. Next-Regatta Countdown + Upcoming/Results Strip
  3. "By the Numbers" Club Legacy Stat Bar
  4. Footer
- **100% Mobile-First Responsive:**
  - Designed for parents and visiting coaches checking regatta maps, parking, schedules, and CrewLAB links on phones at the river.
  - Sticky compact header with clean hamburger drawer on mobile; 44px+ minimum touch targets on all buttons/links; responsive cards and horizontally scrollable tables where needed.
- **Core Reusable Components:**
  - `AnnouncementRibbon` (dismissible/toggleable top bar)
  - `SplitFunnelCard` ("New to Rowing?" vs. "Experienced Rowers")
  - `RegattaCountdown` + `ScheduleResultsTabs` (`Upcoming` / `Recent Results`)
  - `ProgramTierCard` + `RegistrationChecklist` (3-step CrewLAB + USRowing `XA7BH` + Medical PDF)
  - `StatBar` (4-column legacy metrics)
  - `ImpactSponsorCard` (logo + 1-line impact note)
  - `InstagramStrip` (`@ROWBHRA` showcase)

---

## 4. Logo & Media Library Plan

- **Starter Media Harvest (Before Build):**
  1. Download all **30 Wix Harmony media files** (`static.wixstatic.com/media/5688f3_*`) into a staging folder so nothing stays dependent on Wix hosting.
  2. Pull existing seasonal icons & team photos from Google Drive (`BHROW_Redesign/images/`).
  3. Review harvested logo candidates with the club lead to lock in the official BHRA header/footer/favicon logo.
- **Hero Photography:**
  - Launch placeholder: **8+ racing shell on the Mohawk River** (from harvested library).
  - Planned upgrade: High-resolution photography from the club's photographer dropped into the Google Drive media folder and synced automatically into optimized WebP/AVIF at build time.
