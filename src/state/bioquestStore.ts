import { Language, StudyAudience, UserProgress } from '../types/bioquest';

const STORAGE_KEY = 'bioquest_progress_v1';
export const DAILY_MISSION_TARGET_XP = 50;
export const DAILY_MISSION_BONUS_XP = 25;

export interface StoreSnapshot {
  progress: UserProgress;
  level: number;
  xpIntoLevel: number;
  xpToNextLevel: number;
  accuracy: number;
  dailyXpEarned: number;
  dailyMissionClaimed: boolean;
  dailyMissionReady: boolean;
}

type StoreListener = (snapshot: StoreSnapshot) => void;

function getTodayKey(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getYesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function createDefaultProgress(): UserProgress {
  const today = getTodayKey();
  return {
    learnerName: 'Ariana Scholar',
    olympiadTrack: 'IBO Preparation',
    studyFocus: 'olympiad',
    language: 'en',
    xp: 45,
    streakDays: 1,
    bestStreak: 1,
    lastActiveDate: today,
    completedLessonIds: [],
    quizBestScores: {},
    totalQuestionsAnswered: 0,
    totalCorrectAnswers: 0,
    dailyXpDate: today,
    dailyXpEarned: 15,
    dailyMissionClaimedDate: null,
    studyDates: [today],
  };
}

function loadStoredProgress(): UserProgress {
  const today = getTodayKey();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const defaults = createDefaultProgress();

    const isSameDay = parsed.dailyXpDate === today;
    return {
      ...defaults,
      ...parsed,
      studyFocus: parsed.studyFocus === 'medical' ? 'medical' : 'olympiad',
      language: parsed.language === 'fa' ? 'fa' : 'en',
      completedLessonIds: Array.isArray(parsed.completedLessonIds)
        ? parsed.completedLessonIds
        : [],
      quizBestScores:
        parsed.quizBestScores && typeof parsed.quizBestScores === 'object'
          ? parsed.quizBestScores
          : {},
      studyDates: Array.isArray(parsed.studyDates) ? parsed.studyDates : [today],
      dailyXpDate: today,
      dailyXpEarned:
        isSameDay && typeof parsed.dailyXpEarned === 'number' ? parsed.dailyXpEarned : 0,
    };
  } catch {
    return createDefaultProgress();
  }
}

function applyActivityStreak(
  prev: UserProgress,
  today: string
): Pick<UserProgress, 'streakDays' | 'bestStreak' | 'lastActiveDate' | 'studyDates'> {
  const yesterday = getYesterdayKey();
  let streakDays = prev.streakDays;

  if (prev.lastActiveDate === today) {
    streakDays = Math.max(1, prev.streakDays);
  } else if (prev.lastActiveDate === yesterday) {
    streakDays = prev.streakDays + 1;
  } else {
    streakDays = 1;
  }

  const bestStreak = Math.max(prev.bestStreak, streakDays);
  const studyDates = prev.studyDates.includes(today)
    ? prev.studyDates
    : [...prev.studyDates, today];

  return {
    streakDays,
    bestStreak,
    lastActiveDate: today,
    studyDates,
  };
}

function syncDocumentLanguage(language: Language): void {
  const root = document.documentElement;
  root.lang = language;
  root.dir = language === 'fa' ? 'rtl' : 'ltr';
}

export class BioQuestStore {
  private progress: UserProgress;
  private listeners = new Set<StoreListener>();

  constructor() {
    this.progress = loadStoredProgress();
    syncDocumentLanguage(this.progress.language);
  }

  getSnapshot(): StoreSnapshot {
    const today = getTodayKey();
    const dailyXpEarned =
      this.progress.dailyXpDate === today ? this.progress.dailyXpEarned : 0;
    const dailyMissionClaimed = this.progress.dailyMissionClaimedDate === today;
    const dailyMissionReady =
      dailyXpEarned >= DAILY_MISSION_TARGET_XP && !dailyMissionClaimed;

    const level = Math.floor(this.progress.xp / 100) + 1;
    const xpIntoLevel = this.progress.xp % 100;
    const xpToNextLevel = 100 - xpIntoLevel;
    const accuracy =
      this.progress.totalQuestionsAnswered > 0
        ? Math.round(
            (this.progress.totalCorrectAnswers / this.progress.totalQuestionsAnswered) * 100
          )
        : 100;

    return {
      progress: this.progress,
      level,
      xpIntoLevel,
      xpToNextLevel,
      accuracy,
      dailyXpEarned,
      dailyMissionClaimed,
      dailyMissionReady,
    };
  }

