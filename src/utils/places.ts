import { CardEntry, CardSRSData, DeckData, Lesson, Unit } from '../types/schema';
import { mirrorKeyToIndexedDB } from './indexedDBStorage';
import { parseLessonInfo } from './lessonInfo';
import { getCardRatingStatus, isCardDue } from './srs';
import { formatLessonLabel, getGroupMetadata, parseLessonCode } from './unitNaming';
import { getLastStudiedLesson } from './userStorage';

export const PRACTICE_SET_TITLES = {
  due: 'Due for review',
  again: 'Again cards',
  hard: 'Hard cards',
  good: 'Good cards',
  easy: 'Easy cards',
  new: 'New cards',
  learned: 'Learnt cards',
  ignored: 'Ignored cards',
} as const;

export type PracticeSetId = keyof typeof PRACTICE_SET_TITLES;

/** What the learner chose to study. */
export type PlaceSource =
  | { kind: 'lesson'; unitId: string; lessonId: string }
  | { kind: 'unit'; unitId: string }
  | { kind: 'track'; groupId: string }
  | { kind: 'practice'; set: PracticeSetId }
  | { kind: 'all' };

/** A source plus how far the learner got through it. */
export interface Place {
  source: PlaceSource;
  cardId: string | null;
  position: number;
  total: number;
  finished: boolean;
  updatedAt: string;
}

export const MAX_PLACES = 5;

const storageKey = (userId: string) => `greek_deck_recent_places_${userId}`;

export function placeKey(source: PlaceSource): string {
  switch (source.kind) {
    case 'lesson':
      return `lesson:${source.unitId}/${source.lessonId}`;
    case 'unit':
      return `unit:${source.unitId}`;
    case 'track':
      return `track:${source.groupId}`;
    case 'practice':
      return `practice:${source.set}`;
    case 'all':
      return 'all';
  }
}

export function upsertPlace(places: Place[], next: Place): Place[] {
  const key = placeKey(next.source);
  return [next, ...places.filter((p) => placeKey(p.source) !== key)].slice(0, MAX_PLACES);
}

export function resumeIndex(cardIds: string[], place: Pick<Place, 'cardId' | 'position' | 'finished'>): number {
  if (place.finished || cardIds.length === 0) return 0;
  const found = place.cardId ? cardIds.indexOf(place.cardId) : -1;
  if (found >= 0) return found;
  return Math.max(0, Math.min(place.position, cardIds.length - 1));
}

export function getUnitGroup(unit: Unit): string {
  return parseLessonCode(unit.order || unit.id).group;
}

const cardsOfUnits = (units: Unit[]): CardEntry[] =>
  units.flatMap((u) => u.lessons.flatMap((l) => l.entries));

function practiceFilter(set: PracticeSetId, srs: CardSRSData | undefined): boolean {
  const learned = Boolean(srs?.isLearned);
  const excluded = Boolean(srs?.isExcluded);
  if (set === 'learned') return learned && !excluded;
  if (set === 'ignored') return excluded && !learned;
  if (learned || excluded) return false;
  if (set === 'due') return !srs || isCardDue(srs);
  return getCardRatingStatus(srs) === set;
}

export function resolveCards(
  deck: DeckData,
  source: PlaceSource,
  srsMap: Record<string, CardSRSData>
): CardEntry[] {
  switch (source.kind) {
    case 'all':
      return cardsOfUnits(deck.units);
    case 'practice':
      return cardsOfUnits(deck.units).filter((c) => practiceFilter(source.set, srsMap[c.id]));
    case 'track':
      return cardsOfUnits(
        deck.units.filter((u) => getUnitGroup(u).toLowerCase() === source.groupId.toLowerCase())
      );
    case 'unit':
      return cardsOfUnits(deck.units.filter((u) => u.id === source.unitId));
    case 'lesson': {
      const unit = deck.units.find((u) => u.id === source.unitId);
      return unit?.lessons.find((l) => l.lesson_id === source.lessonId)?.entries ?? [];
    }
  }
}

export interface SourceDescription {
  title: string;
  lessonLabel?: string;
  unitId?: string;
  lessonId?: string;
  lesson?: Lesson;
}

