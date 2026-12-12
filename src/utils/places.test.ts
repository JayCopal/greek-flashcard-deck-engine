import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CardEntry, CardSRSData, DeckData, Unit } from '../types/schema';
import {
  Place,
  PlaceSource,
  describeSource,
  getPlaces,
  recordPlace,
  resolveCards,
  resumeIndex,
  upsertPlace,
} from './places';

const card = (id: string): CardEntry => ({ id, greek: id, english: id, audio: null, status: 'verified' });

const unit = (id: string, order: string, title: string, lessons: [string, string, string[]][]): Unit => ({
  id,
  order,
  title,
  lessons: lessons.map(([lessonId, lessonTitle, cards]) => ({
    unit_id: id,
    lesson_id: lessonId,
    title: lessonTitle,
    entries: cards.map(card),
  })),
});

const deck: DeckData = {
  manifest: { deck_title: 'Test Deck', source_language: 'en', target_language: 'el' },
  stats: {
    total_units: 2,
    total_lessons: 3,
    total_entries: 6,
    verified_count: 6,
    pending_count: 0,
    needs_review_count: 0,
    coverage_percentage: 100,
  },
  units: [
    unit('unit-01', '01', 'Greetings unit', [
      ['lesson-01', 'Χαιρετισμοί (Greetings)', ['a1', 'a2']],
      ['lesson-02', 'Numbers', ['a3']],
    ]),
    unit('unit-101', '101', 'Klik unit', [['lesson-01', 'Klik lesson', ['k1', 'k2', 'k3']]]),
  ],
};

const srs = (data: Partial<CardSRSData>): CardSRSData => ({
  cardId: '',
  isLearned: false,
  intervalDays: 0,
  repetition: 0,
  easeFactor: 2.5,
  ...data,
});

const srsMap: Record<string, CardSRSData> = {
  a1: srs({ isLearned: true }),
  a2: srs({ isExcluded: true }),
  a3: srs({ lastRating: 'again', nextReviewDue: '2000-01-01T00:00:00Z' }),
  k1: srs({ lastRating: 'hard', nextReviewDue: '2999-01-01T00:00:00Z' }),
  k2: srs({ lastRating: 'easy', nextReviewDue: '2000-01-01T00:00:00Z' }),
};

const ids = (source: PlaceSource) => resolveCards(deck, source, srsMap).map((c) => c.id);

const place = (source: PlaceSource, over: Partial<Place> = {}): Place => ({
  source,
  cardId: null,
  position: 0,
  total: 3,
  finished: false,
  updatedAt: '2026-01-01T00:00:00Z',
  ...over,
});

const store = new Map<string, string>();
beforeEach(() => {
  store.clear();
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
    removeItem: (k: string) => void store.delete(k),
  });
});

describe('upsertPlace', () => {
  it('puts the newest first and replaces the same source', () => {
    const list = [place({ kind: 'all' }), place({ kind: 'track', groupId: 'KEG-A1' })];
    const next = place({ kind: 'track', groupId: 'KEG-A1' }, { position: 2 });
    expect(upsertPlace(list, next)).toEqual([next, list[0]]);
  });

  it('keeps five', () => {
    let list: Place[] = [];
    for (let i = 1; i <= 6; i++) list = upsertPlace(list, place({ kind: 'unit', unitId: `u${i}` }));
    expect(list.map((p) => p.source.kind === 'unit' && p.source.unitId)).toEqual(['u6', 'u5', 'u4', 'u3', 'u2']);
  });
});

describe('resumeIndex', () => {
  const at = (cardId: string | null, position: number, finished = false) => ({ cardId, position, finished });

  it('finds the saved card wherever it now sits', () => {
    expect(resumeIndex(['a', 'b', 'c'], at('b', 0))).toBe(1);
  });
  it('falls back to the clamped position when the card is gone', () => {
    expect(resumeIndex(['a', 'b', 'c'], at('z', 7))).toBe(2);
    expect(resumeIndex(['a', 'b', 'c'], at('z', 1))).toBe(1);
  });
  it('is 0 for an empty list or a finished session', () => {
    expect(resumeIndex([], at('a', 3))).toBe(0);
    expect(resumeIndex(['a', 'b'], at('b', 1, true))).toBe(0);
  });
});

