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

/**
 * Returns true when a program has an open registration window and a usable URL.
 */
export function hasLiveRegistrationUrl(status: string, url?: string): boolean {
  if (status.trim().toLowerCase() !== 'open') return false;
  if (!url) return false;
  const clean = url.trim();
  return clean.startsWith('http://') || clean.startsWith('https://');
}
