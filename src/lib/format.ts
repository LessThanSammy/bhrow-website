const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Formats an ISO date string ("2027-04-24") into human-friendly "Apr 24, 2027".
 * Returns the original string cleanly if it's already human-formatted or "TBD".
 */
export function formatDisplayDate(raw: string | undefined | null): string {
  if (!raw) return '';
  const trimmed = raw.trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!match) return trimmed;
  const year = Number(match[1]);
  const monthIdx = Number(match[2]) - 1;
  const day = Number(match[3]);
  if (monthIdx < 0 || monthIdx > 11) return trimmed;
  return `${MONTHS[monthIdx]} ${day}, ${year}`;
}

/**
 * Formats a start/end ISO date pair ("2027-04-24", "2027-04-25") -> "Apr 24–25, 2027".
 */
export function formatDateRange(start: string, end?: string): string {
  if (!end || end === start) return formatDisplayDate(start);
  const s = /^(\d{4})-(\d{2})-(\d{2})$/.exec(start.trim());
  const e = /^(\d{4})-(\d{2})-(\d{2})$/.exec(end.trim());
  if (!s || !e) return `${formatDisplayDate(start)} – ${formatDisplayDate(end)}`;
  if (s[1] === e[1] && s[2] === e[2]) {
    return `${MONTHS[Number(s[2]) - 1]} ${Number(s[3])}–${Number(e[3])}, ${s[1]}`;
  }
  return `${formatDisplayDate(start)} – ${formatDisplayDate(end)}`;
}

/**
 * Returns true if a config value is blank or contains placeholder markers like "TBD".
 */
export function isPlaceholderValue(val: string | undefined | null): boolean {
  if (!val) return true;
  const clean = val.trim();
  if (!clean || clean.startsWith('#')) return true;
  return /\btbd\b/i.test(clean);
}

interface IsoDateParts {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
}

function parseIsoDateParts(raw?: string | null): IsoDateParts | null {
  if (!raw) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  const check = new Date(Date.UTC(year, month - 1, day));
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return null;
  }
  return { year, month, day };
}

function utcDateClamped(year: number, month: number, day: number): number {
  const lastDayOfMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return Date.UTC(year, month - 1, Math.min(day, lastDayOfMonth));
}

/**
 * Returns true if the URL is a valid http(s) registration link and,
 * when hosted on crewlab.io, points to a specific program deep link
 * rather than the bare crewlab.io root homepage.
 */
