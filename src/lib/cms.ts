import siteAndNewsSeed from '../data/seed/site-and-news.json';
import programsAndCoachesSeed from '../data/seed/programs-and-coaches.json';
import regattasAndResultsSeed from '../data/seed/regattas-and-results.json';
import sponsorsAndSupportSeed from '../data/seed/sponsors-and-support.json';
import collegiateDestinationsSeed from '../data/seed/collegiate-destinations.json';

export type SiteConfig = Omit<
  typeof siteAndNewsSeed.siteConfig,
  'banner_active' | 'email_program_director' | 'show_recruiting_page'
> & {
  banner_active: boolean;
  email_program_director: string;
  show_recruiting_page: boolean;
};

export interface SiteAndNewsData {
  siteConfig: SiteConfig;
  news: typeof siteAndNewsSeed.news;
  faqs: typeof siteAndNewsSeed.faqs;
  resources: typeof siteAndNewsSeed.resources;
}

export type Program = Omit<
  (typeof programsAndCoachesSeed.programs)[number],
  'start_date' | 'end_date'
> & {
  start_date?: string;
  end_date?: string;
};

export type ProgramTier = (typeof programsAndCoachesSeed.programTiers)[number];

export type CoachesBoardMember = (typeof programsAndCoachesSeed.coachesBoard)[number] & {
  photo_file?: string;
};

export type RecruitingAlumniEntry = (typeof programsAndCoachesSeed.recruitingAlumni)[number] & {
  photo_folder_slug?: string;
  college_logo_file?: string;
};

export interface ProgramsAndCoachesData {
  programs: Program[];
  programTiers: ProgramTier[];
  coachesBoard: CoachesBoardMember[];
  recruitingAlumni: RecruitingAlumniEntry[];
}

export type RegattaEntry = (typeof regattasAndResultsSeed.regattas)[number];
export type MohawkFallClassicConfig = typeof regattasAndResultsSeed.mohawkFallClassic;

export interface MedalistEntry {
  year: string;
  regatta_name: string;
  event_boat: string;
  medal: string;
  notes: string;
  active: boolean;
}

export interface RegattasAndResultsData {
  regattas: RegattaEntry[];
  mohawkFallClassic: MohawkFallClassicConfig;
  medalists: MedalistEntry[];
}

export type Sponsor = (typeof sponsorsAndSupportSeed.sponsors)[number] & {
  logo_file?: string;
};

export type FundraisingEvent = (typeof sponsorsAndSupportSeed.fundraisingEvents)[number];

export interface SponsorsAndSupportData {
  sponsors: Sponsor[];
  fundraisingEvents: FundraisingEvent[];
}

export interface MediaManifest {
  hero: string[];
  highlights: string[];
  boathouse: string[];
  coaches: Record<string, string>;
  sponsors: Record<string, string>;
  colleges: Record<string, string>;
  regattas: Record<string, string[]>;
  athletes: Record<string, string[]>;
  fleet: Record<string, string[]>;
}

const DEFAULT_PROGRAM_DIRECTOR_EMAIL = 'sjackson@bhrow.com';

