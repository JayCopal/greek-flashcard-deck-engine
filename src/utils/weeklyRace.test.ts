import { describe, expect, it } from 'vitest';
import { DailyTimeRecord } from './learningTime';
import { getWeeklyRace } from './weeklyRace';

const records = (days: Record<string, number>): Record<string, DailyTimeRecord> =>
  Object.fromEntries(
    Object.entries(days).map(([date, seconds]) => [
      date,
      { date, seconds, sessionsCount: 1, cardsReviewed: seconds / 60, xp: 0, lastActive: '' },
    ]),
  );

// 2026-12-12 is a Saturday; its week began Monday 2026-12-07.
const TODAY = '2026-12-12';

describe('getWeeklyRace', () => {
  it('reports the time needed to beat last week when behind', () => {
    const race = getWeeklyRace(records({ '2026-12-07': 600, '2026-12-01': 900 }), TODAY);
    expect(race.target).toEqual({ kind: 'lastWeek', seconds: 900, cards: 15 });
    expect(race.isAhead).toBe(false);
    expect(race.gapSeconds).toBe(301);
    expect(race.thisWeek).toEqual({ weekStart: '2026-12-07', seconds: 600, cards: 10 });
    expect(race.lastWeek).toEqual({ weekStart: '2026-11-30', seconds: 900, cards: 15 });
  });

  it('reports the lead when ahead', () => {
    const race = getWeeklyRace(records({ '2026-12-07': 900, '2026-12-01': 600 }), TODAY);
    expect(race.isAhead).toBe(true);
    expect(race.gapSeconds).toBe(300);
  });

  it('treats a tie as one second short', () => {
    const race = getWeeklyRace(records({ '2026-12-07': 600, '2026-12-01': 600 }), TODAY);
    expect(race.isAhead).toBe(false);
    expect(race.gapSeconds).toBe(1);
  });

  it('races the best earlier week when last week was empty', () => {
    const race = getWeeklyRace(records({ '2026-12-07': 60, '2026-11-17': 1200, '2026-11-10': 300 }), TODAY);
    expect(race.target).toEqual({ kind: 'bestWeek', seconds: 1200, cards: 20 });
    expect(race.gapSeconds).toBe(1141);
  });

  it('has no target without earlier study', () => {
    const race = getWeeklyRace(records({ '2026-12-08': 600 }), TODAY);
    expect(race.target).toBeNull();
    expect(race.bestWeek?.seconds).toBe(600);
  });

  it('handles a learner with no records', () => {
    const race = getWeeklyRace({}, TODAY);
    expect(race.target).toBeNull();
    expect(race.bestWeek).toBeNull();
    expect(race.weeks).toEqual([{ weekStart: '2026-12-07', seconds: 0, cards: 0 }]);
  });

  it('puts Sunday in the week that began the Monday before', () => {
    const race = getWeeklyRace(records({ '2026-12-13': 120 }), '2026-12-13');
    expect(race.thisWeek).toMatchObject({ weekStart: '2026-12-07', seconds: 120 });
  });

  it('keeps a week together across the new year', () => {
    const race = getWeeklyRace(records({ '2026-12-28': 60, '2027-01-02': 60, '2026-12-27': 30 }), '2027-01-02');
    expect(race.thisWeek).toMatchObject({ weekStart: '2026-12-28', seconds: 120 });
    expect(race.lastWeek).toMatchObject({ weekStart: '2026-12-21', seconds: 30 });
  });

  it('counts last week only up to the same weekday', () => {
    // Wednesday 2026-12-09: Mon-Wed of last week count, Thursday does not.
    const race = getWeeklyRace(
      records({ '2026-11-30': 100, '2026-12-02': 200, '2026-12-03': 400 }),
      '2026-12-09',
    );
    expect(race.lastWeekByNow).toBe(300);
    expect(race.lastWeek.seconds).toBe(700);
  });

  it('shows a missed week as empty', () => {
    const race = getWeeklyRace(records({ '2026-11-24': 60, '2026-12-07': 60 }), TODAY);
    expect(race.weeks.map((w) => w.seconds)).toEqual([60, 0, 60]);
  });

  it('keeps at most 8 weekly bars but remembers an older best week', () => {
    const race = getWeeklyRace(records({ '2026-08-03': 5000, '2026-12-07': 60 }), TODAY);
    expect(race.weeks).toHaveLength(8);
    expect(race.weeks[7].weekStart).toBe('2026-12-07');
    expect(race.bestWeek).toMatchObject({ weekStart: '2026-08-03', seconds: 5000 });
  });
});
