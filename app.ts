import { COURSES } from './data/courses';
import { TRANSLATIONS } from './data/translations';
import { bioQuestStore } from './state/bioquestStore';
import { Course, CourseId, Lesson, QuizQuestion, TabId } from './types/bioquest';
import { el } from './utils/dom';
import { createCoursesView } from './components/CoursesView';
import { createHomeDashboard } from './components/HomeDashboard';
import { createLeaderboardView } from './components/LeaderboardView';
import { createLessonPlayer } from './components/LessonPlayer';
import { createMobileBottomNav, createTopNav } from './components/Navigation';
import { createOfflineIndicator } from './components/OfflineIndicator';
import { createProfileView } from './components/ProfileView';
import { createQuizRunner } from './components/QuizRunner';

type ActiveSession =
  | { type: 'lesson'; lesson: Lesson }
  | { type: 'quiz'; title: string; quizKey: string; questions: QuizQuestion[] }
  | null;

export function mountBioQuestApp(rootElement: HTMLElement): () => void {
  let activeTab: TabId = 'home';
  let selectedCourseId: CourseId | null = null;
  let activeSession: ActiveSession = null;
  let viewCleanups: (() => void)[] = [];

  const runViewCleanups = () => {
    for (const cleanup of viewCleanups) {
      cleanup();
    }
    viewCleanups = [];
  };

  const registerCleanup = (fn: () => void) => {
    viewCleanups.push(fn);
  };

  const topNavHost = el('div', { className: 'contents' });
  const mainEl = el('main', {
    className: 'flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-24 md:pb-10',
  });
  const bottomNavHost = el('div', { className: 'contents' });
  const offlineIndicator = createOfflineIndicator(bioQuestStore.getSnapshot().progress.language);

  const shell = el(
    'div',
    { className: 'min-h-screen bg-[#F7F8F3] text-[#10241C] flex flex-col' },
    topNavHost,
    mainEl,
    bottomNavHost,
    offlineIndicator.element
  );

  rootElement.replaceChildren(shell);

  const handleSelectTab = (tab: TabId) => {
    activeSession = null;
    activeTab = tab;
    if (tab !== 'courses') {
      selectedCourseId = null;
    }
    renderApp(true);
  };

  const handleSelectCourseFromHome = (courseId: CourseId) => {
    selectedCourseId = courseId;
    activeTab = 'courses';
    renderApp(true);
  };

  const handleStartLesson = (lesson: Lesson) => {
    activeSession = { type: 'lesson', lesson };
    renderApp(true);
  };

  const handleStartCourseQuiz = (course: Course) => {
    const lang = bioQuestStore.getSnapshot().progress.language;
    const t = TRANSLATIONS[lang];
    activeSession = {
      type: 'quiz',
      title: `${course.title[lang]} — ${t.quiz.courseQuizTitle}`,
      quizKey: course.id,
      questions: course.quizQuestions,
    };
    renderApp(true);
  };

  const handleLaunchDailyQuiz = () => {
    const lang = bioQuestStore.getSnapshot().progress.language;
    const t = TRANSLATIONS[lang];
    const dailyQuestions = COURSES.map((course) => course.quizQuestions[0]);
    activeSession = {
      type: 'quiz',
      title: t.quiz.dailyTitle,
      quizKey: 'daily-mix',
      questions: dailyQuestions,
    };
    renderApp(true);
  };

  const renderChrome = () => {
    const snapshot = bioQuestStore.getSnapshot();
    const lang = snapshot.progress.language;
    offlineIndicator.setLanguage(lang);

    mainEl.className = `flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 ${
      !activeSession ? 'pb-24 md:pb-10' : ''
    }`;

    if (activeSession) {
      topNavHost.replaceChildren();
      bottomNavHost.replaceChildren();
      return;
    }

    topNavHost.replaceChildren(
      createTopNav({
        activeTab,
        onSelectTab: handleSelectTab,
        onLaunchDailyQuiz: handleLaunchDailyQuiz,
        lang,
        onToggleLanguage: () => bioQuestStore.setLanguage(lang === 'en' ? 'fa' : 'en'),
      })
    );

    bottomNavHost.replaceChildren(
      createMobileBottomNav({
        activeTab,
        onSelectTab: handleSelectTab,
        lang,
      })
    );
  };

  const renderMainView = () => {
    runViewCleanups();
    const snapshot = bioQuestStore.getSnapshot();
    const {
      progress,
      level,
      xpIntoLevel,
      xpToNextLevel,
      accuracy,
      dailyXpEarned,
      dailyMissionClaimed,
      dailyMissionReady,
    } = snapshot;
    const lang = progress.language;

    if (activeSession?.type === 'lesson') {
      const lesson = activeSession.lesson;
      mainEl.replaceChildren(
        createLessonPlayer({
          lesson,
          lang,
          onComplete: (earnedXp, answered, correct) =>
            bioQuestStore.recordLessonComplete(lesson.id, earnedXp, answered, correct),
          onExit: () => {
            activeSession = null;
            renderApp(true);
          },
        })
      );
      return;
    }

    if (activeSession?.type === 'quiz') {
      mainEl.replaceChildren(
        createQuizRunner({
          title: activeSession.title,
          quizKey: activeSession.quizKey,
          questions: activeSession.questions,
          previousBest: progress.quizBestScores[activeSession.quizKey],
          lang,
          onComplete: bioQuestStore.recordQuizComplete,
          onExit: () => {
            activeSession = null;
            renderApp(true);
          },
        })
      );
      return;
    }

    if (activeTab === 'home') {
      mainEl.replaceChildren(
        createHomeDashboard({
          progress,
          level,
          xpIntoLevel,
          xpToNextLevel,
          accuracy,
          dailyXpEarned,
          dailyMissionClaimed,
          dailyMissionReady,
          onClaimDailyMission: bioQuestStore.claimDailyMission,
          onStartLesson: handleStartLesson,
          onSelectCourse: handleSelectCourseFromHome,
          onViewAllCourses: () => handleSelectTab('courses'),
          onLaunchDailyQuiz: handleLaunchDailyQuiz,
          onToggleLanguage: bioQuestStore.setLanguage,
          registerCleanup,
        })
      );
      return;
    }

    if (activeTab === 'courses') {
      mainEl.replaceChildren(
        createCoursesView({
          progress,
          selectedCourseId,
          onSelectCourse: (courseId) => {
            selectedCourseId = courseId;
            renderApp(true);
          },
          onStartLesson: handleStartLesson,
          onStartCourseQuiz: handleStartCourseQuiz,
        })
      );
      return;
    }

    if (activeTab === 'leaderboard') {
      mainEl.replaceChildren(
        createLeaderboardView({
          progress,
          accuracy,
          dailyXpEarned,
        })
      );
      return;
    }

    mainEl.replaceChildren(
      createProfileView({
        progress,
        level,
        accuracy,
        onUpdateName: bioQuestStore.setLearnerName,
        onSelectLanguage: bioQuestStore.setLanguage,
        onSelectStudyFocus: bioQuestStore.setStudyFocus,
        onResetProgress: bioQuestStore.resetProgress,
        registerCleanup,
      })
    );
  };

  const renderApp = (forceViewRebuild: boolean) => {
    renderChrome();
    if (forceViewRebuild || !activeSession) {
      renderMainView();
    }
  };

  renderApp(true);

  const unsubscribeStore = bioQuestStore.subscribe(() => {
    // Keep active LessonPlayer or QuizRunner mounted on completion so summary screens remain visible
    renderApp(false);
  });

  return () => {
    unsubscribeStore();
    runViewCleanups();
    offlineIndicator.destroy();
  };
}
