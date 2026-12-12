import { LessonStatus } from '../types/schema';

/**
 * Returns color-coded Tailwind classes with increasing intensity of yellow/orange
 * as lesson mastery progresses from Level 1 to Level 5.
 */
export function getLessonStatusClasses(status: LessonStatus): string {
  switch (status) {
    case 'learned':
      return 'bg-emerald-950/90 text-emerald-300 border-emerald-600/70 hover:bg-emerald-900';
    case 'in_progress_5':
      // Level 5: Deep intense flame orange
      return 'bg-orange-950 text-orange-400 border-orange-500 font-extrabold shadow-sm shadow-orange-500/20 hover:bg-orange-900';
    case 'in_progress_4':
      // Level 4: Bright vibrant orange
      return 'bg-orange-950/80 text-orange-300 border-orange-500/80 hover:bg-orange-900/80';
    case 'in_progress_3':
      // Level 3: Warm golden amber (transitioning into orange)
      return 'bg-amber-950/80 text-amber-300 border-amber-500/80 hover:bg-amber-900/70';
    case 'in_progress_2':
      // Level 2: Medium bright yellow
      return 'bg-yellow-950/70 text-yellow-300 border-yellow-500/70 hover:bg-yellow-900/60';
    case 'in_progress_1':
    case 'in_progress':
      // Level 1: Soft / pale yellow
      return 'bg-yellow-950/40 text-yellow-200 border-yellow-600/50 hover:bg-yellow-950/60';
    case 'not_started':
    default:
      return 'bg-slate-900/90 text-slate-400 border-slate-700 hover:text-slate-200';
  }
}