const liveModules = import.meta.glob('../data/live/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, Record<string, unknown>>;

function getLiveModule<T>(filename: string): Partial<T> | null {
  const key = `../data/live/${filename}`;
  const liveData = liveModules[key];
  if (liveData && typeof liveData === 'object') {
    return liveData as Partial<T>;
  }
  return null;
}

function loadWithFallback<T>(filename: string, fallback: T): T {
  const liveData = getLiveModule<T>(filename);
  if (liveData) {
    return { ...fallback, ...liveData };
  }
  return fallback;
}

function coerceBool(value: unknown, defaultVal = true): boolean {
  if (typeof value === 'boolean') return value;
  if (value === undefined || value === null) return defaultVal;
  const clean = String(value).trim().toLowerCase();
  if (clean === '') return defaultVal;
  if (['false', '0', 'no', 'n', 'off'].includes(clean)) return false;
  if (['true', '1', 'yes', 'y', 'on'].includes(clean)) return true;
  return defaultVal;
}

function mergeDefinedRecord<T extends Record<string, unknown>>(
  seedObj: T,
  liveObj?: Partial<T> | null
): T {
  if (!liveObj || typeof liveObj !== 'object') {
    return { ...seedObj };
  }
  const merged: Record<string, unknown> = { ...seedObj };
  for (const [k, v] of Object.entries(liveObj)) {
    if (v !== undefined && v !== null) {
      merged[k] = v;
    }
  }
  return merged as T;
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
  const live = getLiveModule<SiteAndNewsData>('site-and-news.json');
  const seedRaw = siteAndNewsSeed.siteConfig as Record<string, unknown>;
  const seedEmailDirector =
    typeof seedRaw.email_program_director === 'string' && seedRaw.email_program_director.trim() !== ''
      ? seedRaw.email_program_director.trim()
      : DEFAULT_PROGRAM_DIRECTOR_EMAIL;

  const seedSiteConfig: SiteConfig = {
    ...siteAndNewsSeed.siteConfig,
    banner_active: coerceBool(seedRaw.banner_active, false),
    email_program_director: seedEmailDirector,
    show_recruiting_page: coerceBool(seedRaw.show_recruiting_page, true),
  };

  const mergedConfig = mergeDefinedRecord(
    seedSiteConfig,
    live?.siteConfig as Partial<SiteConfig> | undefined
  );

  const siteConfig: SiteConfig = {
    ...mergedConfig,
    banner_active: coerceBool(mergedConfig.banner_active, false),
    email_program_director:
      typeof mergedConfig.email_program_director === 'string' &&
      mergedConfig.email_program_director.trim() !== ''
        ? mergedConfig.email_program_director.trim()
        : seedEmailDirector,
    show_recruiting_page: coerceBool(mergedConfig.show_recruiting_page, true),
  };

  return {
    ...siteAndNewsSeed,
    ...(live ?? {}),
    siteConfig,
  };
}

export function getProgramsAndCoaches(): ProgramsAndCoachesData {
  return loadWithFallback<ProgramsAndCoachesData>(
    'programs-and-coaches.json',
    programsAndCoachesSeed as ProgramsAndCoachesData
  );
}

export function getRegattasAndResults(): RegattasAndResultsData {
  const live = getLiveModule<RegattasAndResultsData>('regattas-and-results.json');
  const mohawkFallClassic = mergeDefinedRecord(
    regattasAndResultsSeed.mohawkFallClassic,
    live?.mohawkFallClassic
  );
  return {
    ...regattasAndResultsSeed,
    ...(live ?? {}),
    mohawkFallClassic,
  };
}

export function getSponsorsAndSupport(): SponsorsAndSupportData {
  return loadWithFallback<SponsorsAndSupportData>(
    'sponsors-and-support.json',
    sponsorsAndSupportSeed as SponsorsAndSupportData
  );
}

export function getSyncedMedia(): MediaManifest {
  const merged = loadWithFallback<MediaManifest>('media-manifest.json', {
    hero: [],
    highlights: [],
    boathouse: [],
    coaches: {},
    sponsors: {},
    colleges: {},
    regattas: {},
    athletes: {},
    fleet: {},
  });
  return {
    hero: Array.isArray(merged.hero) ? merged.hero : [],
    highlights: Array.isArray(merged.highlights) ? merged.highlights : [],
    boathouse: Array.isArray(merged.boathouse) ? merged.boathouse : [],
    coaches: merged.coaches ?? {},
    sponsors: merged.sponsors ?? {},
    colleges: merged.colleges ?? {},
    regattas: merged.regattas ?? {},
    athletes: merged.athletes ?? {},
    fleet: merged.fleet ?? {},
  };
}

export interface CollegiateDestination {
  name: string;
  slug: string;
  division: string;
  division_label: string;
  years: string[];
  years_display: string;
  alumni_count: number;
  crew_url: string;
  color_primary: string;
  color_secondary: string;
  notes: string;
}

export interface CollegiateAlumniEntry {
  name: string;
  grad_year: string;
  college_team: string;
  division: string;
  crew_url: string;
  group: string;
  notes: string;
}

export interface CollegiateDestinationsData {
  schools: CollegiateDestination[];
  alumni: CollegiateAlumniEntry[];
}

export function getCollegiateDestinations(): CollegiateDestinationsData {
  const data = loadWithFallback<CollegiateDestinationsData>(
    'collegiate-destinations.json',
    collegiateDestinationsSeed as CollegiateDestinationsData
  );
  return {
    schools: Array.isArray(data.schools) ? data.schools : [],
    alumni: Array.isArray(data.alumni) ? data.alumni : [],
  };
}

export function getNextUpcomingRegatta() {
  const { regattas } = getRegattasAndResults();
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = regattas
    .filter((r) => r.active && (r.status === 'Upcoming' || r.start_date >= today))
    .sort((a, b) => a.start_date.localeCompare(b.start_date));
  return upcoming[0] ?? null;
}