describe('resolveCards', () => {
  it('resolves lessons, units, tracks and all cards', () => {
    expect(ids({ kind: 'lesson', unitId: 'unit-01', lessonId: 'lesson-02' })).toEqual(['a3']);
    expect(ids({ kind: 'unit', unitId: 'unit-01' })).toEqual(['a1', 'a2', 'a3']);
    expect(ids({ kind: 'track', groupId: 'Klik-A1' })).toEqual(['k1', 'k2', 'k3']);
    expect(ids({ kind: 'all' })).toEqual(['a1', 'a2', 'a3', 'k1', 'k2', 'k3']);
  });

  it('resolves each practice set', () => {
    expect(ids({ kind: 'practice', set: 'due' })).toEqual(['a3', 'k2', 'k3']);
    expect(ids({ kind: 'practice', set: 'again' })).toEqual(['a3']);
    expect(ids({ kind: 'practice', set: 'hard' })).toEqual(['k1']);
    expect(ids({ kind: 'practice', set: 'good' })).toEqual([]);
    expect(ids({ kind: 'practice', set: 'easy' })).toEqual(['k2']);
    expect(ids({ kind: 'practice', set: 'new' })).toEqual(['k3']);
    expect(ids({ kind: 'practice', set: 'learned' })).toEqual(['a1']);
    expect(ids({ kind: 'practice', set: 'ignored' })).toEqual(['a2']);
  });

  it('returns nothing for something no longer in the deck', () => {
    expect(ids({ kind: 'unit', unitId: 'unit-99' })).toEqual([]);
    expect(ids({ kind: 'lesson', unitId: 'unit-01', lessonId: 'lesson-09' })).toEqual([]);
    expect(ids({ kind: 'track', groupId: 'Nope' })).toEqual([]);
  });
});

describe('describeSource', () => {
  it('names a lesson and keeps its ids', () => {
    const d = describeSource(deck, { kind: 'lesson', unitId: 'unit-01', lessonId: 'lesson-01' });
    expect(d).toMatchObject({ title: 'Χαιρετισμοί', unitId: 'unit-01', lessonId: 'lesson-01' });
    expect(d.lessonLabel).toBeTruthy();
  });

  it('gives mixed sessions no unit', () => {
    expect(describeSource(deck, { kind: 'practice', set: 'due' })).toEqual({ title: 'Due for review' });
    expect(describeSource(deck, { kind: 'all' })).toEqual({ title: 'All cards' });
    expect(describeSource(deck, { kind: 'track', groupId: 'Klik-A1' }).unitId).toBeUndefined();
  });
});

describe('stored places', () => {
  const key = 'greek_deck_recent_places_amy';

  it('keeps each learner separate', () => {
    recordPlace(place({ kind: 'all' }), 'amy');
    expect(getPlaces(deck, 'amy')).toHaveLength(1);
    expect(getPlaces(deck, 'ben')).toEqual([]);
  });

  it.each(['{', '{}', '[{"nope":1}]', '[null]', '[{"source":{"kind":"x"}}]'])(
    'treats unreadable data %s as no history',
    (raw) => {
      store.set(key, raw);
      expect(getPlaces(deck, 'amy')).toEqual([]);
    }
  );

  const legacy = (title: string, unitId = 'unit-101') =>
    store.set(
      'greek_deck_last_lesson_amy',
      JSON.stringify({ unitId, lessonId: 'lesson-01', title, timestamp: '2026-01-01T00:00:00Z' })
    );

  it('carries over an old record that matches its unit', () => {
    legacy('Klik unit');
    expect(getPlaces(deck, 'amy')).toEqual([
      place({ kind: 'unit', unitId: 'unit-101' }, { total: 3 }),
    ]);
  });

  it.each(['Test Deck', 'Test Deck • Due for Review'])('drops an old record overwritten by "%s"', (title) => {
    legacy(title);
    expect(getPlaces(deck, 'amy')).toEqual([]);
  });

  it('keeps the old record once it has been shown and something new is studied', () => {
    legacy('Klik unit');
    getPlaces(deck, 'amy');
    recordPlace(place({ kind: 'all' }), 'amy');
    expect(getPlaces(deck, 'amy').map((p) => p.source.kind)).toEqual(['all', 'unit']);
  });
});
