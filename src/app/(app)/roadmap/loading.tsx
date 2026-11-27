import { RoadmapTabs } from '@/components/roadmap/RoadmapTabs';

export default function Loading() {
  return (
    <main className="w-full px-4 py-6 pb-24 sm:py-8">
      <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <h1 className="font-mono text-2xl font-bold uppercase leading-none tracking-[0.2em] sm:text-3xl text-text-primary">ROADMAP</h1>
        <RoadmapTabs active="week" />
      </header>
      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-text-disabled">[ LOADING… ]</p>
    </main>
  );
}