  subscribe(listener: StoreListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private commit(nextProgress: UserProgress): void {
    this.progress = nextProgress;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.progress));
    } catch {
      // Ignore quota errors cleanly
    }
    syncDocumentLanguage(this.progress.language);
    const snapshot = this.getSnapshot();
    for (const listener of this.listeners) {
      listener(snapshot);
    }
  }

  setLanguage = (language: Language): void => {
    if (this.progress.language === language) return;
    this.commit({ ...this.progress, language });
  };

  setLearnerName = (name: string): void => {
    const trimmed = name.trim();
    if (!trimmed) return;
    this.commit({ ...this.progress, learnerName: trimmed.slice(0, 32) });
  };

  setStudyFocus = (studyFocus: StudyAudience): void => {
    this.commit({
      ...this.progress,
      studyFocus,
      olympiadTrack:
        studyFocus === 'medical' ? 'Medical Sciences Track' : 'IBO Preparation',
    });
  };

  recordLessonComplete = (
    lessonId: string,
    earnedXp: number,
    questionsAnswered: number,
    correctAnswers: number
  ): void => {
    const today = getTodayKey();
    const prev = this.progress;
    const alreadyDone = prev.completedLessonIds.includes(lessonId);
    const awardedXp = alreadyDone ? Math.round(earnedXp * 0.4) : earnedXp;
    const currentDailyXp = prev.dailyXpDate === today ? prev.dailyXpEarned : 0;
    const streakUpdate = applyActivityStreak(prev, today);

    this.commit({
      ...prev,
      ...streakUpdate,
      xp: prev.xp + awardedXp,
      completedLessonIds: alreadyDone
        ? prev.completedLessonIds
        : [...prev.completedLessonIds, lessonId],
      totalQuestionsAnswered: prev.totalQuestionsAnswered + questionsAnswered,
      totalCorrectAnswers: prev.totalCorrectAnswers + correctAnswers,
      dailyXpDate: today,
      dailyXpEarned: currentDailyXp + awardedXp,
    });
  };

  recordQuizComplete = (
    quizKey: string,
    scorePct: number,
    earnedXp: number,
    totalQuestions: number,
    correctCount: number
  ): void => {
    const today = getTodayKey();
    const prev = this.progress;
    const currentBest = prev.quizBestScores[quizKey] ?? 0;
    const currentDailyXp = prev.dailyXpDate === today ? prev.dailyXpEarned : 0;
    const streakUpdate = applyActivityStreak(prev, today);

    this.commit({
      ...prev,
      ...streakUpdate,
      xp: prev.xp + earnedXp,
      quizBestScores: {
        ...prev.quizBestScores,
        [quizKey]: Math.max(currentBest, scorePct),
      },
      totalQuestionsAnswered: prev.totalQuestionsAnswered + totalQuestions,
      totalCorrectAnswers: prev.totalCorrectAnswers + correctCount,
      dailyXpDate: today,
      dailyXpEarned: currentDailyXp + earnedXp,
    });
  };

  claimDailyMission = (): void => {
    const today = getTodayKey();
    const prev = this.progress;
    const dailyXp = prev.dailyXpDate === today ? prev.dailyXpEarned : 0;
    if (dailyXp < DAILY_MISSION_TARGET_XP || prev.dailyMissionClaimedDate === today) {
      return;
    }
    this.commit({
      ...prev,
      xp: prev.xp + DAILY_MISSION_BONUS_XP,
      dailyMissionClaimedDate: today,
    });
  };

  resetProgress = (): void => {
    this.commit(createDefaultProgress());
  };
}

export const bioQuestStore = new BioQuestStore();
