import { useState } from 'react';
import { ChevronRight, Flame, Play, Search, X } from 'lucide-react';
import { DeckData } from '../types/schema';
import { unitMatchesQuery } from '../utils/lessonInfo';
import { getLearningStatsComparison } from '../utils/learningTime';
import { Place, describeSource, getPlaces, getUnitGroup, placeKey, resolveCards } from '../utils/places';
import { getAllSRSData } from '../utils/srs';
import { getTracks } from '../utils/tracks';
import { getGroupMetadata } from '../utils/unitNaming';
import { getDailyReviewData } from '../utils/userStorage';
import { useLearner } from '../utils/useLearner';
import { LessonCard, StartStudy } from './LessonCard';

const MAX_RESULTS = 30;

interface HomeProps {
  deck: DeckData;
  onStartStudy: StartStudy;
  onOpenTrack: (groupId: string) => void;
  onOpenStats: () => void;
  onInspectLesson: (unitId: string, lessonId: string) => void;
  onRefresh: () => void;
}

export const Home: React.FC<HomeProps> = ({
  deck,
  onStartStudy,
  onOpenTrack,
  onOpenStats,
  onInspectLesson,
  onRefresh,
}) => {
  const { activeUser } = useLearner();
  const [query, setQuery] = useState('');

  const srsMap = getAllSRSData(activeUser.id);
  const places = getPlaces(deck, activeUser.id).filter((p) => resolveCards(deck, p.source, srsMap).length > 0);
  const [latest, ...recent] = places;
  const tracks = getTracks(deck.units, srsMap);
  const firstUnit = deck.units.find((u) => getUnitGroup(u) === tracks[0]?.id);

  const stats = getLearningStatsComparison(activeUser.id);
  const daily = getDailyReviewData(activeUser.id);

  const results = query.trim() ? deck.units.filter((u) => unitMatchesQuery(u, query)) : null;

  const kindLabel = (place: Place) => {
    const { source } = place;
    if (source.kind === 'track') return 'Whole track';
    if (source.kind === 'practice' || source.kind === 'all') return 'Practice';
    return describeSource(deck, source).lessonLabel;
  };

  const progressLabel = (place: Place) => {
    if (place.finished) return 'Start again';
    if (place.source.kind === 'practice') return `${Math.max(place.total - place.position, 0)} left`;
    return `card ${place.position + 1}`;
  };

  return (
    <div className="space-y-4 max-w-2xl mx-auto pb-10">
      {latest ? (
        <section className="rounded-2xl p-4 sm:p-5 bg-gradient-to-r from-sky-950/70 via-slate-900 to-indigo-950/60 border border-sky-500/30 shadow-xl">
          <h2 className="text-xs font-bold uppercase tracking-wider text-sky-400">Jump back in</h2>
          <p className="text-lg sm:text-xl font-bold text-white mt-1 leading-snug line-clamp-2">
            {describeSource(deck, latest.source).title}
          </p>
          <p className="text-xs text-slate-400 mt-0.5">
            {kindLabel(latest)} • {latest.finished ? 'Finished' : `Card ${latest.position + 1} of ${latest.total}`}
          </p>
          <button
            type="button"
            onClick={() => onStartStudy(latest.source, latest)}
            className="mt-3 w-full py-3 rounded-xl bg-sky-500 hover:bg-sky-400 active:scale-[0.99] text-white font-bold text-sm shadow-md shadow-sky-500/25 flex items-center justify-center gap-2"
          >
            <Play className="w-4 h-4 fill-current" />
            {latest.finished ? 'Start again' : 'Resume'}
          </button>
        </section>
      ) : (
        firstUnit && (
          <section className="rounded-2xl p-4 sm:p-5 bg-slate-900 border border-sky-500/30">
            <h2 className="text-xs font-bold uppercase tracking-wider text-sky-400">Start here</h2>
            <p className="text-lg font-bold text-white mt-1 leading-snug">
              {describeSource(deck, { kind: 'unit', unitId: firstUnit.id }).title}
            </p>
            <button
              type="button"
              onClick={() => onStartStudy({ kind: 'unit', unitId: firstUnit.id })}
              className="mt-3 w-full py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-bold text-sm flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" /> Start
            </button>
          </section>
        )
      )}

      {recent.length > 0 && (
        <section>
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5 px-1">Recent</h2>
          <ul className="rounded-2xl bg-slate-900/80 border border-slate-800 divide-y divide-slate-800 overflow-hidden">
            {recent.map((place) => (
              <li key={placeKey(place.source)}>
                <button
                  type="button"
                  onClick={() => onStartStudy(place.source, place)}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-slate-800/70"
                >
                  <span className="min-w-0 flex-1 text-sm font-semibold text-slate-100 truncate">
                    {describeSource(deck, place.source).title}
                  </span>
                  <span className="text-xs text-slate-400 shrink-0">{progressLabel(place)}</span>
                  <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <button
        type="button"
        onClick={onOpenStats}
        className="w-full flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 text-left text-xs text-slate-300"
      >
        <Flame className="w-4 h-4 text-amber-500 shrink-0" />
        <span className="flex-1">
          {daily.streak > 1 && `${daily.streak}-day streak • `}
          {stats.todayFormatted} of {stats.todayGoalMinutes}m today
        </span>
        <ChevronRight className="w-4 h-4 text-slate-500" />
      </button>

      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search lessons or words"
          className="w-full pl-10 pr-10 py-2.5 rounded-2xl bg-slate-900 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-500"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {results ? (
        <section className="space-y-3">
          <p className="text-xs text-slate-400 px-1">
            {results.length === 0
              ? 'No lessons or words match.'
              : results.length > MAX_RESULTS
                ? `Showing ${MAX_RESULTS} of ${results.length} lessons`
                : `${results.length} matching ${results.length === 1 ? 'lesson' : 'lessons'}`}
          </p>
          {results.slice(0, MAX_RESULTS).map((unit) => (
            <LessonCard
              key={unit.id}
              unit={unit}
              onStartStudy={onStartStudy}
              onInspectLesson={onInspectLesson}
              onRefresh={onRefresh}
            />
          ))}
        </section>
      ) : (
        <section>
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5 px-1">All tracks</h2>
          <ul className="rounded-2xl bg-slate-900/80 border border-slate-800 divide-y divide-slate-800 overflow-hidden">
            {tracks.map((track) => {
              const meta = getGroupMetadata(track.id);
              return (
                <li key={track.id}>
                  <button
                    type="button"
                    onClick={() => onOpenTrack(track.id)}
                    className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-slate-800/70"
                  >
                    <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${meta.dotColor}`} />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-slate-100 leading-snug line-clamp-2">
                        {/* the bracketed English restates the level badge below */}
                        {track.name.replace(/\s*\([^)]*\)$/, '')}
                      </span>
                      <span className="block text-[11px] text-slate-500 mt-0.5">
                        {meta.levelBadge} • {track.lessonsCount} lessons
                      </span>
                    </span>
                    <span className="text-xs font-semibold text-slate-400 shrink-0">{track.masteryPercentage}%</span>
                    <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" />
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
};
