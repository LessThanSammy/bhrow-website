import fs from 'node:fs';
import path from 'node:path';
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
  regattas: Record<string, string[]>;
  athletes: Record<string, string[]>;
}

const LIVE_DIR = path.join(process.cwd(), 'src', 'data', 'live');

function loadWithFallback<T>(filename: string, fallback: T): T {
  const livePath = path.join(LIVE_DIR, filename);
  if (fs.existsSync(livePath)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(livePath, 'utf8'));
      return { ...fallback, ...parsed };
    } catch (err) {
      console.warn(`[cms] Could not parse ${livePath}, using seed fallback:`, err);
    }
  }
  return fallback;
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
