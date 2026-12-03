export type Language = 'en' | 'fa';

export interface LocalizedText {
  en: string;
  fa: string;
}

export type CourseId =
  | 'cell-biology'
  | 'genetics'
  | 'ecology'
  | 'animal-physiology'
  | 'plant-physiology'
  | 'biochemistry'
  | 'classical-molecular-genetics'
  | 'evolution-systematics';

export type StudyAudience = 'olympiad' | 'medical';

export type TabId = 'home' | 'courses' | 'leaderboard' | 'profile';

export type VisualModelId =
  | 'membrane-transport'
  | 'atp-synthase'
  | 'dna-transcription'
  | 'hardy-weinberg'
  | 'trophic-pyramid'
  | 'bohr-effect'
  | 'xylem-phloem'
  | 'michaelis-menten'
  | 'pedigree-pcr'
  | 'phylogeny-cladogram';

export interface ConceptStep {
  id: string;
  kind: 'concept';
  title: LocalizedText;
  body: LocalizedText;
  formula?: string;
  keyTakeaway: LocalizedText;
  visualId?: VisualModelId;
}

export interface QuestionStep {
  id: string;
  kind: 'question';
  prompt: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
  xpReward: number;
}

export type LessonStep = ConceptStep | QuestionStep;

export interface Lesson {
  id: string;
  courseId: CourseId;
  order: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  durationMinutes: number;
  olympiadLevel: LocalizedText;
  xpReward: number;
  steps: LessonStep[];
}

export interface QuizQuestion {
  id: string;
  courseId: CourseId;
  olympiadTopic: LocalizedText;
  prompt: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface Course {
  id: CourseId;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  imagePath: string;
  accentLabel: LocalizedText;
  audiences: StudyAudience[];
  lessons: Lesson[];
  quizQuestions: QuizQuestion[];
}

export interface DemoLearner {
  id: string;
  name: LocalizedText;
  track: LocalizedText;
  weeklyXp: number;
  totalXp: number;
  streakDays: number;
  accuracy: number;
  isDemo: true;
}

export interface UserProgress {
  learnerName: string;
  olympiadTrack: string;
  studyFocus: StudyAudience;
  language: Language;
  xp: number;
  streakDays: number;
  bestStreak: number;
  lastActiveDate: string | null;
  completedLessonIds: string[];
  quizBestScores: Record<string, number>; // key: courseId or 'daily-mix', value: percentage 0-100
  totalQuestionsAnswered: number;
  totalCorrectAnswers: number;
  dailyXpDate: string;
  dailyXpEarned: number;
  dailyMissionClaimedDate: string | null;
  studyDates: string[];
}

export interface AchievementDefinition {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  xpBonus: number;
  iconKey: 'microscope' | 'dna' | 'flame' | 'trophy' | 'leaf' | 'award';
  isUnlocked: (progress: UserProgress) => boolean;
}
