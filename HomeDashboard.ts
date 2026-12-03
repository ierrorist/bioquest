import { COURSES } from '../data/courses';
import { TRANSLATIONS } from '../data/translations';
import { DAILY_MISSION_TARGET_XP } from '../state/bioquestStore';
import {
  Course,
  CourseId,
  Language,
  Lesson,
  StudyAudience,
  UserProgress,
} from '../types/bioquest';
import { el } from '../utils/dom';
import { renderIcon } from '../utils/icons';
import { createPWAInstallButton } from './PWAInstallButton';
import { createScientificIllustration } from './ScientificIllustration';

export interface HomeDashboardOptions {
  progress: UserProgress;
  level: number;
  xpIntoLevel: number;
  xpToNextLevel: number;
  accuracy: number;
  dailyXpEarned: number;
  dailyMissionClaimed: boolean;
  dailyMissionReady: boolean;
  onClaimDailyMission: () => void;
  onStartLesson: (lesson: Lesson) => void;
  onSelectCourse: (courseId: CourseId) => void;
  onViewAllCourses: () => void;
  onLaunchDailyQuiz: () => void;
  onToggleLanguage: (lang: Language) => void;
  registerCleanup: (fn: () => void) => void;
}

export function createHomeDashboard({
  progress,
  level,
  xpIntoLevel,
  xpToNextLevel,
  accuracy,
  dailyXpEarned,
  dailyMissionClaimed,
  dailyMissionReady,
  onClaimDailyMission,
  onStartLesson,
  onSelectCourse,
  onViewAllCourses,
  onLaunchDailyQuiz,
  onToggleLanguage,
  registerCleanup,
}: HomeDashboardOptions): HTMLElement {
  let audienceFilter: 'all' | StudyAudience = 'all';
  const lang = progress.language;
  const t = TRANSLATIONS[lang];

  const allLessons = COURSES.flatMap((c) => c.lessons);
  const nextLesson =
    allLessons.find((lesson) => !progress.completedLessonIds.includes(lesson.id)) ?? null;
  const nextCourse = nextLesson
    ? COURSES.find((c) => c.id === nextLesson.courseId) ?? COURSES[0]
    : null;

  const missionPct = Math.min(100, Math.round((dailyXpEarned / DAILY_MISSION_TARGET_XP) * 100));

  const heroSection = el(
    'section',
    { className: 'flex flex-col md:flex-row md:items-end justify-between gap-4' },
    el(
      'div',
      { className: 'space-y-1.5' },
      el(
        'p',
        { className: 'text-xs font-medium text-[#176B4D]' },
        `${t.home.level} ${level} · ${progress.olympiadTrack}`
      ),
      el(
        'h1',
        { className: 'text-2xl sm:text-3xl font-bold text-[#10241C] tracking-tight text-balance' },
        `${t.home.greeting}, ${progress.learnerName}`
      ),
      el('p', { className: 'text-sm sm:text-base text-[#4C6358] max-w-2xl' }, t.home.subtitle)
    ),
    el(
      'div',
      { className: 'flex items-center gap-2.5 shrink-0' },
      createPWAInstallButton(lang, 'compact', registerCleanup),
      el(
        'div',
        {
          className:
            'hidden md:flex items-center gap-1 p-1 bg-white rounded-xl border border-[#176B4D]/12 shrink-0',
        },
        el(
          'button',
          {
            type: 'button',
            onClick: () => onToggleLanguage('en'),
            className: `px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              lang === 'en' ? 'bg-[#176B4D] text-white' : 'text-[#4C6358] hover:text-[#10241C]'
            }`,
          },
          'English'
        ),
        el(
          'button',
          {
            type: 'button',
            onClick: () => onToggleLanguage('fa'),
            className: `px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              lang === 'fa' ? 'bg-[#176B4D] text-white' : 'text-[#4C6358] hover:text-[#10241C]'
            }`,
          },
          'فارسی'
        )
      )
    )
  );

  const kpiSection = el(
    'section',
    { className: 'grid grid-cols-3 gap-3 sm:gap-5' },
    el(
      'div',
      { className: 'bg-white rounded-2xl border border-[#176B4D]/12 p-4 sm:p-5' },
      el('div', { className: 'text-xs text-[#4C6358]' }, t.home.xpLabel),
      el(
        'div',
        { className: 'text-2xl sm:text-3xl font-bold text-[#176B4D] font-mono-tabular mt-1' },
        progress.xp
      ),
      el(
        'div',
        { className: 'mt-2.5 h-1.5 w-full bg-[#DDF5E8] rounded-full overflow-hidden' },
        el('div', {
          className: 'h-full bg-[#176B4D] rounded-full transition-all duration-300',
          style: { width: `${xpIntoLevel}%` },
        })
      ),
      el(
        'div',
        { className: 'text-[11px] text-[#4C6358] mt-1.5 tabular-nums' },
        `${xpToNextLevel} ${t.home.xpToNext}`
      )
    ),
    el(
      'div',
      { className: 'bg-white rounded-2xl border border-[#176B4D]/12 p-4 sm:p-5' },
      el('div', { className: 'text-xs text-[#4C6358]' }, t.home.streakLabel),
      el(
        'div',
        { className: 'flex items-baseline gap-1.5 mt-1' },
        el(
          'span',
          { className: 'text-2xl sm:text-3xl font-bold text-[#10241C] font-mono-tabular' },
          progress.streakDays
        ),
        el('span', { className: 'text-xs text-[#4C6358]' }, t.home.daysUnit)
      ),
      el(
        'div',
        { className: 'flex items-center gap-1.5 text-xs text-[#176B4D] mt-3' },
        renderIcon('flame', 'w-4 h-4 shrink-0'),
        el(
          'span',
          { className: 'truncate' },
          `${progress.completedLessonIds.length} ${t.home.completedCount}`
        )
      )
    ),
    el(
      'div',
      { className: 'bg-white rounded-2xl border border-[#176B4D]/12 p-4 sm:p-5' },
      el('div', { className: 'text-xs text-[#4C6358]' }, t.home.accuracyLabel),
      el(
        'div',
        { className: 'text-2xl sm:text-3xl font-bold text-[#10241C] font-mono-tabular mt-1' },
        `${accuracy}%`
      ),
      el(
        'div',
        { className: 'text-xs text-[#4C6358] mt-3 tabular-nums' },
        `${progress.totalCorrectAnswers}/${progress.totalQuestionsAnswered || 0}`
      )
    )
  );

  const spotlightCard = el(
    'div',
    {
      className:
        'lg:col-span-7 bg-white rounded-3xl border border-[#176B4D]/12 overflow-hidden flex flex-col sm:flex-row',
    },
    nextLesson && nextCourse
      ? [
          el(
            'div',
            { className: 'sm:w-2/5 h-44 sm:h-auto shrink-0 bg-[#F7F8F3]' },
            createScientificIllustration({
              src: nextCourse.imagePath,
              alt: nextCourse.title[lang],
              courseId: nextCourse.id,
              className: 'w-full h-full',
            })
          ),
          el(
            'div',
            { className: 'p-5 sm:p-6 flex flex-col justify-between flex-1 gap-4' },
            el(
              'div',
              { className: 'space-y-2' },
              el(
                'div',
                { className: 'text-xs font-medium text-[#176B4D]' },
                `${t.home.nextUp} · ${nextCourse.title[lang]}`
              ),
              el(
                'h2',
                { className: 'text-xl font-bold text-[#10241C] text-balance' },
                nextLesson.title[lang]
              ),
              el(
                'p',
                { className: 'text-sm text-[#4C6358] leading-relaxed' },
                nextLesson.subtitle[lang]
              ),
              el(
                'div',
                { className: 'text-xs text-[#4C6358] pt-1 tabular-nums' },
                `${nextLesson.olympiadLevel[lang]} · ${nextLesson.durationMinutes} ${t.courses.minutesUnit} · +${nextLesson.xpReward} XP`
              )
            ),
            el(
              'div',
              null,
              el(
                'button',
                {
                  type: 'button',
                  onClick: () => onStartLesson(nextLesson),
                  className:
                    'min-h-[44px] w-full sm:w-auto px-5 py-2.5 bg-[#176B4D] hover:bg-[#12563D] text-white text-sm font-semibold rounded-xl inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap',
                },
                el('span', null, t.home.startLesson),
                renderIcon('arrow-right', 'w-4 h-4 rtl:rotate-180')
              )
            )
          ),
        ]
      : el(
          'div',
          { className: 'p-6 flex flex-col justify-between gap-4 w-full bg-[#DDF5E8]/40' },
          el(
            'div',
            { className: 'space-y-2' },
            el('div', { className: 'text-xs font-semibold text-[#176B4D]' }, t.home.continueLearning),
            el('h2', { className: 'text-xl font-bold text-[#10241C]' }, t.home.allLessonsDone)
          ),
          el(
            'div',
            null,
            el(
              'button',
              {
                type: 'button',
                onClick: onLaunchDailyQuiz,
                className:
                  'min-h-[44px] px-5 py-2.5 bg-[#176B4D] hover:bg-[#12563D] text-white text-sm font-semibold rounded-xl inline-flex items-center gap-2 transition-colors cursor-pointer',
              },
              el('span', null, t.home.takeDailyChallenge),
              renderIcon('arrow-right', 'w-4 h-4 rtl:rotate-180')
            )
          )
        )
  );

  const missionAction = dailyMissionClaimed
    ? el(
        'div',
        { className: 'flex items-center gap-2 text-xs font-semibold text-[#176B4D] py-1' },
        renderIcon('check-circle', 'w-4 h-4 shrink-0'),
        el('span', null, t.home.dailyMissionClaimed)
      )
    : dailyMissionReady
      ? el(
          'button',
          {
            type: 'button',
            onClick: onClaimDailyMission,
            className:
              'min-h-[44px] w-full px-4 py-2.5 bg-[#176B4D] hover:bg-[#12563D] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer',
          },
          t.home.dailyMissionClaim
        )
      : el(
          'button',
          {
            type: 'button',
            onClick: onLaunchDailyQuiz,
            className:
              'min-h-[44px] w-full px-4 py-2.5 bg-white hover:bg-[#F7F8F3] text-[#176B4D] border border-[#176B4D]/20 text-sm font-semibold rounded-xl transition-colors cursor-pointer',
          },
          t.home.takeDailyChallenge
        );

  const missionCard = el(
    'div',
    {
      className:
        'lg:col-span-5 bg-[#DDF5E8]/65 rounded-3xl border border-[#176B4D]/15 p-5 sm:p-6 flex flex-col justify-between gap-4',
    },
    el(
      'div',
      { className: 'space-y-2.5' },
      el(
        'div',
        { className: 'flex items-center justify-between gap-2' },
        el(
          'div',
          { className: 'flex items-center gap-2 text-[#176B4D]' },
          renderIcon('target', 'w-5 h-5 shrink-0'),
          el('h2', { className: 'text-base font-bold text-[#10241C]' }, t.home.dailyMissionTitle)
        ),
        el(
          'span',
          { className: 'text-sm font-bold font-mono-tabular text-[#176B4D]' },
          `${Math.min(dailyXpEarned, DAILY_MISSION_TARGET_XP)}/${DAILY_MISSION_TARGET_XP} XP`
        )
      ),
      el('p', { className: 'text-sm text-[#4C6358] leading-relaxed' }, t.home.dailyMissionDesc)
    ),
    el(
      'div',
      { className: 'space-y-3' },
      el(
        'div',
        { className: 'h-2.5 w-full bg-white rounded-full overflow-hidden' },
        el('div', {
          className: 'h-full bg-[#176B4D] rounded-full transition-all duration-300',
          style: { width: `${missionPct}%` },
        })
      ),
      missionAction
    )
  );

  const splitSection = el(
    'section',
    { className: 'grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch' },
    spotlightCard,
    missionCard
  );

  const curriculumSection = el('section', { className: 'space-y-6' });

  const renderCurriculum = () => {
    const audienceTabs: { id: 'all' | StudyAudience; label: string }[] = [
      { id: 'all', label: t.tracks.allAudiences },
      { id: 'olympiad', label: t.tracks.olympiadBadge },
      { id: 'medical', label: t.tracks.medicalBadge },
    ];

    const audienceSections: {
      key: StudyAudience;
      title: string;
      subtitle: string;
      courses: Course[];
    }[] = [
      {
        key: 'olympiad',
        title: t.tracks.olympiadTitle,
        subtitle: t.tracks.olympiadSubtitle,
        courses: COURSES.filter((c) => c.audiences.includes('olympiad')),
      },
      {
        key: 'medical',
        title: t.tracks.medicalTitle,
        subtitle: t.tracks.medicalSubtitle,
        courses: [
          ...COURSES.filter(
            (c) => c.id === 'biochemistry' || c.id === 'classical-molecular-genetics'
          ),
          ...COURSES.filter(
            (c) =>
              c.audiences.includes('medical') &&
              c.id !== 'biochemistry' &&
              c.id !== 'classical-molecular-genetics'
          ),
        ],
      },
    ];

    const headerRow = el(
      'div',
      { className: 'flex flex-col sm:flex-row sm:items-center justify-between gap-3' },
      el('h2', { className: 'text-xl font-bold text-[#10241C]' }, t.home.curriculumTitle),
      el(
        'div',
        { className: 'flex flex-wrap items-center gap-3' },
        el(
          'div',
          { className: 'flex items-center gap-1 p-1 bg-white rounded-xl border border-[#176B4D]/12' },
          audienceTabs.map((tab) =>
            el(
              'button',
              {
                type: 'button',
                onClick: () => {
                  audienceFilter = tab.id;
                  renderCurriculum();
                },
                className: `min-h-[36px] px-3 py-1 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  audienceFilter === tab.id
                    ? 'bg-[#176B4D] text-white'
                    : 'text-[#4C6358] hover:text-[#10241C]'
                }`,
              },
              tab.label
            )
          )
        ),
        el(
          'button',
          {
            type: 'button',
            onClick: onViewAllCourses,
            className: 'text-sm font-semibold text-[#176B4D] hover:underline whitespace-nowrap cursor-pointer',
          },
          t.home.viewAllCourses
        )
      )
    );

    const visibleSections = audienceSections
      .filter((sec) => audienceFilter === 'all' || audienceFilter === sec.key)
      .map((section) =>
        el(
          'div',
          { className: 'space-y-3' },
          el(
            'div',
            { className: 'space-y-0.5' },
            el('h3', { className: 'text-lg font-bold text-[#10241C]' }, section.title),
            el('p', { className: 'text-xs sm:text-sm text-[#4C6358]' }, section.subtitle)
          ),
          el(
            'div',
            { className: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5' },
            section.courses.map((course) => {
              const doneCount = course.lessons.filter((l) =>
                progress.completedLessonIds.includes(l.id)
              ).length;
              const totalCount = course.lessons.length;
              const pct = Math.round((doneCount / totalCount) * 100);
              const bestQuiz = progress.quizBestScores[course.id];

              return el(
                'button',
                {
                  type: 'button',
                  onClick: () => onSelectCourse(course.id),
                  className:
                    'group text-start bg-white rounded-2xl border border-[#176B4D]/12 overflow-hidden hover:border-[#176B4D]/35 transition-colors flex flex-col cursor-pointer',
                },
                el(
                  'div',
                  { className: 'h-36 w-full bg-[#F7F8F3] overflow-hidden' },
                  createScientificIllustration({
                    src: course.imagePath,
                    alt: course.title[lang],
                    courseId: course.id,
                    className: 'w-full h-full group-hover:scale-[1.02] transition-transform duration-200',
                  })
                ),
                el(
                  'div',
                  { className: 'p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3 w-full' },
                  el(
                    'div',
                    { className: 'space-y-1' },
                    el(
                      'div',
                      { className: 'text-xs text-[#4C6358]' },
                      `${course.accentLabel[lang]} · ${totalCount} ${t.home.lessonsCount}${
                        bestQuiz !== undefined ? ` · ${bestQuiz}%` : ''
                      }`
                    ),
                    el('h4', { className: 'text-base font-bold text-[#10241C]' }, course.title[lang]),
                    el(
                      'p',
                      { className: 'text-xs text-[#4C6358] line-clamp-2' },
                      course.subtitle[lang]
                    )
                  ),
                  el(
                    'div',
                    { className: 'space-y-1.5 pt-1' },
                    el(
                      'div',
                      { className: 'flex items-center justify-between text-xs tabular-nums' },
                      el(
                        'span',
                        { className: 'text-[#4C6358]' },
                        `${doneCount}/${totalCount} ${t.home.completedCount}`
                      ),
                      el('span', { className: 'font-semibold text-[#176B4D]' }, `${pct}%`)
                    ),
                    el(
                      'div',
                      { className: 'h-1.5 w-full bg-[#DDF5E8] rounded-full overflow-hidden' },
                      el('div', {
                        className: 'h-full bg-[#176B4D] rounded-full transition-all duration-300',
                        style: { width: `${pct}%` },
                      })
                    )
                  )
                )
              );
            })
          )
        )
      );

    curriculumSection.replaceChildren(headerRow, ...visibleSections);
  };

  renderCurriculum();

  return el('div', { className: 'space-y-8' }, heroSection, kpiSection, splitSection, curriculumSection);
}
