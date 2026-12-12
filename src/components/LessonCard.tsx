import { useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronRight, FileText, Play, Volume2 } from 'lucide-react';
import { Lesson, LessonStatus, Unit } from '../types/schema';
import { getLessonStatusClasses } from '../utils/lessonStatus';
import { parseLessonInfo } from '../utils/lessonInfo';
import { Place, PlaceSource } from '../utils/places';
import { getAllSRSData } from '../utils/srs';
import { formatLessonLabel, getGroupAccentStyles, parseLessonCode } from '../utils/unitNaming';
import { getUserLessonNotes, getUserLessonStatus, setUserLessonStatus } from '../utils/userStorage';
import { useLearner } from '../utils/useLearner';

export type StartStudy = (source: PlaceSource, resume?: Place) => void;

interface LessonCardProps {
  unit: Unit;
  onStartStudy: StartStudy;
  onInspectLesson: (unitId: string, lessonId: string) => void;
  onRefresh: () => void;
}

export const LessonCard: React.FC<LessonCardProps> = ({ unit, onStartStudy, onInspectLesson, onRefresh }) => {
  const { activeUser } = useLearner();
  const [viewingNotesLesson, setViewingNotesLesson] = useState<{ lesson: Lesson; lessonLabel: string } | null>(null);
  const srsMap = getAllSRSData(activeUser.id);

  const getEffectiveLessonStatus = (lesson: Lesson): LessonStatus =>
    getUserLessonStatus(lesson.unit_id, lesson.lesson_id, lesson.lesson_status, activeUser.id);

  const getEffectiveLessonNotes = (lesson: Lesson): string =>
    getUserLessonNotes(lesson.unit_id, lesson.lesson_id, lesson.lesson_notes, activeUser.id);

  const handleQuickLessonStatusChange = async (unitId: string, lessonId: string, newStatus: LessonStatus) => {
    setUserLessonStatus(unitId, lessonId, newStatus, activeUser.id);
    try {
      const res = await fetch(`/api/lesson/${unitId}/${lessonId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lesson_status: newStatus }),
      });
      if (res.ok) onRefresh();
    } catch {
      // Ignored in offline mode
    }
  };

  const isSingleLesson = unit.lessons.length === 1;
  const primaryLesson = unit.lessons[0];
  const parsed = parseLessonInfo(unit, primaryLesson);
  const code = parseLessonCode(unit.order || unit.id);
  const lessonLabel = formatLessonLabel(unit);
  const unitCards = unit.lessons.flatMap((l) => l.entries);
  const unitLearnedCount = unitCards.filter((c) => srsMap[c.id]?.isLearned).length;
  const unitLearnedPct = unitCards.length > 0 ? Math.round((unitLearnedCount / unitCards.length) * 100) : 0;
  const unitEffectiveStatus = primaryLesson ? getEffectiveLessonStatus(primaryLesson) : 'not_started';
  const notes = primaryLesson ? getEffectiveLessonNotes(primaryLesson) : '';
  const groupAccent = getGroupAccentStyles(code.group);

  return (
    <>
      <div 
        className={`lesson-card bg-slate-900/90 rounded-2xl p-5 sm:p-6 border-2 border-slate-700/80 border-l-[6px] ${groupAccent.borderLeft} ${groupAccent.borderLeftHover} hover:border-y-slate-500 hover:border-r-slate-500 transition-all duration-300 shadow-xl shadow-black/30 ${groupAccent.hoverGlow} group flex flex-col justify-between`}
      >
        <div>
          {/* Line 1: Lesson Name & Progress Status */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-2.5">
            {/* Lesson Code Pill */}
            <span className={`px-2.5 py-1 rounded-lg text-xs font-black tracking-wider uppercase border shadow-sm ${groupAccent.pillBg}`}>
              {lessonLabel}
            </span>

            {/* Quick Status Selector */}
            {isSingleLesson && primaryLesson && (
              <select
                value={unitEffectiveStatus === 'in_progress' ? 'in_progress_1' : unitEffectiveStatus}
                onChange={(e) => handleQuickLessonStatusChange(unit.id, primaryLesson.lesson_id, e.target.value as LessonStatus)}
                className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border transition-all cursor-pointer focus:outline-none focus:ring-1 focus:ring-amber-500 ${getLessonStatusClasses(unitEffectiveStatus)}`}
                title="Change Lesson Mastery Status (Levels 1 to 5)"
              >
                <option value="not_started">⚪ Not Started ⚪</option>
                <option value="in_progress_1">🟡 In Progress 1 🟡</option>
                <option value="in_progress_2">🟡 In Progress 2 🟡</option>
                <option value="in_progress_3">🟠 In Progress 3 🟠</option>
                <option value="in_progress_4">🟠 In Progress 4 🟠</option>
                <option value="in_progress_5">🟠 In Progress 5 🟠</option>
                <option value="learned">🟢 Learned 🟢</option>
              </select>
            )}
          </div>

          {/* Line 2: Group Badge First, Notes Button, Page Numbers */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {/* Notes Button */}
            {isSingleLesson && primaryLesson && notes && (
              <button
                type="button"
                onClick={() => setViewingNotesLesson({ lesson: primaryLesson, lessonLabel })}
                className="px-2.5 py-1 rounded-lg bg-sky-950/70 text-sky-400 hover:bg-sky-900/80 border border-sky-800 text-[11px] font-bold flex items-center gap-1.5 transition-colors shadow-sm"
                title="View Lesson Notes"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Notes</span>
              </button>
            )}

            {/* Textbook Page Range */}
            {parsed.pageRange && (
              <span className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-800/80 text-slate-300 border border-slate-700/80 font-mono">
                {parsed.pageRange}
              </span>
            )}
          </div>

          {/* Unified Title & Subtitle */}
          <div>
            <h3 className={`text-lg sm:text-xl font-bold text-white tracking-tight ${groupAccent.titleHover} transition-colors leading-snug`}>
              {parsed.primaryTitle}
            </h3>
            {parsed.subtitle && (
              <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed font-normal">
                {parsed.subtitle}
              </p>
            )}
          </div>

          {/* If Unit has multiple lessons, list them neatly */}
          {!isSingleLesson && (
            <div className="mt-4 pt-3 border-t border-slate-700/80 space-y-2.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Lessons ({unit.lessons.length})
              </span>
              <div className="space-y-2">
                {unit.lessons.map((lesson, idx) => {
                  const lessonStatus = getEffectiveLessonStatus(lesson);
                  const lessonNotes = getEffectiveLessonNotes(lesson);
                  return (
                    <div 
                      key={lesson.lesson_id}
                      className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-700/80 hover:border-slate-600 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 transition-colors shadow-sm"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-slate-400">#{idx + 1}</span>
                          <span className="text-sm font-semibold text-white truncate">{lesson.title}</span>
                          <span className="text-[11px] text-slate-400 px-1.5 py-0.2 rounded bg-slate-800">
                            {lesson.entries.length} cards
                          </span>
                        </div>
                        {lesson.description && (
                          <p className="text-xs text-slate-400 truncate mt-0.5">{lesson.description}</p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                        <select
                          value={lessonStatus === 'in_progress' ? 'in_progress_1' : lessonStatus}
                          onChange={(e) => handleQuickLessonStatusChange(unit.id, lesson.lesson_id, e.target.value as LessonStatus)}
                          className={`text-[10px] font-bold px-2 py-1 rounded-md border cursor-pointer ${getLessonStatusClasses(lessonStatus)}`}
                        >
                          <option value="not_started">⚪ Not Started ⚪</option>
                          <option value="in_progress_1">🟡 In Progress 1 🟡</option>
                          <option value="in_progress_2">🟡 In Progress 2 🟡</option>
                          <option value="in_progress_3">🟠 In Progress 3 🟠</option>
                          <option value="in_progress_4">🟠 In Progress 4 🟠</option>
                          <option value="in_progress_5">🟠 In Progress 5 🟠</option>
                          <option value="learned">🟢 Learned 🟢</option>
                        </select>

                        {lessonNotes && (
                          <button
                            type="button"
                            onClick={() => setViewingNotesLesson({ lesson, lessonLabel: `${lessonLabel} #${idx + 1}` })}
                            className="p-1.5 rounded-lg bg-sky-950/80 text-sky-400 hover:bg-sky-900 border border-sky-800 text-xs"
                            title="Notes"
                          >
                            <FileText className="w-3.5 h-3.5" />
                          </button>
                        )}

                        <button
                          onClick={() => onInspectLesson(unit.id, lesson.lesson_id)}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                          title="Open Editor"
                        >
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => onStartStudy({ kind: 'lesson', unitId: unit.id, lessonId: lesson.lesson_id })}
                          className="px-2.5 py-1 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-semibold text-xs flex items-center gap-1 shadow-sm"
                          title="Drill Lesson"
                        >
                          <Play className="w-3 h-3 fill-current" /> Study
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Card Footer: Progress Bar, Audio Health & Action Buttons */}
        <div className="mt-3.5 pt-2.5 border-t border-slate-700/80">
          {/* Progress Indicators */}
          <div className="space-y-1.5 mb-2.5">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-emerald-400">
                  {unitLearnedCount} / {unitCards.length} learned
                </span>
                <span className="text-slate-600">•</span>
                <span className="text-slate-400">{unitLearnedPct}%</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-400">
                <Volume2 className="w-3.5 h-3.5 text-teal-400" />
                <span className="font-medium text-teal-300">
                  {unit.verified_entries || 0}/{unit.total_entries || unitCards.length} audio ({unit.coverage_percentage || 0}%)
                </span>
              </div>
            </div>

            {/* Visual progress bar */}
            <div className="w-full h-1.5 bg-slate-800/90 rounded-full overflow-hidden flex shadow-inner">
              <div 
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500"
                style={{ width: `${unitLearnedPct}%` }}
                title={`${unitLearnedPct}% of vocabulary learned`}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between gap-3">
            {primaryLesson && (
              <button
                type="button"
                onClick={() => onInspectLesson(unit.id, primaryLesson.lesson_id)}
                className="px-3.5 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/80 font-medium text-xs transition-all flex items-center gap-1.5"
                title="Browse vocabulary entries, review pronunciation & audio"
              >
                <span>Inspect Cards</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}

            <button
              type="button"
              onClick={() => onStartStudy({ kind: 'unit', unitId: unit.id })}
              disabled={unitCards.length === 0}
              className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 active:scale-95 text-white font-bold text-xs shadow-md shadow-sky-500/20 transition-all flex items-center gap-1.5 ml-auto disabled:opacity-40"
              title={`Practice all ${unitCards.length} cards in this lesson`}
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Study Lesson ({unitCards.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Lesson Notes Modal */}
      {viewingNotesLesson && createPortal(
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-panel p-6 sm:p-7 rounded-3xl max-w-lg w-full border-slate-700/80 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-sky-400" />
                <div>
                  <h3 className="font-bold text-white text-base">
                    Study Notes • {viewingNotesLesson.lessonLabel}
                  </h3>
                  <p className="text-xs text-slate-400 truncate max-w-xs">
                    {viewingNotesLesson.lesson.title}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setViewingNotesLesson(null)}
                className="text-slate-400 hover:text-white text-xs px-2.5 py-1.5 rounded-xl bg-slate-800 border border-slate-700 transition-colors"
              >
                Close
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 text-slate-200 text-sm whitespace-pre-line leading-relaxed max-h-96 overflow-y-auto">
              {getEffectiveLessonNotes(viewingNotesLesson.lesson) || 'No notes for this lesson.'}
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  const target = viewingNotesLesson;
                  setViewingNotesLesson(null);
                  onInspectLesson(target.lesson.unit_id, target.lesson.lesson_id);
                }}
                className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <span>Edit Notes in Deck Editor</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};
