'use client';

import { useEffect, useState, type ComponentProps, type ReactNode } from 'react';
import { ROADMAP_VIEW_COOKIE, ROADMAP_VIEW_MAX_AGE, serializeRoadmapView, type WeekTab } from '@/lib/domain/roadmap-view';
import { WeekHeader } from './WeekHeader';

export type { WeekTab };
const TABS: WeekTab[] = ['concepts', 'practice', 'reading', 'notes'];

/** Remember the view for the server (bare /roadmap restores it) and keep the URL shareable. */
function useRememberView(week: number, tab: WeekTab) {
  useEffect(() => {
    document.cookie = `${ROADMAP_VIEW_COOKIE}=${serializeRoadmapView(week, tab)}; path=/; max-age=${ROADMAP_VIEW_MAX_AGE}; samesite=lax`;
    const url = `/roadmap?w=${week}&t=${tab}`;
    if (window.location.pathname + window.location.search !== url) {
      window.history.replaceState(window.history.state, '', url);
    }
  }, [week, tab]);
}

/**
 * Tab bar plus all four panels stacked in one grid cell: the cell is as tall as the
 * tallest panel, so switching tabs never changes the page height or the scroll position.
 */
export function WeekWorkspace({ initialTab, panels, ...header }: {
  initialTab: WeekTab;
  panels: Record<WeekTab, ReactNode>;
} & Omit<ComponentProps<typeof WeekHeader>, 'tab' | 'onTab'>) {
  const [tab, setTab] = useState<WeekTab>(initialTab);
  useRememberView(header.week, tab);

  return (
    <>
      <WeekHeader {...header} tab={tab} onTab={setTab} />
      <div className="grid grid-cols-[minmax(0,1fr)]">
        {TABS.map((t) => (
          <div
            key={t}
            role="tabpanel"
            id={`week-panel-${t}`}
            aria-labelledby={`week-tab-${t}`}
            aria-hidden={tab !== t}
            inert={tab !== t}
            className={`col-start-1 row-start-1 min-w-0 space-y-4 ${tab === t ? '' : 'invisible'}`}
          >
            {panels[t]}
          </div>
        ))}
      </div>
    </>
  );
}
