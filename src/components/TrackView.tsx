import { useEffect, useState } from 'react';
import { ArrowLeft, Play } from 'lucide-react';
import { DeckData, LessonStatus } from '../types/schema';
import { getUnitGroup } from '../utils/places';
import { getAllSRSData } from '../utils/srs';
import { getTracks } from '../utils/tracks';
import { getGroupMetadata } from '../utils/unitNaming';
import { getUserLessonStatus } from '../utils/userStorage';
import { useLearner } from '../utils/useLearner';
import { LessonCard, StartStudy } from './LessonCard';

const STATUS_FILTERS: { value: 'all' | LessonStatus; label: string }[] = [
  { value: 'all', label: 'All lessons' },
  { value: 'not_started', label: '⚪ Not started' },
  { value: 'in_progress_1', label: '🟡 In progress 1' },
  { value: 'in_progress_2', label: '🟡 In progress 2' },
  { value: 'in_progress_3', label: '🟠 In progress 3' },
  { value: 'in_progress_4', label: '🟠 In progress 4' },
  { value: 'in_progress_5', label: '🟠 In progress 5' },
  { value: 'learned', label: '🟢 Learned' },
];

interface TrackViewProps {
  deck: DeckData;
  groupId: string;
  onStartStudy: StartStudy;
  onBack: () => void;
  onInspectLesson: (unitId: string, lessonId: string) => void;
  onRefresh: () => void;
}

export const TrackView: React.FC<TrackViewProps> = ({
  deck,
  groupId,
  onStartStudy,
  onBack,
  onInspectLesson,
  onRefresh,
}) => {
  const { activeUser } = useLearner();
  const [statusFilter, setStatusFilter] = useState<'all' | LessonStatus>('all');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [groupId]);

  const meta = getGroupMetadata(groupId);
  const units = deck.units.filter((u) => getUnitGroup(u) === groupId);
  const track = getTracks(units, getAllSRSData(activeUser.id))[0];

  const shown = units.filter(
    (unit) =>
      statusFilter === 'all' ||
      unit.lessons.some((l) => {
        const status = getUserLessonStatus(l.unit_id, l.lesson_id, l.lesson_status, activeUser.id);
        return (status === 'in_progress' ? 'in_progress_1' : status) === statusFilter;
      })
  );

  return (
    <div className="space-y-4 pb-10">
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm font-semibold text-slate-400 hover:text-white py-1"
      >
        <ArrowLeft className="w-4 h-4" /> Home
      </button>

      <div className={`rounded-2xl p-4 sm:p-5 border bg-gradient-to-r ${meta.gradientBg} ${meta.accentBorder}`}>
        <h1 className="text-lg sm:text-2xl font-bold text-white leading-snug">{meta.name}</h1>
        <p className="text-xs sm:text-sm text-slate-300/90 mt-1">{meta.description}</p>
        {track && (
          <p className="text-xs text-slate-400 mt-2">
            {track.lessonsCount} lessons • {track.cardsCount} cards • {track.masteryPercentage}% mastered •{' '}
            {track.audioPercentage}% audio
          </p>
        )}
        <div className="flex flex-wrap items-center gap-2.5 mt-3">
          <button
            type="button"
            onClick={() => onStartStudy({ kind: 'track', groupId })}
            disabled={!track?.cardsCount}
            className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-bold text-xs flex items-center gap-1.5 disabled:opacity-40"
          >
            <Play className="w-3.5 h-3.5 fill-current" /> Study whole track
          </button>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | LessonStatus)}
            aria-label="Filter lessons by status"
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
          >
            {STATUS_FILTERS.map((f) => (
              <option key={f.value} value={f.value}>
                {f.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {shown.length === 0 ? (
        <p className="text-sm text-slate-400 text-center py-8">No lessons with that status.</p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {shown.map((unit) => (
            <LessonCard
              key={unit.id}
              unit={unit}
              onStartStudy={onStartStudy}
              onInspectLesson={onInspectLesson}
              onRefresh={onRefresh}
            />
          ))}
        </div>
      )}
    </div>
  );
};
