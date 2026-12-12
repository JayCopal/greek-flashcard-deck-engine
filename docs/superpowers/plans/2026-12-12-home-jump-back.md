# Home "Jump Back In" Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A home page that resumes the exact card you stopped on, with recent places, one row per track, and three tabs.

**Architecture:** A study session is described by a `PlaceSource` (what was chosen). Cards, title and lesson IDs are derived from it, so a saved place is just the source plus the card reached. `Dashboard.tsx` is replaced by `Home`, `TrackView` and `LessonCard`.

**Tech Stack:** React 18, TypeScript, Tailwind, Vite 5, Vitest 2 (new dev dependency).

**Spec:** `docs/superpowers/specs/2026-12-12-home-jump-back-design.md`

## Global Constraints

- Storage: `localStorage` key `greek_deck_recent_places_<userId>`, mirrored with `mirrorKeyToIndexedDB`.
- Works offline in the static PWA. Keep the dark theme and track colours.
- Five most recent places, newest first, one entry per source.
- Tabs: Home, Practice, Stats. Keyboard keys 1-5 and ? keep their targets.
- No layout change to the card study screen.
- No commits unless the user asks.

## Review Focus

1. Saved card no longer in the set: open at the same position, clamped.
2. Saved lesson removed from the deck, or practice set now empty: no crash, row not clickable or hidden.
3. Unreadable or wrong-shaped stored JSON: treated as no history.
4. Old "last lesson" record written by a mixed session: dropped.
5. Switching learner: only that learner's places show.

---

### Task 1: Places module

**Files:** Create `src/utils/places.ts`, `src/utils/places.test.ts`, `src/utils/lessonInfo.ts` (move `parseLessonInfo` out of `Dashboard.tsx`). Modify `package.json` (`"test": "vitest run"`), `src/utils/userStorage.ts` (add the key to both cleanup lists; remove `setLastStudiedLesson`).

**Interfaces — produces:**

```ts
type PracticeSetId = 'due'|'again'|'hard'|'good'|'easy'|'new'|'learned'|'ignored';
type PlaceSource =
  | { kind: 'lesson'; unitId: string; lessonId: string }
  | { kind: 'unit'; unitId: string }
  | { kind: 'track'; groupId: string }
  | { kind: 'practice'; set: PracticeSetId }
  | { kind: 'all' };
interface Place { source: PlaceSource; cardId: string|null; position: number; total: number; finished: boolean; updatedAt: string }
const MAX_PLACES = 5;
placeKey(source): string
upsertPlace(places: Place[], next: Place): Place[]
resumeIndex(cardIds: string[], place: Pick<Place,'cardId'|'position'|'finished'>): number
resolveCards(deck, source, srsMap: Record<string, CardSRSData>): CardEntry[]
describeSource(deck, source): { title: string; lessonLabel?: string; unitId?: string; lessonId?: string; lesson?: Lesson }
sourceOptions(source): { hideExcluded?: boolean; hideLearned?: boolean } | undefined
getPlaces(deck, userId: string): Place[]     // includes the legacy record when there is no history
recordPlace(place: Place, userId: string): void   // dispatches 'greek_deck_places_change'
```

`title` is the lesson's clean title, the track name, "Due for review" (and "Again cards", "Hard cards", "Good cards", "Easy cards", "New cards", "Learnt cards", "Ignored cards"), or "All cards". Practice set filters are exactly those in `Practice.tsx` today.

- [ ] Install Vitest: `npm i -D vitest@^2`
- [ ] Write `places.test.ts` with a two-track fixture deck and a Map-backed `localStorage` stub:
  - `upsertPlace` puts the newest first, replaces the same source, keeps 5.
  - `resumeIndex(['a','b','c'], {cardId:'b',position:0,finished:false}) === 1`
  - missing card: `{cardId:'z',position:7}` gives `2`; empty list gives `0`; `finished:true` gives `0`.
  - `resolveCards` for lesson, unit, track, all, each practice set; unknown unit gives `[]`.
  - `describeSource` for a mixed source has no `unitId`.
  - `getPlaces` returns `[]` for `"{"`, `"{}"` and `[{"nope":1}]`.
  - legacy record whose title matches its unit becomes one place; title "Deck • Due for Review" or the deck title is dropped.
  - places recorded for learner A are not returned for learner B.
