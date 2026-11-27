/**
 * The roadmap week view the user last looked at, kept in a cookie so the server
 * can render it directly: a bare /roadmap (sidebar link, reload, new tab) opens
 * where they left off with no flash of the wrong week.
 */
export type WeekTab = 'concepts' | 'practice' | 'reading' | 'notes';

export const ROADMAP_VIEW_COOKIE = 'roadmap_view';
export const ROADMAP_VIEW_MAX_AGE = 60 * 60 * 24 * 365;
export const WEEK_COUNT = 28;

const TABS: readonly WeekTab[] = ['concepts', 'practice', 'reading', 'notes'];

export function parseWeek(raw: string | undefined | null): number | null {
  if (!raw || !/^\d+$/.test(raw)) return null;
  const n = Number(raw);
  return n >= 1 && n <= WEEK_COUNT ? n : null;
}

export function parseTab(raw: string | undefined | null): WeekTab | null {
  return TABS.includes(raw as WeekTab) ? (raw as WeekTab) : null;
}

/** Cookie value is `<week>:<tab>`; anything malformed reads as nothing saved. */
export function parseRoadmapView(raw: string | undefined | null): { week: number | null; tab: WeekTab | null } {
  const [w, t] = (raw ?? '').split(':');
  return { week: parseWeek(w), tab: parseTab(t) };
}

export function serializeRoadmapView(week: number, tab: WeekTab): string {
  return `${week}:${tab}`;
}

/**
 * The URL wins; otherwise the saved view; otherwise the first unfinished week.
 * The saved tab only applies when the URL names no week, so a link like
 * /roadmap?w=3 opens week 3 on its default tab, not on a tab left over from week 9.
 */
export function resolveRoadmapView(
  params: { w?: string; t?: string },
  saved: string | undefined,
  fallbackWeek: number,
): { week: number; tab: WeekTab } {
  const urlWeek = parseWeek(params.w);
  const urlTab = parseTab(params.t);
  const stored = parseRoadmapView(saved);
  if (urlWeek !== null) return { week: urlWeek, tab: urlTab ?? 'concepts' };
  return { week: stored.week ?? fallbackWeek, tab: urlTab ?? stored.tab ?? 'concepts' };
}
