import siteAndNewsSeed from '../data/seed/site-and-news.json';
import programsAndCoachesSeed from '../data/seed/programs-and-coaches.json';
import regattasAndResultsSeed from '../data/seed/regattas-and-results.json';
import sponsorsAndSupportSeed from '../data/seed/sponsors-and-support.json';

export type SiteAndNewsData = typeof siteAndNewsSeed;
export type ProgramsAndCoachesData = typeof programsAndCoachesSeed;
export type RegattasAndResultsData = typeof regattasAndResultsSeed;
export type SponsorsAndSupportData = typeof sponsorsAndSupportSeed;

export function getSiteAndNews(): SiteAndNewsData {
  return siteAndNewsSeed;
}

export function getProgramsAndCoaches(): ProgramsAndCoachesData {
  return programsAndCoachesSeed;
}

export function getRegattasAndResults(): RegattasAndResultsData {
  return regattasAndResultsSeed;
}

export function getSponsorsAndSupport(): SponsorsAndSupportData {
  return sponsorsAndSupportSeed;
}

export function getNextUpcomingRegatta() {
  const { regattas } = getRegattasAndResults();
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = regattas
    .filter((r) => r.active && (r.status === 'Upcoming' || r.start_date >= today))
    .sort((a, b) => a.start_date.localeCompare(b.start_date));
  return upcoming[0] ?? null;
}