- [ ] Run `npm test`; expect failure (module missing).
- [ ] Implement; run `npm test`; expect all pass.

### Task 2: Study session records and resumes

**Files:** Modify `src/components/StudySession.tsx`, `src/components/Practice.tsx`, `src/App.tsx`.

**Interfaces — produces:**
- `onStartStudy(source: PlaceSource, resume?: Place)` is the only way any page starts a session.
- `StudySession` new props: `resume?: Place | null`, `onProgress?: (p: {cardId: string; position: number; total: number; finished: boolean}) => void`.

- [ ] `StudySession`: initial `currentIndex` from `resumeIndex` over the filtered cards; report progress when the current card changes and `finished: true` at completion; delete the `setLastStudiedLesson` effect.
- [ ] `StudySession`: stop guessing a unit from the first card ID. Without `unitId`, the header shows the title instead of a lesson label and no status is offered. "Back to Dashboard" reads "Back to Home".
- [ ] `App`: hold `{source, cards, resume}` for the session; `resume` follows progress so returning from Settings keeps the card. Empty card lists do not start.
- [ ] `Practice`: build its sets with `resolveCards` and start with a source.
- [ ] Run `npx tsc --noEmit` after Task 3 (the two tasks share the signature).

### Task 3: Home, track view and tabs

**Files:** Create `src/components/Home.tsx`, `src/components/TrackView.tsx`, `src/components/LessonCard.tsx`, `src/utils/tracks.ts`, `src/utils/lessonStatus.ts`. Delete `src/components/Dashboard.tsx`. Modify `src/App.tsx`, `src/components/Settings.tsx`, `src/components/Help.tsx`.

**Interfaces — produces:**
- `getUnitGroup(unit): string`, `getTracks(units, srsMap): Track[]` (id, name, lessonsCount, cardsCount, learnedCardsCount, masteryPercentage, audioPercentage), ordered as today.
- `Home({deck, onStartStudy, onOpenTrack, onOpenStats, onInspectLesson})`
- `TrackView({deck, groupId, onStartStudy, onBack, onInspectLesson, onRefresh})`
- `LessonCard({deck, unit, onStartStudy, onInspectLesson, onRefresh})`

- [ ] `LessonCard`: today's card with status select and notes popup, minus the group button.
- [ ] `Home` (order): Jump back in ("Card n of m", Resume, or "Start again" when finished; new learner sees "Start here" with the first lesson of the first track) · up to 4 Recent rows ("card n", or "n left" for practice sets) · today line (streak, minutes of goal) opening Stats · search (results replace tracks) · one row per track (name, mastery %). Places that resolve to no cards are not shown.
- [ ] `TrackView`: back button, track header, "Study whole track", status filter, lesson cards.
- [ ] `App`: tabs Home/Practice/Stats; remove the header and phone play buttons; `openTrack` lives in history state so browser Back returns home; leaving a session lands on Home; study-time panel renders on Stats.
- [ ] `Settings`: "Deck editor" (disabled offline) and "Help & shortcuts" buttons at the top. `Help`: update wording about tabs.
- [ ] Run `npm test` and `npm run build`; expect both to pass.

### Task 4: Verify in the browser

- [ ] At 375×812: Resume and Recent visible without scrolling; page about two screens tall.
- [ ] Study a lesson to card 3, exit, reload: Resume opens card 3.
- [ ] Start a practice set: the lesson place stays in Recent.
- [ ] Track row opens the track; browser Back returns home.
- [ ] Desktop width: tabs, Settings → editor and help, no console errors.
