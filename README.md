# Burnt Hills Rowing Association (BHROW) Website

Custom static Jamstack website for **Burnt Hills Rowing Association** (Alplaus / Burnt Hills, NY), built with **Astro + Tailwind CSS v4**, hosted free on **Cloudflare Workers Static Assets**, and powered by a zero-code **Google Sheets & Google Drive** build-time CMS.

- **Live Beta Preview:** https://bhrow-website.lessthansammy.workers.dev/
- **Current Version:** **`v0.4.3-beta`** *(Pre-launch beta — `v1.0.0` will mark the official `bhrow.com` domain cutover)*
- **What Changed:** Read the **[Changelog (`CHANGELOG.md`)](./CHANGELOG.md)** or browse **[GitHub Releases](https://github.com/LessThanSammy/bhrow-website/releases)** for a plain-English summary of every beta update.

---

## Versioning Policy

We follow pre-1.0 Semantic Versioning so coaches and board members can easily track beta review milestones:

| Version Range | Stage | Meaning |
|---|---|---|
| **`0.1.0`** | Initial Beta | First full 20-page Astro build + live Google Sheets/Drive CMS + Cloudflare preview |
| **`0.2.0`, `0.3.0`, …** | Beta Iterations | Minor beta milestones (new pages, coach/board review updates, copy/photo rounds) |
| **`0.x.1`, `0.x.2`, …** | Beta Fixes | Quick typo, styling, or bug fixes between beta milestones |
| **`1.0.0`** | Public Launch | Official `bhrow.com` domain cutover, Cloudflare Web Analytics, and Wix retirement |

The active site version is displayed subtly in the website footer (linked to `CHANGELOG.md`) and published in `/build-info.json` on every deploy.

---

## Updating Content (No Code Required)

Board members and coaches manage site content directly in the shared **`BHROW Website`** Google Drive folder (`webmaster@bhrow.com`):

- **`cms/`** — 5 role-scoped Google Sheets (`Site & News`, `Programs & Coaches`, `Regattas & Results`, `Sponsors & Support`, `Collegiate Alumni`) + `00_README_CMS_Guide`
- **`photos/`** — Drag-and-drop photo folders (`hero/`, `highlights/`, `boathouse/`, `coaches/`, `sponsors/`, `colleges/`, `regattas/`, `athletes/`) + `00_README_Photos_Guide`
- **`documents/`** — Club PDFs (Handbook, Mohawk Fall Classic maps) + `00_README_Documents_Guide`

After editing any Sheet or dropping in new photos, click **`BHROW Website → Publish Site Now`** from any Sheet menu (or wait for the automatic weekly publish) to rebuild and deploy in ~80 seconds.

See [`planning/08_handoff_and_remaining_steps.md`](./planning/08_handoff_and_remaining_steps.md) for architecture details, Drive/Sheet IDs, and the `bhrow.com` launch checklist.

---

## Local Development

```bash
npm ci           # Install dependencies
npm run dev      # Start local Astro dev server (uses src/data/seed/ fallback)
npm run sync     # Run scripts/sync-cms.mjs (seed fallback or live CMS if creds set)
npm run build    # Run scripts/sync-cms.mjs (seed or live if creds set) + Astro static build
npm run preview  # Preview the production dist/ build locally
```
