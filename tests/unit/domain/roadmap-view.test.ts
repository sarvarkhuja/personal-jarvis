import { describe, expect, it } from 'vitest';
import { parseRoadmapView, resolveRoadmapView, serializeRoadmapView } from '@/lib/domain/roadmap-view';

describe('roadmap view cookie', () => {
  it('round-trips week and tab', () => {
    expect(parseRoadmapView(serializeRoadmapView(7, 'practice'))).toEqual({ week: 7, tab: 'practice' });
  });

  it('reads malformed values as nothing saved', () => {
    expect(parseRoadmapView(undefined)).toEqual({ week: null, tab: null });
    expect(parseRoadmapView('99:bogus')).toEqual({ week: null, tab: null });
    expect(parseRoadmapView('0:notes')).toEqual({ week: null, tab: 'notes' });
    expect(parseRoadmapView('3.5')).toEqual({ week: null, tab: null });
  });
});

describe('resolveRoadmapView', () => {
  it('prefers the URL week and ignores the saved tab for it', () => {
    expect(resolveRoadmapView({ w: '3' }, '9:notes', 1)).toEqual({ week: 3, tab: 'concepts' });
    expect(resolveRoadmapView({ w: '3', t: 'reading' }, '9:notes', 1)).toEqual({ week: 3, tab: 'reading' });
  });

  it('restores the saved view on a bare /roadmap', () => {
    expect(resolveRoadmapView({}, '9:notes', 1)).toEqual({ week: 9, tab: 'notes' });
  });

  it('falls back to the current week when nothing valid is saved', () => {
    expect(resolveRoadmapView({}, undefined, 4)).toEqual({ week: 4, tab: 'concepts' });
    expect(resolveRoadmapView({ w: '40' }, 'junk', 4)).toEqual({ week: 4, tab: 'concepts' });
  });
});
