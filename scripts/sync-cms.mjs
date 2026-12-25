/**
 * BHROW Build-Time CMS & Media Sync (scripts/sync-cms.mjs)
 *
 * Pulls structured content from 4 role-scoped Google Sheets workbooks and
 * optimizes approved photos/PDFs from Google Drive using a read-only
 * Google Service Account (zero external Google SDK dependencies).
 *
 * Resilience Rules (from planning/05_technical_architecture.md):
 *  - No credentials configured -> exits 0 cleanly (uses src/data/seed/*.json).
 *  - Minor issues (blank optional cell, "TBD" date) -> warns & normalizes.
 *  - Major issues (missing required tab or column header, API failure) ->
 *    aborts build (exit 1) so Cloudflare Pages keeps the last good site live.
 *  - Photo guardrails: max 5 hero, max 16 per regatta, max 6 per athlete,
 *    auto-resized to WebP; unsupported formats (.heic, .mov, .mp4) skipped with warning.
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
const LIVE_DATA_DIR = path.join(ROOT, 'src', 'data', 'live');
const SYNCED_IMG_DIR = path.join(ROOT, 'public', 'images', 'synced');
const DOCS_DIR = path.join(ROOT, 'public', 'docs');

const SUPPORTED_IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const PHOTO_CAPS = {
  hero: { max: 7, maxWidth: 1600 },
  regatta: { max: 16, maxWidth: 1400 },
  athlete: { max: 6, maxWidth: 1000 },
  highlights: { max: 12, maxWidth: 1200 },
  boathouse: { max: 6, maxWidth: 1400 },
  coaches: { max: 20, maxWidth: 600 },
  sponsors: { max: 20, maxWidth: 600 },
  colleges: { max: 40, maxWidth: 400 },
  fleet: { max: 60, maxWidth: 1200 },
  default: { max: 20, maxWidth: 1400 },
};

// ---------------------------------------------------------------------------
// 1. Service Account JWT Auth (Zero External SDKs)
// ---------------------------------------------------------------------------

function loadServiceAccount() {
  const raw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON?.trim();
  const b64 = process.env.GOOGLE_SERVICE_ACCOUNT_B64?.trim();
  if (!raw && !b64) return null;
  try {
    let jsonStr = raw || Buffer.from(b64, 'base64').toString('utf8');
    if (raw && !raw.startsWith('{')) {
      const decoded = Buffer.from(raw, 'base64').toString('utf8').trim();
      if (decoded.startsWith('{')) jsonStr = decoded;
    }
    const creds = JSON.parse(jsonStr);
    if (!creds.client_email || !creds.private_key) {
      throw new Error('Missing client_email or private_key in service account JSON');
    }
    creds.private_key = creds.private_key.replace(/\\n/g, '\n');
    return creds;
  } catch (err) {
    console.error('[sync-cms] FATAL: Invalid GOOGLE_SERVICE_ACCOUNT JSON:', err.message);
    process.exit(1);
  }
}

async function getAccessToken(creds) {
  const now = Math.floor(Date.now() / 1000);
  const header = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url');
  const claim = Buffer.from(
    JSON.stringify({
      iss: creds.client_email,
      scope: [
        'https://www.googleapis.com/auth/spreadsheets.readonly',
        'https://www.googleapis.com/auth/drive.readonly',
      ].join(' '),
      aud: 'https://oauth2.googleapis.com/token',
      exp: now + 3600,
      iat: now,
    })
  ).toString('base64url');

  const signer = crypto.createSign('RSA-SHA256');
  signer.update(`${header}.${claim}`);
  const signature = signer.sign(creds.private_key, 'base64url');
  const assertion = `${header}.${claim}.${signature}`;

  const resp = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }),
  });
  if (!resp.ok) {
    const text = await resp.text();
    throw new Error(`Google OAuth token exchange failed (${resp.status}): ${text}`);
  }
  const data = await resp.json();
  return data.access_token;
}

// ---------------------------------------------------------------------------
// 2. Google Sheets Reader & Two-Tier Schema Validator
// ---------------------------------------------------------------------------

function parseBool(val, defaultVal = true) {
  if (val === undefined || val === null || String(val).trim() === '') return defaultVal;
  return ['true', 'yes', '1', 'y'].includes(String(val).trim().toLowerCase());
}

function parseNum(val, defaultVal = 99) {
  const n = Number(String(val ?? '').trim());
  return Number.isFinite(n) ? n : defaultVal;
}

const RETRYABLE_STATUSES = new Set([429, 500, 502, 503, 504]);

async function fetchWithRetry(url, options = {}, { attempts = 3, timeoutMs = 25000 } = {}) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      const resp = await fetch(url, {
        ...options,
        signal: AbortSignal.timeout(timeoutMs),
      });
      if (!RETRYABLE_STATUSES.has(resp.status) || attempt === attempts) {
        return resp;
      }
      console.warn(
        `[sync-cms] WARN: Transient HTTP ${resp.status} from Google API (attempt ${attempt}/${attempts}); retrying...`
      );
    } catch (err) {
      lastError = err;
      if (attempt === attempts) throw err;
      console.warn(
        `[sync-cms] WARN: Request error (${err.message || err}) on attempt ${attempt}/${attempts}; retrying...`
      );
    }
    await new Promise((r) => setTimeout(r, 1500 * attempt));
  }
  throw lastError;
}

async function fetchSheetTab(token, spreadsheetId, tabName, requiredCols) {
  const range = encodeURIComponent(`${tabName}!A1:Z500`);
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}`;
  const resp = await fetchWithRetry(url, { headers: { Authorization: `Bearer ${token}` } });
  if (!resp.ok) {
    const body = await resp.text();
    throw new Error(`MAJOR: Failed to read tab "${tabName}" in workbook ${spreadsheetId} (${resp.status}): ${body}`);
  }
  const { values = [] } = await resp.json();
  if (values.length === 0) {
    throw new Error(`MAJOR: Tab "${tabName}" in workbook ${spreadsheetId} is completely empty (missing header row).`);
  }

  const headers = values[0].map((h) => String(h).trim().toLowerCase());
  const missingCols = requiredCols.filter((col) => !headers.includes(col.toLowerCase()));
  if (missingCols.length > 0) {
    throw new Error(
      `MAJOR: Tab "${tabName}" is missing required column(s): ${missingCols.join(', ')}. Found: ${headers.join(', ')}`
    );
  }

  const rows = [];
  for (let i = 1; i < values.length; i++) {
    const rawRow = values[i];
    if (!rawRow || rawRow.every((c) => String(c ?? '').trim() === '')) continue;
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = String(rawRow[idx] ?? '').trim();
    });
    rows.push(obj);
  }
  return rows;
}

function rowsToKeyValue(rows) {
  const out = {};
  for (const r of rows) {
    if (!r.key) continue;
    out[r.key] = r.value ?? '';
  }
  return out;
}

// ---------------------------------------------------------------------------
// 3. Google Drive Media & PDF Sync (with Smart Guardrails)
// ---------------------------------------------------------------------------

async function driveListChildren(token, folderId) {
  const q = encodeURIComponent(`'${folderId}' in parents and trashed = false`);
  const fields = encodeURIComponent('files(id,name,mimeType,size)');
  const url = `https://www.googleapis.com/drive/v3/files?q=${q}&fields=${fields}&pageSize=200&orderBy=name`;
  const resp = await fetchWithRetry(url, { headers: { Authorization: `Bearer ${token}` } });
  if (!resp.ok) {
    throw new Error(`Drive list failed for folder ${folderId} (${resp.status})`);
  }
  const data = await resp.json();
  return data.files || [];
}

async function driveDownloadBuffer(token, fileId) {
  const url = `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`;
  const resp = await fetchWithRetry(url, { headers: { Authorization: `Bearer ${token}` } }, { timeoutMs: 60000 });
  if (!resp.ok) throw new Error(`Drive download failed for ${fileId} (${resp.status})`);
  return Buffer.from(await resp.arrayBuffer());
}

function normalizePhotoSlug(filename) {
  const ext = path.extname(filename);
  return path
    .basename(filename, ext)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

async function syncPhotoFolder(token, folderId, outSubdir, capKey, { shuffle = false } = {}) {
  const { max, maxWidth } = PHOTO_CAPS[capKey] || PHOTO_CAPS.default;
  const files = await driveListChildren(token, folderId);
  if (shuffle && files.length > 1) {
    for (let i = files.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [files[i], files[j]] = [files[j], files[i]];
    }
  }
  const destDir = path.join(SYNCED_IMG_DIR, outSubdir);
  fs.mkdirSync(destDir, { recursive: true });

  const syncedPaths = [];
  for (const f of files) {
    if (f.mimeType === 'application/vnd.google-apps.folder') continue;
    const ext = path.extname(f.name).toLowerCase();
    if (!SUPPORTED_IMAGE_EXTS.has(ext)) {
      console.warn(`[sync-cms] WARN: Skipping unsupported media "${f.name}" in ${outSubdir} (use JPG/PNG/WebP).`);
      continue;
    }
    if (syncedPaths.length >= max) {
      console.warn(`[sync-cms] WARN: Folder ${outSubdir} hit cap of ${max} images; skipping "${f.name}".`);
      break;
    }
    const base = normalizePhotoSlug(f.name) || `photo-${syncedPaths.length + 1}`;
    const outName = `${base}.webp`;
    const outPath = path.join(destDir, outName);
    const buf = await driveDownloadBuffer(token, f.id);
    await sharp(buf)
      .rotate()
      .resize({ width: maxWidth, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(outPath);
    syncedPaths.push(`/images/synced/${outSubdir}/${outName}`);
  }
  return syncedPaths;
}

async function syncKeyedPhotoFolder(token, folderId, outSubdir, capKey) {
  const paths = await syncPhotoFolder(token, folderId, outSubdir, capKey);
  const keyed = {};
  for (const p of paths) {
    const slug = path.basename(p, '.webp');
    keyed[slug] = p;
  }
  return keyed;
}

async function syncDriveAssets(token, rootFolderId) {
  const top = await driveListChildren(token, rootFolderId);
  const docsFolder = top.find((f) => f.name === 'documents');
  const photosFolder = top.find((f) => f.name === 'photos');

  const manifest = {
    hero: [],
    highlights: [],
    boathouse: [],
    coaches: {},
    sponsors: {},
    colleges: {},
    regattas: {},
    athletes: {},
    fleet: {},
  };

  if (docsFolder) {
    fs.mkdirSync(DOCS_DIR, { recursive: true });
    const pdfs = await driveListChildren(token, docsFolder.id);
    for (const f of pdfs) {
      if (!f.name.toLowerCase().endsWith('.pdf')) continue;
      const buf = await driveDownloadBuffer(token, f.id);
      fs.writeFileSync(path.join(DOCS_DIR, f.name), buf);
      console.log(`[sync-cms] Synced PDF: /docs/${f.name}`);
    }
  }

  if (photosFolder) {
    const subFolders = await driveListChildren(token, photosFolder.id);
    const byName = Object.fromEntries(subFolders.map((f) => [f.name.toLowerCase(), f]));

    if (byName.hero) {
      manifest.hero = await syncPhotoFolder(token, byName.hero.id, 'hero', 'hero', { shuffle: true });
    }
    if (byName.highlights) {
      manifest.highlights = await syncPhotoFolder(token, byName.highlights.id, 'highlights', 'highlights');
    }
    if (byName.boathouse) {
      manifest.boathouse = await syncPhotoFolder(token, byName.boathouse.id, 'boathouse', 'boathouse');
    }
    if (byName.coaches) {
      manifest.coaches = await syncKeyedPhotoFolder(token, byName.coaches.id, 'coaches', 'coaches');
    }
    if (byName.sponsors) {
      manifest.sponsors = await syncKeyedPhotoFolder(token, byName.sponsors.id, 'sponsors', 'sponsors');
    }
    const collegesFolder = [byName.colleges, byName.blades].find(
      (f) => f && f.mimeType === 'application/vnd.google-apps.folder'
    );
    if (collegesFolder) {
      manifest.colleges = await syncKeyedPhotoFolder(token, collegesFolder.id, 'colleges', 'colleges');
    }
    if (byName.regattas) {
      const regDirs = await driveListChildren(token, byName.regattas.id);
      for (const dir of regDirs) {
        if (dir.mimeType !== 'application/vnd.google-apps.folder') continue;
        manifest.regattas[dir.name] = await syncPhotoFolder(token, dir.id, `regattas/${dir.name}`, 'regatta');
      }
    }
    if (byName.athletes) {
      const athItems = await driveListChildren(token, byName.athletes.id);
      const directAthletes = await syncKeyedPhotoFolder(token, byName.athletes.id, 'athletes', 'athlete');
      for (const [slug, url] of Object.entries(directAthletes)) {
        manifest.athletes[slug] = [url];
      }
      for (const dir of athItems) {
        if (dir.mimeType !== 'application/vnd.google-apps.folder') continue;
        manifest.athletes[dir.name] = await syncPhotoFolder(token, dir.id, `athletes/${dir.name}`, 'athlete');
      }
    }
    if (byName.fleet) {
      const fleetItems = await driveListChildren(token, byName.fleet.id);
      const directFleet = await syncKeyedPhotoFolder(token, byName.fleet.id, 'fleet', 'fleet');
      for (const [slug, url] of Object.entries(directFleet)) {
        manifest.fleet[slug] = [url];
      }
      for (const dir of fleetItems) {
        if (dir.mimeType !== 'application/vnd.google-apps.folder') continue;
        manifest.fleet[dir.name] = await syncPhotoFolder(token, dir.id, `fleet/${dir.name}`, 'fleet');
      }
    }
  }

  fs.mkdirSync(LIVE_DATA_DIR, { recursive: true });
  fs.writeFileSync(path.join(LIVE_DATA_DIR, 'media-manifest.json'), JSON.stringify(manifest, null, 2));
  console.log(
    `[sync-cms] Media sync complete: hero=${manifest.hero.length}, highlights=${manifest.highlights.length}, boathouse=${manifest.boathouse.length}, coaches=${Object.keys(manifest.coaches).length}, sponsors=${Object.keys(manifest.sponsors).length}, colleges=${Object.keys(manifest.colleges).length}, regattas=${Object.keys(manifest.regattas).length}, athletes=${Object.keys(manifest.athletes).length}, fleet=${Object.keys(manifest.fleet).length}`
  );
  return {
    hero: manifest.hero.length,
    highlights: manifest.highlights.length,
    boathouse: manifest.boathouse.length,
    coaches: Object.keys(manifest.coaches).length,
    sponsors: Object.keys(manifest.sponsors).length,
    colleges: Object.keys(manifest.colleges).length,
    regattas: Object.keys(manifest.regattas).length,
    athletes: Object.keys(manifest.athletes).length,
    fleet: Object.keys(manifest.fleet).length,
  };
}

function readSiteVersion() {
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
    return typeof pkg.version === 'string' ? pkg.version : '0.0.0';
  } catch {
    return '0.0.0';
  }
}

function writeBuildInfo(info) {
  const outPath = path.join(ROOT, 'public', 'build-info.json');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const version = readSiteVersion();
  fs.writeFileSync(
    outPath,
    JSON.stringify(
      {
        version,
        published_at: new Date().toISOString(),
        ...info,
      },
      null,
      2
    )
  );
  console.log(`[sync-cms] Wrote public/build-info.json (v${version}, ${info.source})`);
}

// ---------------------------------------------------------------------------
// 4. Main Orchestrator
// ---------------------------------------------------------------------------

async function main() {
  const creds = loadServiceAccount();
  if (!creds) {
    console.log('[sync-cms] No GOOGLE_SERVICE_ACCOUNT_JSON set — skipping live sync (building from src/data/seed/).');
    writeBuildInfo({ source: 'seed', sheets_synced: [], media: null });
    return;
  }

  console.log(`[sync-cms] Authenticating as ${creds.client_email}...`);
  const token = await getAccessToken(creds);
  fs.mkdirSync(LIVE_DATA_DIR, { recursive: true });
  const sheetsSynced = [];

  // Workbook 1: Site & News
  if (process.env.SHEET_ID_SITE_AND_NEWS) {
    const id = process.env.SHEET_ID_SITE_AND_NEWS;
    const cfgRows = await fetchSheetTab(token, id, 'Site_Config', ['key', 'value']);
    const newsRows = await fetchSheetTab(token, id, 'News', ['date', 'title', 'summary']);
    const faqRows = await fetchSheetTab(token, id, 'FAQs', ['category', 'question', 'answer']);
    const resRows = await fetchSheetTab(token, id, 'Resources', ['category', 'title', 'url_or_doc_file']);
    const kv = rowsToKeyValue(cfgRows);
    kv.banner_active = parseBool(kv.banner_active, false);
    kv.show_recruiting_page = parseBool(kv.show_recruiting_page, true);

    fs.writeFileSync(
      path.join(LIVE_DATA_DIR, 'site-and-news.json'),
      JSON.stringify(
        {
          siteConfig: kv,
          news: newsRows.map((r) => ({ ...r, pinned: parseBool(r.pinned, false), active: parseBool(r.active, true) })),
          faqs: faqRows.map((r) => ({ ...r, order: parseNum(r.order), active: parseBool(r.active, true) })),
          resources: resRows.map((r) => ({ ...r, order: parseNum(r.order), active: parseBool(r.active, true) })),
        },
        null,
        2
      )
    );
    console.log('[sync-cms] Synced Workbook 1: site-and-news.json');
    sheetsSynced.push('site-and-news');
  }

  // Workbook 2: Programs & Coaches
  if (process.env.SHEET_ID_PROGRAMS_AND_COACHES) {
    const id = process.env.SHEET_ID_PROGRAMS_AND_COACHES;
    const progRows = await fetchSheetTab(token, id, 'Programs', ['slug', 'title', 'status']);
    const tierRows = await fetchSheetTab(token, id, 'Program_Tiers', ['program_slug', 'tier_name', 'price']);
    const cbRows = await fetchSheetTab(token, id, 'Coaches_Board', ['group', 'name', 'role']);
    const recRows = await fetchSheetTab(token, id, 'Recruiting_Alumni', ['group', 'name', 'opt_in_confirmed']);

    fs.writeFileSync(
      path.join(LIVE_DATA_DIR, 'programs-and-coaches.json'),
      JSON.stringify(
        {
          programs: progRows.map((r) => ({
            ...r,
            start_date: r.start_date || '',
            end_date: r.end_date || '',
            requires_school_reg: parseBool(r.requires_school_reg, false),
            order: parseNum(r.order),
            active: parseBool(r.active, true),
          })),
          programTiers: tierRows.map((r) => ({ ...r, order: parseNum(r.order), active: parseBool(r.active, true) })),
          coachesBoard: cbRows.map((r) => ({ ...r, order: parseNum(r.order), active: parseBool(r.active, true) })),
          recruitingAlumni: recRows.map((r) => ({
            ...r,
            opt_in_confirmed: parseBool(r.opt_in_confirmed, false),
            active: parseBool(r.active, true),
          })),
        },
        null,
        2
      )
    );
    console.log('[sync-cms] Synced Workbook 2: programs-and-coaches.json');
    sheetsSynced.push('programs-and-coaches');
  }

  // Workbook 3: Regattas & Results
  if (process.env.SHEET_ID_REGATTAS_AND_RESULTS) {
    const id = process.env.SHEET_ID_REGATTAS_AND_RESULTS;
    const regRows = await fetchSheetTab(token, id, 'Regattas', ['slug', 'start_date', 'name', 'status']);
    const mfcRows = await fetchSheetTab(token, id, 'Mohawk_Fall_Classic', ['key', 'value']);
    const medRows = await fetchSheetTab(token, id, 'Medalists', ['year', 'regatta_name', 'event_boat', 'medal']);

    fs.writeFileSync(
      path.join(LIVE_DATA_DIR, 'regattas-and-results.json'),
      JSON.stringify(
        {
          regattas: regRows.map((r) => ({
            ...r,
            volunteers_needed: parseBool(r.volunteers_needed, false),
            active: parseBool(r.active, true),
          })),
          mohawkFallClassic: rowsToKeyValue(mfcRows),
          medalists: medRows.map((r) => ({ ...r, active: parseBool(r.active, true) })),
        },
        null,
        2
      )
    );
    console.log('[sync-cms] Synced Workbook 3: regattas-and-results.json');
    sheetsSynced.push('regattas-and-results');
  }

  // Workbook 4: Sponsors & Support
  if (process.env.SHEET_ID_SPONSORS_AND_SUPPORT) {
    const id = process.env.SHEET_ID_SPONSORS_AND_SUPPORT;
    const spRows = await fetchSheetTab(token, id, 'Sponsors', ['name', 'tier', 'impact_note']);
    const frRows = await fetchSheetTab(token, id, 'Fundraising_Events', ['name', 'description']);

    fs.writeFileSync(
      path.join(LIVE_DATA_DIR, 'sponsors-and-support.json'),
      JSON.stringify(
        {
          sponsors: spRows.map((r) => ({ ...r, order: parseNum(r.order), active: parseBool(r.active, true) })),
          fundraisingEvents: frRows.map((r) => ({ ...r, active: parseBool(r.active, true) })),
        },
        null,
        2
      )
    );
    console.log('[sync-cms] Synced Workbook 4: sponsors-and-support.json');
    sheetsSynced.push('sponsors-and-support');
  }

  // Workbook 5: Collegiate Alumni (env var OR auto-discovered inside DRIVE_ROOT_FOLDER_ID/cms/)
  let collegiateSheetId = process.env.SHEET_ID_COLLEGIATE_ALUMNI || '';
  if (!collegiateSheetId && process.env.DRIVE_ROOT_FOLDER_ID) {
    try {
      const rootChildren = await driveListChildren(token, process.env.DRIVE_ROOT_FOLDER_ID);
      const cmsFolder = rootChildren.find((f) => f.name === 'cms');
      if (cmsFolder) {
        const cmsFiles = await driveListChildren(token, cmsFolder.id);
        const match = cmsFiles.find(
          (f) => f.name === 'BHROW_Collegiate_Alumni' && f.mimeType === 'application/vnd.google-apps.spreadsheet'
        );
        if (match) collegiateSheetId = match.id;
      }
    } catch (err) {
      console.warn('[sync-cms] Could not auto-discover BHROW_Collegiate_Alumni:', err.message);
    }
  }

  if (collegiateSheetId) {
    const schoolRows = await fetchSheetTab(token, collegiateSheetId, 'Schools', ['name', 'slug', 'division']);
    let alumniRows = [];
    for (const tabName of ['Athletes', 'Athlete', 'Alumni']) {
      try {
        alumniRows = await fetchSheetTab(token, collegiateSheetId, tabName, ['name', 'grad_year', 'school']);
        break;
      } catch (err) {
        if (tabName === 'Alumni') throw err;
      }
    }

    const canonicalSchool = (raw) => {
      const s = String(raw || '').trim();
      if (s.startsWith('Northeastern University')) return 'Northeastern University';
      if (s.startsWith('University at Buffalo')) return 'University at Buffalo';
      return s;
    };

    const activeAlumniRows = alumniRows.filter((r) => parseBool(r.active, true) && r.name && r.school);
    const yearsBySchool = new Map();
    const countBySchool = new Map();
    const groupedAlumni = new Map();

    for (const r of activeAlumniRows) {
      const name = String(r.name).trim();
      const gradYear = String(r.grad_year || '').trim();
      const rawSchool = String(r.school).trim();
      const canon = canonicalSchool(rawSchool);
      const division = String(r.division || '').trim();
      const crewUrl = String(r.crew_url || '').trim();
      const rawNotes = String(r.notes || '').trim();
      const isInternalQaNote = /verify spelling|poster typo|listed as .+ on poster/i.test(rawNotes);
      const notes = isInternalQaNote ? '' : rawNotes;
      const yrNum = Number.parseInt(gradYear, 10) || 0;
      const group = String(r.group || '').trim() || (rawSchool === 'US National Team' ? 'National Team' : yrNum >= 2023 ? 'Collegiate' : 'Alumni');

      if (gradYear) {
        const set = yearsBySchool.get(canon) || new Set();
        set.add(gradYear);
        yearsBySchool.set(canon, set);
      }
      countBySchool.set(canon, (countBySchool.get(canon) || 0) + 1);

      const key = `${name.toLowerCase()}|${gradYear}`;
      if (!groupedAlumni.has(key)) {
        groupedAlumni.set(key, {
          name,
          grad_year: gradYear,
          schools: [rawSchool],
          division,
          crew_url: crewUrl,
          group,
          notes,
        });
      } else {
        const ex = groupedAlumni.get(key);
        if (!ex.schools.includes(rawSchool)) ex.schools.push(rawSchool);
        if (rawSchool === 'US National Team') ex.group = 'National Team';
        if (!ex.crew_url && crewUrl) ex.crew_url = crewUrl;
        if (!ex.notes && notes) ex.notes = notes;
      }
    }

    const activeSchools = schoolRows
      .filter((r) => parseBool(r.active, true) && r.name)
      .map((r) => {
        const name = String(r.name).trim();
        const yrs = Array.from(yearsBySchool.get(name) || []).sort();
        return {
          name,
          slug: String(r.slug || '').trim() || slugify(name),
          division: String(r.division || 'Club').trim(),
          division_label: String(r.division_label || r.division || 'Collegiate Club').trim(),
          years: yrs,
          years_display: yrs.map((y) => `'${y.slice(-2)}`).join(', '),
          alumni_count: countBySchool.get(name) || 0,
          crew_url: String(r.crew_url || '').trim(),
          color_primary: String(r.color_primary || '#551825').trim(),
          color_secondary: String(r.color_secondary || '#FFFFFF').trim(),
          notes: String(r.notes || '').trim(),
        };
      });

    const alumniList = Array.from(groupedAlumni.values())
      .map((a) => ({
        name: a.name,
        grad_year: a.grad_year,
        college_team: a.schools.join(' · '),
        division: a.division,
        crew_url: a.crew_url,
        group: a.group,
        notes: a.notes,
      }))
      .sort((a, b) => {
        const ya = Number.parseInt(a.grad_year, 10) || 0;
        const yb = Number.parseInt(b.grad_year, 10) || 0;
        if (yb !== ya) return yb - ya;
        return a.name.localeCompare(b.name);
      });

    fs.writeFileSync(
      path.join(LIVE_DATA_DIR, 'collegiate-destinations.json'),
      JSON.stringify({ schools: activeSchools, alumni: alumniList }, null, 2)
    );
    console.log(
      `[sync-cms] Synced Workbook 5: collegiate-destinations.json (${activeSchools.length} schools, ${alumniList.length} alumni)`
    );
    sheetsSynced.push('collegiate-destinations');
  }

  // Drive Assets (PDFs + Photos)
  let mediaCounts = null;
  if (process.env.DRIVE_ROOT_FOLDER_ID) {
    mediaCounts = await syncDriveAssets(token, process.env.DRIVE_ROOT_FOLDER_ID);
  }

  writeBuildInfo({
    source: 'live-cms',
    sheets_synced: sheetsSynced,
    media: mediaCounts,
  });

  console.log('[sync-cms] All live CMS sync tasks completed successfully.');
}

main().catch((err) => {
  console.error('[sync-cms] BUILD ABORTED — Keeping last known good site live on Cloudflare Pages.');
  console.error(err.message || err);
  process.exit(1);
});
