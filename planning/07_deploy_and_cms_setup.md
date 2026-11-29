# Deployment & Live CMS Setup Guide (Cloudflare Pages + Google Workspace)

This guide gets a **live shareable preview URL (`bhrow-website.pages.dev`)** online for the BHRA board in ~3 minutes today — and walks through connecting your live Google Sheets, Drive, Apps Script, and `bhrow.com` domain when ready.

---

## Part 1: Deploy Live Preview on Cloudflare Pages (~3 Minutes, \$0/mo)

> **Works right now — even before your Google Service Account is set up!** When `GOOGLE_SERVICE_ACCOUNT_JSON` isn't configured yet, `scripts/sync-cms.mjs` cleanly builds from `src/data/seed/*.json`.

1. Go to **[dash.cloudflare.com](https://dash.cloudflare.com/)** and create a free account (no credit card required).
2. In the left sidebar, click **Workers & Pages → Create → Pages → Connect to Git**.
3. Authorize GitHub and select **`LessThanSammy/bhrow-website`**.
4. Configure build settings:
   - **Production branch:** `main`
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. Click **Save and Deploy**!
6. Within ~60 seconds, you'll have a live HTTPS URL (e.g., `https://bhrow-website.pages.dev`) ready to share with the President, Coaches, and Board!
7. **Enable \$0 Cookie-Free Analytics:** In your Cloudflare Pages project → **Metrics / Web Analytics** → click **Enable Web Analytics** (1 click, zero cookies, no cookie banner).

---

## Part 2: Connect Live Google Sheets & Drive (Once `webmaster` Google Cloud Access Is Ready)

1. In **Google Cloud Console** (under the club's Google Cloud project):
   - Enable **Google Sheets API** and **Google Drive API**.
   - Go to **IAM & Admin → Service Accounts → Create Service Account** (e.g., `bhrow-website-reader`).
   - Open the service account → **Keys → Add Key → Create new key (JSON)** and download the JSON file.
2. In **Google Drive**, share the **`bhrow-website/`** root folder (`1F014CynN-cYZ4fclginnTho1ZzTgUczp`, or its new location once moved to the club Drive) with the service account email (`bhrow-website-reader@...iam.gserviceaccount.com`) as **Viewer (Read-Only)**.
3. In **Cloudflare Pages / Workers → Settings → Environment variables** (Production + Preview), add:
   - `GOOGLE_SERVICE_ACCOUNT_JSON` *(paste the JSON key, mark as Secret)*
   - `SHEET_ID_SITE_AND_NEWS` = `1VrPJOeqIaQxPi9PrBVgfH2tlOICx94PCBEmG-LgNaX4` ([Open Sheet](https://docs.google.com/spreadsheets/d/1VrPJOeqIaQxPi9PrBVgfH2tlOICx94PCBEmG-LgNaX4))
   - `SHEET_ID_PROGRAMS_AND_COACHES` = `1fWekhYG7udR6gDC9dQze0bWa4V_bATM-gfArVEsn6oY` ([Open Sheet](https://docs.google.com/spreadsheets/d/1fWekhYG7udR6gDC9dQze0bWa4V_bATM-gfArVEsn6oY))
   - `SHEET_ID_REGATTAS_AND_RESULTS` = `1NFXv6TxT17oQ-P5oxwsGs5Go_kskhv1aZ4BCQXU2R2E` ([Open Sheet](https://docs.google.com/spreadsheets/d/1NFXv6TxT17oQ-P5oxwsGs5Go_kskhv1aZ4BCQXU2R2E))
   - `SHEET_ID_SPONSORS_AND_SUPPORT` = `1lOrOLFXDaYC9veb6246lOQxL9OXmhVo-vLRUFxgrrGU` ([Open Sheet](https://docs.google.com/spreadsheets/d/1lOrOLFXDaYC9veb6246lOQxL9OXmhVo-vLRUFxgrrGU))
   - `DRIVE_ROOT_FOLDER_ID` = `1F014CynN-cYZ4fclginnTho1ZzTgUczp` ([Open Drive Folder](https://drive.google.com/drive/folders/1F014CynN-cYZ4fclginnTho1ZzTgUczp))

---

## Part 3: Enable On-Demand "Publish Site Now" & Weekly Auto-Publish

1. In **Cloudflare Pages → Settings → Builds & deployments → Deploy hooks**, create a deploy hook named `Google Sheets & Weekly Publish` targeting branch `main`. Copy the hook URL.
2. **Weekly Auto-Publish (GitHub Actions):**
   - In GitHub (`LessThanSammy/bhrow-website`) → **Settings → Secrets and variables → Actions → New repository secret**:
   - Name: `CLOUDFLARE_DEPLOY_HOOK_URL` · Value: *(paste the hook URL)*.
   - `.github/workflows/weekly-publish.yml` will automatically trigger a fresh build every Monday at 5:00 AM ET (and can be triggered manually anytime from the Actions tab).
3. **On-Demand Button inside Google Sheets:**
   - Open each of the 4 CMS Google Workbooks → **Extensions → Apps Script**.
   - Paste `scripts/apps-script/publish-site-now.gs`, replace `DEPLOY_HOOK_URL`, and save.
   - Reload the Sheet — volunteers now have **`BHROW Website → Publish Site Now`** in the top menu!

---

## Part 4: Contact Form Backend (`/contact`)

1. Open `BHROW_Site_and_News` (or a dedicated Sheet) → **Extensions → Apps Script**.
2. Paste `scripts/apps-script/contact-form.gs` and click **Deploy → New deployment → Web app** (`Execute as: Me`, `Who has access: Anyone`).
3. Copy the Web App URL into `Site_Config` → `contact_apps_script_url` and click **Publish Site Now**.

---

## Part 5: Domain Cutover (`bhrow.com`) — Safety Gate!

> [!CAUTION]
> **CRITICAL EMAIL CHECK BEFORE CUTOVER:** Confirm with the President that `@bhrow.com` email (`info@`, `president@`, `treasurer@`, `masters@bhrow.com`) runs on **Google Workspace** and **snapshot every existing DNS record (especially `MX`, `TXT/SPF`, `DKIM`)** before changing any nameservers or A/CNAME records!

1. In Cloudflare Pages → **Custom domains → Set up a custom domain** → add `www.bhrow.com` and `bhrow.com`.
2. Update DNS at the registrar (keeping all `MX`/`TXT` email records 100% intact).
3. Verify HTTPS, canonical redirect, and legacy 301s (`/fall/`, `/spring/`, `/regatta/`, `/donate/`, `/faqs/`, `/our-team/`).
