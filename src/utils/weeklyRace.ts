import { DailyTimeRecord } from './learningTime';

export interface WeekTotal {
  weekStart: string; // Monday, YYYY-MM-DD
  seconds: number;
  cards: number;
}

export interface WeeklyRace {
  thisWeek: WeekTotal;
  lastWeek: WeekTotal;
  lastWeekByNow: number; // seconds, last Monday through the same weekday
  target: { kind: 'lastWeek' | 'bestWeek'; seconds: number; cards: number } | null;
  gapSeconds: number; // behind: time needed to beat the target; ahead: the lead
  isAhead: boolean;
  weeks: WeekTotal[]; // oldest first, current week last
  bestWeek: WeekTotal | null; // includes the current week
}

const MAX_WEEKS = 8;

// Date keys are read at local noon so clock changes cannot move a day.
function parseKey(key: string): Date {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month - 1, day, 12);
}

function toKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

function addDays(key: string, days: number): string {
  const date = parseKey(key);
  date.setDate(date.getDate() + days);
  return toKey(date);
}

const weekdayIndex = (key: string) => (parseKey(key).getDay() + 6) % 7; // Monday = 0
const mondayOf = (key: string) => addDays(key, -weekdayIndex(key));

export function getWeeklyRace(
  records: Record<string, DailyTimeRecord>,
  todayKey: string,
): WeeklyRace {
  const totals = new Map<string, WeekTotal>();
  const totalFor = (weekStart: string): WeekTotal =>
    totals.get(weekStart) ?? { weekStart, seconds: 0, cards: 0 };

  const thisStart = mondayOf(todayKey);
  const lastStart = addDays(thisStart, -7);
  const lastSameDay = addDays(todayKey, -7);
  let lastWeekByNow = 0;

  for (const [key, record] of Object.entries(records)) {
    if (record.seconds <= 0 || key > todayKey) continue;
    const week = totalFor(mondayOf(key));
    totals.set(week.weekStart, {
      weekStart: week.weekStart,
      seconds: week.seconds + record.seconds,
      cards: week.cards + record.cardsReviewed,
    });
    if (key >= lastStart && key <= lastSameDay) lastWeekByNow += record.seconds;
  }

  const thisWeek = totalFor(thisStart);
  const lastWeek = totalFor(lastStart);

  const best = (list: WeekTotal[]): WeekTotal | null =>
    list.reduce<WeekTotal | null>((top, w) => (!top || w.seconds > top.seconds ? w : top), null);

  const bestEarlier = best([...totals.values()].filter((w) => w.weekStart < thisStart));
  const target: WeeklyRace['target'] =
    lastWeek.seconds > 0
      ? { kind: 'lastWeek', seconds: lastWeek.seconds, cards: lastWeek.cards }
      : bestEarlier
        ? { kind: 'bestWeek', seconds: bestEarlier.seconds, cards: bestEarlier.cards }
        : null;

  const isAhead = target !== null && thisWeek.seconds > target.seconds;
  const gapSeconds =
    target === null
      ? 0
      : isAhead
        ? thisWeek.seconds - target.seconds
        : target.seconds - thisWeek.seconds + 1;

  const firstStart = [...totals.keys()].sort()[0] ?? thisStart;
  const weeks: WeekTotal[] = [];
  for (let back = MAX_WEEKS - 1; back >= 0; back--) {
    const start = addDays(thisStart, -7 * back);
    if (start >= firstStart) weeks.push(totalFor(start));
  }

  return {
    thisWeek,
    lastWeek,
    lastWeekByNow,
    target,
    gapSeconds,
    isAhead,
    weeks,
    bestWeek: best([...totals.values()]),
  };
}
