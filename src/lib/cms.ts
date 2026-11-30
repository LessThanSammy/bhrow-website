import siteAndNewsSeed from '../data/seed/site-and-news.json';
import programsAndCoachesSeed from '../data/seed/programs-and-coaches.json';
import regattasAndResultsSeed from '../data/seed/regattas-and-results.json';
import sponsorsAndSupportSeed from '../data/seed/sponsors-and-support.json';

export type SiteAndNewsData = typeof siteAndNewsSeed;
export type ProgramsAndCoachesData = typeof programsAndCoachesSeed;
export type RegattasAndResultsData = typeof regattasAndResultsSeed;
export type SponsorsAndSupportData = typeof sponsorsAndSupportSeed;

export interface MediaManifest {
  hero: string[];
  highlights: string[];
  boathouse: string[];
  coaches: Record<string, string>;
  sponsors: Record<string, string>;
  regattas: Record<string, string[]>;
  athletes: Record<string, string[]>;
}

const liveModules = import.meta.glob('../data/live/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, Record<string, unknown>>;

function loadWithFallback<T>(filename: string, fallback: T): T {
  const key = `../data/live/${filename}`;
  const liveData = liveModules[key];
  if (liveData && typeof liveData === 'object') {
    return { ...fallback, ...(liveData as Partial<T>) };
  }
  return fallback;
}

export function slugifyMediaKey(input?: string | null): string {
  if (!input) return '';
  return String(input)
    .replace(/\.[a-z0-9]+$/i, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function findSyncedAsset(
  map: Record<string, string>,
  ...candidates: Array<string | undefined | null>
): string | null {
  for (const raw of candidates) {
    if (!raw) continue;
    if (map[raw]) return map[raw];
    const key = slugifyMediaKey(raw);
    if (key && map[key]) return map[key];
  }
  return null;
}

export function findSyncedGallery(
  map: Record<string, string[]>,
  ...candidates: Array<string | undefined | null>
): string[] {
  for (const raw of candidates) {
    if (!raw) continue;
    if (map[raw]?.length) return map[raw];
    const key = slugifyMediaKey(raw);
    if (key && map[key]?.length) return map[key];
  }
  return [];
}

export function getSiteAndNews(): SiteAndNewsData {
  return loadWithFallback('site-and-news.json', siteAndNewsSeed);
}

export function getProgramsAndCoaches(): ProgramsAndCoachesData {
  return loadWithFallback('programs-and-coaches.json', programsAndCoachesSeed);
}

export function getRegattasAndResults(): RegattasAndResultsData {
  return loadWithFallback('regattas-and-results.json', regattasAndResultsSeed);
}

export function getSponsorsAndSupport(): SponsorsAndSupportData {
  return loadWithFallback('sponsors-and-support.json', sponsorsAndSupportSeed);
}

export function getSyncedMedia(): MediaManifest {
  return loadWithFallback<MediaManifest>('media-manifest.json', {
    hero: [],
    highlights: [],
    boathouse: [],
    coaches: {},
    sponsors: {},
    regattas: {},
    athletes: {},
  });
}

export function getNextUpcomingRegatta() {
  const { regattas } = getRegattasAndResults();
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = regattas
    .filter((r) => r.active && (r.status === 'Upcoming' || r.start_date >= today))
    .sort((a, b) => a.start_date.localeCompare(b.start_date));
  return upcoming[0] ?? null;
}
