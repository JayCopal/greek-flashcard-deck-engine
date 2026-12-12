# Statistics Week Race Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the statistics page with a week-vs-week race against the learner's past.

**Architecture:** A pure function turns the saved daily records into weekly figures. A new `StatsPage` renders them, with the trimmed visualizer under "More". Deck upkeep moves to a `DeckHealth` section in the Editor.

**Tech Stack:** React, TypeScript, Tailwind, Vitest

**Spec:** `docs/superpowers/specs/2026-12-12-statistics-week-race-design.md`

## Global Constraints
- No new tracking or storage changes.
- Weeks start Monday. Up to 8 weekly bars, none before the first recorded week.
- "More" is closed by default.
- Export is hidden in the installed or offline app.
- No commits unless the user asks.

## Review Focus
- Sunday belongs to the week that began the previous Monday (tested, Task 1).
- Year boundary and clock changes must not move a day into another week (tested, Task 1).
- A learner with no records sees an invitation, not zeros framed as a loss (tested, Task 1).
- Switching learner updates every figure (Task 2, browser check).
- Narrow phone width: the race card and bars do not overflow (Task 4, browser check).

---

### Task 1: Weekly race figures

**Files:** Create `src/utils/weeklyRace.ts`, `src/utils/weeklyRace.test.ts`

**Produces:**
```ts
export interface WeekTotal { weekStart: string; seconds: number; cards: number }
export interface WeeklyRace {
  thisWeek: WeekTotal;
  lastWeek: WeekTotal;
  lastWeekByNow: number;                 // seconds, last Monday through the same weekday
  target: { kind: 'lastWeek' | 'bestWeek'; seconds: number; cards: number } | null;
  gapSeconds: number;                    // behind: to beat (target - this + 1); ahead: lead
  isAhead: boolean;
  weeks: WeekTotal[];                    // oldest first, at most 8, current last
  bestWeek: WeekTotal | null;            // includes the current week
}
export function getWeeklyRace(records: Record<string, DailyTimeRecord>, todayKey: string): WeeklyRace
```

- [ ] Write tests: behind (this 600s, last 900s → gap 301); ahead (900 vs 600 → isAhead, gap 300); tie (gap 1, not ahead); no last week → target `bestWeek` from an older week; no earlier study → target null; empty records → `weeks` length 1, `bestWeek` null; Sunday; year boundary (today 2027-01-02, week starts 2026-12-28); same-weekday cut-off; gap week shown as zero; cap of 8.
- [ ] Run `npm test` and see them fail.
- [ ] Implement, parsing date keys at local noon.
- [ ] Run `npm test` and see them pass.

### Task 2: Statistics page

**Files:** Create `src/components/StatsPage.tsx`; modify `src/components/LearningTimeVisualizer.tsx`, `src/utils/learningTime.ts`, `src/App.tsx`; delete `src/components/LearningTimeWidget.tsx`

**Consumes:** `getWeeklyRace`. **Produces:** `StatsPage: React.FC<{ deck: DeckData; onStartStudy: () => void }>`

- [ ] Build race card, weekly bars (each with date and time readable), "Best week · All time · Words learned", and a closed "More" holding the visualizer.
- [ ] Re-read on the user, progress, learning-time and prefs change events.
- [ ] Trim the visualizer to chart, rank card and badges; drop the now unused `motivationalMessage`.
- [ ] Run `npx tsc --noEmit`: no errors.

### Task 3: Deck health in the Editor

**Files:** Create `src/components/DeckHealth.tsx`; modify `src/components/DeckEditor.tsx`; delete `src/components/OverviewStats.tsx`

**Produces:** `DeckHealth: React.FC<{ deck: DeckData; onRefresh: () => void; canExport: boolean }>`

- [ ] Move total cards, audio coverage, pending, needs review, the coverage bar, Reload and Export PWA. Render at the bottom of the Editor with `canExport={!isPwaMode}`.
- [ ] Run `npx tsc --noEmit`: no errors.

### Task 4: Verify

- [ ] `npm test` and `npm run build` pass.
- [ ] In the browser with seeded records: behind, ahead and empty states, "More", learner switch, Editor section, phone width, no console errors.
