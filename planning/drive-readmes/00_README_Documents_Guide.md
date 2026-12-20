# BHROW Website — Google Drive Documents Guide

This `documents/` folder holds the downloadable **PDF forms, handbooks, and regatta maps** served on **`bhrow.com`**.

---

## How It Works

Every **`.pdf`** file placed directly in this `documents/` folder is automatically synced during each website build and published at:

```text
https://www.bhrow.com/docs/<exact-filename>.pdf
```

*(Non-PDF files — including this Google Doc README — are automatically ignored by the website build.)*

---

## Currently Linked Club PDFs

These exact filenames are already linked across the Registration Checklists, Rowers Hub (`/rowers`), and Resources tab:

| Filename in `documents/` | Live Website URL | Where It Is Linked |
| :--- | :--- | :--- |
| **`bhra-handbook.pdf`** | `/docs/bhra-handbook.pdf` | Rowers Hub, FAQs, Resources |
| **`bhra-30th-program.pdf`** | `/docs/bhra-30th-program.pdf` | Club History (`#30th-anniversary`) |
| **`harry-30th-speech.pdf`** | `/docs/harry-30th-speech.pdf` | Club History (`#30th-anniversary`) |
| **`martha-30th-speech.pdf`** | `/docs/martha-30th-speech.pdf` | Club History (`#30th-anniversary`) |
| **`steve-30th-speech.pdf`** | `/docs/steve-30th-speech.pdf` | Club History & Alumni Showcase |
| **`brandon-30th-speech.pdf`** | `/docs/brandon-30th-speech.pdf` | Club History (`#30th-anniversary`) |
| **`paul-30th-dedication-speech.pdf`** | `/docs/paul-30th-dedication-speech.pdf` | Club History (Anderson Boat Dedication) |

### Retired Forms (No Longer Linked)

> **`medical-treatment-of-minors.pdf` — Retired:** Medical treatment authorization and participation waivers are now **e-signed directly inside CrewLAB** during seasonal registration. This paper PDF has been removed from the 3-step/2-step Registration Checklists and `/rowers#forms` Resource Directory and no longer needs to be updated or handed in on paper.

---

## How to Update an Existing PDF (Zero Broken Links!)

When a new season's handbook or regatta map comes out:
1. Keep the **exact same filename** (e.g., `bhra-handbook.pdf`).
2. Either use Google Drive's **"Manage versions → Upload new version"** on the existing file, **or** move the old file to Trash and upload the new PDF with the exact same name.
3. Publish the site (or wait for Sunday night's automatic publish) — every link on `bhrow.com` updates automatically!

---

## How to Add a Brand-New PDF (e.g., Regatta Course Map)

1. Save/export the document as a **`.pdf`** with a clean, lowercase, hyphenated filename (no spaces):
   * Good: `mfc-course-map.pdf`, `mfc-site-map.pdf`, `spring-2027-checklist.pdf`
   * Avoid: `MFC Course Map (FINAL v2).pdf`
2. Drop the `.pdf` into this `documents/` folder.
3. Add its path (`/docs/mfc-course-map.pdf`) to the appropriate Google Sheet:
   * General club forms/handbooks → `BHROW_Site_and_News` → **`Resources`** tab (`url_or_doc_file` column)
   * Mohawk Fall Classic maps → `BHROW_Regattas_and_Results` → **`Mohawk_Fall_Classic`** tab (`course_map_pdf` / `site_map_pdf`)
4. Publish the site!

---

## File Guidelines

* **PDF format only (`.pdf`):** Always export Word docs or Google Docs to PDF before uploading here so families can print them cleanly on any phone or computer.
* **Keep files under ~10 MB** so they open quickly on mobile connections at the boathouse or regatta venue.
* **No spaces or special characters** in filenames — use lowercase letters, numbers, and hyphens (`-`).
