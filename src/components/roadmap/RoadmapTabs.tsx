import Link from 'next/link';

const TABS = [
  { value: 'week', label: 'Week', href: '/roadmap' },
  { value: 'capstones', label: 'Capstones', href: '/roadmap/capstones' },
  { value: 'resources', label: 'Resources', href: '/roadmap/resources' },
  { value: 'library', label: 'Notes', href: '/roadmap/library' },
] as const;

/** Segmented link row (GoalsFilter recipe). */
export function RoadmapTabs({ active }: { active: (typeof TABS)[number]['value'] }) {
  return (
    <div className="flex w-full items-center rounded-full border border-border-visible p-0.5 sm:inline-flex sm:w-auto" data-testid="roadmap-tabs">
      {TABS.map((t) => (
        <Link
          key={t.value}
          href={t.href}
          aria-current={active === t.value ? 'page' : undefined}
          className={
            'flex-1 whitespace-nowrap rounded-full px-2 py-1.5 text-center font-mono text-[10px] uppercase tracking-[0.06em] transition-colors sm:flex-none sm:px-3 sm:text-[11px] sm:tracking-[0.08em] duration-200 ease-out motion-reduce:transition-none ' +
            (active === t.value ? 'bg-text-display text-background' : 'text-text-secondary hover:text-text-primary')
          }
        >
          {t.label}
        </Link>
      ))}
    </div>
  );
}