export function describeSource(deck: DeckData, source: PlaceSource): SourceDescription {
  if (source.kind === 'all') return { title: 'All cards' };
  if (source.kind === 'practice') return { title: PRACTICE_SET_TITLES[source.set] };
  if (source.kind === 'track') return { title: getGroupMetadata(source.groupId).name };

  const unit = deck.units.find((u) => u.id === source.unitId);
  const lesson =
    source.kind === 'lesson'
      ? unit?.lessons.find((l) => l.lesson_id === source.lessonId)
      : unit?.lessons[0];
  if (!unit || !lesson) return { title: 'Lesson' };

  return {
    title: parseLessonInfo(unit, lesson).primaryTitle,
    lessonLabel: formatLessonLabel(unit),
    unitId: unit.id,
    lessonId: lesson.lesson_id,
    lesson,
  };
}

/** Sets made of learnt or ignored cards have to show what the learner usually hides. */
export function sourceOptions(source: PlaceSource): { hideExcluded?: boolean; hideLearned?: boolean } | undefined {
  if (source.kind !== 'practice') return undefined;
  if (source.set === 'learned') return { hideLearned: false, hideExcluded: true };
  if (source.set === 'ignored') return { hideExcluded: false, hideLearned: true };
  return undefined;
}

function isSource(value: unknown): value is PlaceSource {
  if (!value || typeof value !== 'object') return false;
  const s = value as Record<string, unknown>;
  switch (s.kind) {
    case 'all':
      return true;
    case 'practice':
      return typeof s.set === 'string' && s.set in PRACTICE_SET_TITLES;
    case 'track':
      return typeof s.groupId === 'string';
    case 'unit':
      return typeof s.unitId === 'string';
    case 'lesson':
      return typeof s.unitId === 'string' && typeof s.lessonId === 'string';
    default:
      return false;
  }
}

function parsePlaces(raw: string): Place[] {
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data.filter(
      (p): p is Place => Boolean(p) && isSource(p.source) && typeof p.position === 'number'
    );
  } catch {
    return [];
  }
}

function writePlaces(places: Place[], userId: string): void {
  try {
    const key = storageKey(userId);
    const json = JSON.stringify(places);
    localStorage.setItem(key, json);
    mirrorKeyToIndexedDB(key, json);
  } catch {
    // Storage full or unavailable: resuming is a convenience, so carry on.
  }
}

/**
 * The single "last lesson" record from before history existed. Mixed sessions used to
 * overwrite it with a guessed unit, so it only counts when its title matches that unit.
 */
function legacyPlace(deck: DeckData, userId: string): Place | null {
  const legacy = getLastStudiedLesson(userId);
  if (!legacy?.unitId) return null;
  const wanted = legacy.unitId.toLowerCase();
  const unit = deck.units.find(
    (u) =>
      u.id.toLowerCase() === wanted ||
      String(u.order).toLowerCase() === wanted ||
      `unit-${String(u.order).toLowerCase()}` === wanted
  );
  if (!unit) return null;

  const matches = (l: Lesson) =>
    l.title === legacy.title || parseLessonInfo(unit, l).primaryTitle === legacy.title;
  const lesson = unit.lessons.find(matches);
  if (!lesson && unit.title !== legacy.title) return null;

  const source: PlaceSource =
    lesson && unit.lessons.length > 1
      ? { kind: 'lesson', unitId: unit.id, lessonId: lesson.lesson_id }
      : { kind: 'unit', unitId: unit.id };

  return {
    source,
    cardId: null,
    position: 0,
    total: resolveCards(deck, source, {}).length,
    finished: false,
    updatedAt: legacy.timestamp,
  };
}

export function getPlaces(deck: DeckData, userId: string): Place[] {
  const raw = localStorage.getItem(storageKey(userId));
  if (raw !== null) return parsePlaces(raw);

  const legacy = legacyPlace(deck, userId);
  if (!legacy) return [];
  writePlaces([legacy], userId);
  return [legacy];
}

export function recordPlace(place: Place, userId: string): void {
  const raw = localStorage.getItem(storageKey(userId));
  writePlaces(upsertPlace(raw ? parsePlaces(raw) : [], place), userId);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('greek_deck_places_change'));
  }
}
