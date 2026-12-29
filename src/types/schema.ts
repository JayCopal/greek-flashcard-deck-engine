export type EntryStatus = 'pending_tts' | 'needs_review' | 'verified';

export interface CardEntry {
  id: string;
  greek: string;
  phonetic_hint?: string;
  english: string;
  notes?: string;
  gender_or_pos?: string;
  audio: string | null;
  status: EntryStatus;
  example_el?: string;
  example_en?: string;
  example_audio?: string | null;
  example2_el?: string;
  example2_en?: string;
  example2_audio?: string | null;
  grammatical_info?: Record<string, any>;
  keg_communicative_function?: string;
  /** Set on listening cards: what to listen for, asked before the Greek is shown. */
  listening_question?: string;
  listening_answer?: string;
}

export type LessonStatus = 
  | 'not_started' 
  | 'in_progress_1' 
  | 'in_progress_2' 
  | 'in_progress_3' 
  | 'in_progress_4' 
  | 'in_progress_5' 
  | 'learned'
  | 'in_progress'; // Legacy compatibility

export interface Lesson {
  unit_id: string;
  lesson_id: string;
  title: string;
  description?: string;
  lesson_notes?: string;
  lesson_status?: LessonStatus;
  entries: CardEntry[];
  total_entries?: number;
  verified_entries?: number;
  coverage_percentage?: number;
}

export interface Unit {
  id: string;
  title: string;
  order: number | string;
  is_expansion?: boolean;
  expansion_of?: string;
  lessons: Lesson[];
  total_entries?: number;
  verified_entries?: number;
  coverage_percentage?: number;
}

export interface DeckManifest {
  deck_title: string;
  source_language: string;
  target_language: string;
  created_at?: string;
}

export interface DeckStats {
  total_units: number;
  total_lessons: number;
  total_entries: number;
  verified_count: number;
  pending_count: number;
  needs_review_count: number;
  coverage_percentage: number;
}

export interface DeckData {
  manifest: DeckManifest;
  stats: DeckStats;
  units: Unit[];
}

export interface ChirpVoice {
  id: string;
  name: string;
  gender: 'FEMALE' | 'MALE';
  description: string;
  isDefault: boolean;
}

export type SRSRating = 'again' | 'hard' | 'good' | 'easy';

export interface CardSRSData {
  cardId: string;
  isLearned: boolean;
  isExcluded?: boolean;
  lastRating?: SRSRating;
  intervalDays: number;
  repetition: number;
  easeFactor: number;
  lastReviewed?: string;
  nextReviewDue?: string;
  timesPresented?: number;
  lastPresented?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  createdAt: string;
  lastActiveAt: string;
  color?: string;
}