export function isCrewlabDeepLink(url?: string | null): boolean {
  if (isPlaceholderValue(url)) return false;
  const clean = url!.trim();
  let parsed: URL;
  try {
    parsed = new URL(clean);
  } catch {
    return false;
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return false;
  }
  const host = parsed.hostname.toLowerCase();
  if (host === 'crewlab.io' || host.endsWith('.crewlab.io')) {
    const normalizedPath = parsed.pathname.replace(/\/+$/, '');
    const hasPath = normalizedPath.length > 0;
    const hasSearch = parsed.search.replace(/^\?/, '').length > 0;
    const hasHash = parsed.hash.replace(/^#/, '').length > 0;
    return hasPath || hasSearch || hasHash;
  }
  return true;
}

const LIVE_REGISTRATION_STATUSES = new Set(['open', 'closing soon']);

/**
 * Returns true when a program has an active registration window ("Open" or
 * "Closing Soon") AND a usable deep-link registration URL.
 */
export function hasLiveRegistrationUrl(status: string, url?: string | null): boolean {
  const normalized = (status ?? '').trim().toLowerCase();
  if (!LIVE_REGISTRATION_STATUSES.has(normalized)) return false;
  return isCrewlabDeepLink(url);
}

/**
 * Maps all 5 supported program statuses to semantic badge CSS classes.
 */
export function getProgramStatusBadgeClass(status: string): string {
  switch ((status ?? '').trim().toLowerCase()) {
    case 'open':
      return 'badge-open';
    case 'closing soon':
      return 'badge-closing';
    case 'in progress':
      return 'badge-in-progress';
    case 'coming soon':
      return 'badge-soon';
    default:
      return 'badge-closed';
  }
}

export interface ProgramSortable {
  slug: string;
  start_date?: string;
  end_date?: string;
  order?: number;
}

const CANONICAL_SEASON_ANCHORS: Record<
  string,
  { startMonth: number; startDay: number; endMonth: number; endDay: number }
> = {
  winter: { startMonth: 12, startDay: 1, endMonth: 2, endDay: 20 },
  spring: { startMonth: 3, startDay: 2, endMonth: 6, endDay: 1 },
  adult: { startMonth: 7, startDay: 1, endMonth: 9, endDay: 30 },
  'learn-to-row': { startMonth: 7, startDay: 6, endMonth: 8, endDay: 14 },
  summer: { startMonth: 7, startDay: 6, endMonth: 8, endDay: 21 },
  fall: { startMonth: 9, startDay: 1, endMonth: 11, endDay: 1 },
};

function resolveProgramWindow(
  program: ProgramSortable,
  todayYear: number,
  todayMs: number
): { bucket: number; startMs: number } {
  const parsedStart = parseIsoDateParts(program.start_date);
  const parsedEnd = parseIsoDateParts(program.end_date);

  let startYear: number;
  let startMonth: number;
  let startDay: number;
  let endYear: number;
  let endMonth: number;
  let endDay: number;

  if (parsedStart) {
    startYear = parsedStart.year;
    startMonth = parsedStart.month;
    startDay = parsedStart.day;
    if (parsedEnd) {
      endYear = parsedEnd.year;
      endMonth = parsedEnd.month;
      endDay = parsedEnd.day;
    } else {
      endYear = startYear;
      endMonth = startMonth;
      endDay = startDay;
    }

    let startMs = utcDateClamped(startYear, startMonth, startDay);
    let endMs = utcDateClamped(endYear, endMonth, endDay);
    if (endMs < startMs) {
      if (endYear === startYear && endMonth < startMonth) {
        endYear += 1;
        endMs = utcDateClamped(endYear, endMonth, endDay);
      } else {
        endYear = startYear;
        endMonth = startMonth;
        endDay = startDay;
        endMs = startMs;
      }
    }

    if (endMs < todayMs) {
      const yearDiff = Math.max(1, todayYear - endYear);
      startYear += yearDiff;
      endYear += yearDiff;
      startMs = utcDateClamped(startYear, startMonth, startDay);
      endMs = utcDateClamped(endYear, endMonth, endDay);
      if (endMs < todayMs) {
        startYear += 1;
        endYear += 1;
        startMs = utcDateClamped(startYear, startMonth, startDay);
        endMs = utcDateClamped(endYear, endMonth, endDay);
      }
    }

    const bucket = startMs <= todayMs && todayMs <= endMs ? 0 : 1;
    return { bucket, startMs };
  }

  const anchor = CANONICAL_SEASON_ANCHORS[(program.slug ?? '').trim().toLowerCase()];
  if (!anchor) {
    return { bucket: 2, startMs: Number.MAX_SAFE_INTEGER };
  }

  const spansYear =
    anchor.endMonth < anchor.startMonth ||
    (anchor.endMonth === anchor.startMonth && anchor.endDay < anchor.startDay);

  startYear = spansYear ? todayYear - 1 : todayYear;
  endYear = todayYear;
  let startMs = utcDateClamped(startYear, anchor.startMonth, anchor.startDay);
  let endMs = utcDateClamped(endYear, anchor.endMonth, anchor.endDay);

  if (endMs < todayMs) {
    startYear += 1;
    endYear += 1;
    startMs = utcDateClamped(startYear, anchor.startMonth, anchor.startDay);
    endMs = utcDateClamped(endYear, anchor.endMonth, anchor.endDay);
  }

  const bucket = startMs <= todayMs && todayMs <= endMs ? 0 : 1;
  return { bucket, startMs };
}

/**
 * Sorts programs chronologically starting from the currently active season,
 * followed by the next upcoming seasons in rolling 12-month order.
 * Falls back to canonical annual slug anchors if start_date/end_date are absent.
 */
export function sortProgramsChronologically<T extends ProgramSortable>(
  programs: T[],
  now: Date = new Date()
): T[] {
  const effectiveNow = now instanceof Date && !Number.isNaN(now.getTime()) ? now : new Date();
  const todayYear = effectiveNow.getUTCFullYear();
  const todayMs = Date.UTC(todayYear, effectiveNow.getUTCMonth(), effectiveNow.getUTCDate());

  return programs
    .map((item) => ({
      item,
      ...resolveProgramWindow(item, todayYear, todayMs),
    }))
    .sort((a, b) => {
      if (a.bucket !== b.bucket) return a.bucket - b.bucket;
      if (a.startMs !== b.startMs) return a.startMs - b.startMs;
      const orderDiff = (a.item.order ?? 99) - (b.item.order ?? 99);
      if (orderDiff !== 0) return orderDiff;
      return a.item.slug.localeCompare(b.item.slug);
    })
    .map((entry) => entry.item);
}

/**
 * Formats ISO start/end dates into a concise visual timeline label
 * (e.g., "Dec – Feb", "Mar – Jun", "Jul – Aug", "Jul"), falling back cleanly.
 */
export function formatSeasonMonthRange(
  startDate?: string,
  endDate?: string,
  fallback = ''
): string {
  const s = parseIsoDateParts(startDate);
  if (!s) return (fallback ?? '').trim();
  const startLabel = MONTHS[s.month - 1];
  const e = parseIsoDateParts(endDate);
  if (!e) return startLabel;
  const endLabel = MONTHS[e.month - 1];
  if (s.month === e.month) {
    return s.year === e.year ? startLabel : `${startLabel} ${s.year} – ${endLabel} ${e.year}`;
  }
  return `${startLabel} – ${endLabel}`;
}

/**
 * Returns a stable URL fragment anchor for a Masters program tier card
 * (e.g., "masters-winter", "masters-spring", "masters-summer",
 * "masters-october", "masters-full-year", "masters-learn-to-row").
 */
export function getMastersTierAnchor(tierName: string): string {
  const lower = (tierName ?? '').toLowerCase();
  if (lower.includes('learn-to-row') || lower.includes('learn to row')) return 'masters-learn-to-row';
  if (lower.includes('full year')) return 'masters-full-year';
  if (lower.includes('winter')) return 'masters-winter';
  if (lower.includes('spring')) return 'masters-spring';
  if (lower.includes('october')) return 'masters-october';
  if (lower.includes('summer')) return 'masters-summer';
  const slug = lower.replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  return `masters-${slug || 'season'}`;
}
