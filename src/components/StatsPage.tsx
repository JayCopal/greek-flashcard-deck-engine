import React, { useEffect, useState } from 'react';
import { ChevronDown, Play } from 'lucide-react';
import { DeckData } from '../types/schema';
import { formatDuration, getLearningTimeData } from '../utils/learningTime';
import { getAllSRSData } from '../utils/srs';
import { getActiveUser, getTodayKey } from '../utils/userStorage';
import { getWeeklyRace, WeekTotal, WeeklyRace } from '../utils/weeklyRace';
import { LearningTimeVisualizer } from './LearningTimeVisualizer';

interface StatsPageProps {
  deck: DeckData;
  onStartStudy: () => void;
}

const CHANGE_EVENTS = [
  'greek_deck_user_change',
  'greek_deck_progress_change',
  'greek_deck_learning_time_change',
  'greek_deck_prefs_change',
];

const parseKey = (key: string) => new Date(`${key}T12:00:00`);
const shortDate = (key: string) =>
  parseKey(key).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
const wholeMinutes = (seconds: number) =>
  formatDuration(seconds < 60 ? seconds : Math.floor(seconds / 60) * 60);
const cardCount = (cards: number) => `${cards} card${cards === 1 ? '' : 's'}`;

function raceMessage({ target, gapSeconds, isAhead, thisWeek }: WeeklyRace): string {
  if (!target) {
    return thisWeek.seconds > 0
      ? 'Your first week. This is the mark to beat next week.'
      : 'Study once to set your first mark.';
  }
  const rival = target.kind === 'lastWeek' ? 'last week' : 'your best week';
  return isAhead
    ? `You're ${formatDuration(gapSeconds)} ahead of ${rival}`
    : `${formatDuration(gapSeconds)} to beat ${rival}`;
}

const RaceBar: React.FC<{ label: string; week: number; max: number; className: string; detail: string }> = ({
  label,
  week,
  max,
  className,
  detail,
}) => (
  <div>
    <div className="flex items-baseline justify-between gap-3 text-sm mb-1">
      <span className="text-slate-300 font-medium">{label}</span>
      <span className="text-slate-400 text-xs">{detail}</span>
    </div>
    <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
      <div
        className={`h-full rounded-full transition-all duration-500 ${className}`}
        style={{ width: `${(week / max) * 100}%` }}
      />
    </div>
  </div>
);

const WeeklyBars: React.FC<{ weeks: WeekTotal[] }> = ({ weeks }) => {
  const max = Math.max(...weeks.map((w) => w.seconds), 1);
  return (
    <div className="flex items-end justify-end gap-1.5 sm:gap-3">
      {weeks.map((week, i) => {
        const isCurrent = i === weeks.length - 1;
        return (
          <div
            key={week.weekStart}
            className="flex-1 min-w-0 max-w-[5rem] flex flex-col items-center gap-1.5"
            title={`Week of ${shortDate(week.weekStart)}: ${formatDuration(week.seconds)}, ${cardCount(week.cards)}`}
          >
            <span className="text-[10px] sm:text-xs text-slate-300 text-center leading-tight">
              {wholeMinutes(week.seconds)}
            </span>
            <div className="h-24 w-full flex items-end">
              <div
                className={`w-full rounded-t-md ${isCurrent ? 'bg-sky-400' : 'bg-slate-600'}`}
                style={{ height: `${Math.max(2, (week.seconds / max) * 100)}%` }}
              />
            </div>
            <span className={`text-[10px] text-center leading-tight ${isCurrent ? 'text-sky-300 font-bold' : 'text-slate-500'}`}>
              {isCurrent ? 'Now' : shortDate(week.weekStart)}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export const StatsPage: React.FC<StatsPageProps> = ({ deck, onStartStudy }) => {
  const [, setVersion] = useState(0);
  const [showMore, setShowMore] = useState(false);

  useEffect(() => {
    const refresh = () => setVersion((v) => v + 1);
    CHANGE_EVENTS.forEach((name) => window.addEventListener(name, refresh));
    return () => CHANGE_EVENTS.forEach((name) => window.removeEventListener(name, refresh));
  }, []);

  const user = getActiveUser();
  const data = getLearningTimeData(user.id);
  const race = getWeeklyRace(data.records, getTodayKey());
  const { thisWeek, target } = race;

  const srs = getAllSRSData(user.id);
  const learned = deck.units
    .flatMap((u) => u.lessons.flatMap((l) => l.entries))
    .filter((c) => srs[c.id]?.isLearned && !srs[c.id]?.isExcluded).length;

  const rivalSeconds = target?.seconds ?? 0;
  const barMax = Math.max(thisWeek.seconds, rivalSeconds, 1);
  const rivalIsBest = target?.kind === 'bestWeek';
  const weekday = new Date().toLocaleDateString('en-US', { weekday: 'long' });

  return (
    <div className="space-y-5 max-w-3xl mx-auto pb-16 animate-in fade-in duration-200">
      <section className="glass-panel p-5 sm:p-7 rounded-3xl border-slate-800 space-y-5">
        <div>
          <h1 className="text-xs font-semibold uppercase tracking-wider text-slate-400">This week</h1>
          <p className="mt-1 text-4xl font-extrabold text-white tracking-tight">
            {formatDuration(thisWeek.seconds)}
            <span className="ml-3 text-base font-medium text-slate-400">{cardCount(thisWeek.cards)}</span>
          </p>
          <p className={`mt-2 text-lg font-bold ${race.isAhead ? 'text-emerald-400' : 'text-amber-300'}`}>
            {raceMessage(race)}
          </p>
        </div>

        {target && (
          <div className="space-y-3">
            <RaceBar
              label="This week"
              week={thisWeek.seconds}
              max={barMax}
              className={race.isAhead ? 'bg-emerald-400' : 'bg-sky-400'}
              detail={formatDuration(thisWeek.seconds)}
            />
            <RaceBar
              label={rivalIsBest ? 'Best week' : 'Last week'}
              week={rivalSeconds}
              max={barMax}
              className="bg-slate-500"
              detail={`${formatDuration(rivalSeconds)} · ${cardCount(target.cards)}`}
            />
            {!rivalIsBest && (
              <p className="text-xs text-slate-400">
                By {weekday} last week you had {formatDuration(race.lastWeekByNow)}
              </p>
            )}
          </div>
        )}

        <button
          type="button"
          onClick={onStartStudy}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-bold text-sm transition-colors"
        >
          <Play className="w-4 h-4 fill-current" />
          Study now
        </button>
      </section>

      <section className="glass-panel p-5 sm:p-6 rounded-3xl border-slate-800 space-y-4">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {race.weeks.length > 1 ? `Last ${race.weeks.length} weeks` : 'Your weeks'}
        </h2>
        <WeeklyBars weeks={race.weeks} />
        <dl className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-800">
          {[
            ['Best week', race.bestWeek ? wholeMinutes(race.bestWeek.seconds) : '—'],
            ['All time', wholeMinutes(data.allTimeSeconds)],
            ['Words learned', String(learned)],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs text-slate-400">{label}</dt>
              <dd className="text-lg font-bold text-white">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <button
        type="button"
        onClick={() => setShowMore((open) => !open)}
        aria-expanded={showMore}
        className="w-full flex items-center justify-between px-5 py-4 rounded-2xl glass-panel border-slate-800 text-sm font-semibold text-slate-200 hover:text-white"
      >
        <span>More: daily chart, rank, badges</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${showMore ? 'rotate-180' : ''}`} />
      </button>
      {showMore && <LearningTimeVisualizer />}
    </div>
  );
};
