import { COURSES } from '../data/courses';
import { TRANSLATIONS } from '../data/translations';
import { Course, CourseId, Lesson, StudyAudience, UserProgress } from '../types/bioquest';
import { el } from '../utils/dom';
import { renderIcon } from '../utils/icons';
import { createScientificIllustration } from './ScientificIllustration';

export interface CoursesViewOptions {
  progress: UserProgress;
  selectedCourseId: CourseId | null;
  onSelectCourse: (courseId: CourseId | null) => void;
  onStartLesson: (lesson: Lesson) => void;
  onStartCourseQuiz: (course: Course) => void;
}

type FilterState = 'all' | 'in-progress' | 'completed';

export function createCoursesView({
  progress,
  selectedCourseId,
  onSelectCourse,
  onStartLesson,
  onStartCourseQuiz,
}: CoursesViewOptions): HTMLElement {
  let filter: FilterState = 'all';
  let audienceFilter: 'all' | StudyAudience = 'all';
  const lang = progress.language;
  const t = TRANSLATIONS[lang];

  const selectedCourse = selectedCourseId
    ? COURSES.find((c) => c.id === selectedCourseId) ?? null
    : null;

  if (selectedCourse) {
    const doneLessons = selectedCourse.lessons.filter((l) =>
      progress.completedLessonIds.includes(l.id)
    ).length;
    const bestScore = progress.quizBestScores[selectedCourse.id];

    return el(
      'div',
      { className: 'space-y-6' },
      el(
        'button',
        {
          type: 'button',
          onClick: () => onSelectCourse(null),
          className:
            'min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#176B4D] hover:underline cursor-pointer',
        },
        renderIcon('arrow-left', 'w-4 h-4 rtl:rotate-180'),
        el('span', null, t.courses.backToCourses)
      ),
      el(
        'section',
        {
          className:
            'bg-white rounded-3xl border border-[#176B4D]/12 overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch',
        },
        el(
          'div',
          { className: 'md:col-span-5 h-52 md:h-auto bg-[#F7F8F3]' },
          createScientificIllustration({
            src: selectedCourse.imagePath,
            alt: selectedCourse.title[lang],
            courseId: selectedCourse.id,
            className: 'w-full h-full',
          })
        ),
        el(
          'div',
          { className: 'md:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-3' },
          el(
            'div',
            { className: 'text-xs font-medium text-[#176B4D]' },
            `${selectedCourse.accentLabel[lang]} · ${doneLessons}/${selectedCourse.lessons.length} ${t.home.completedCount}`
          ),
          el(
            'h1',
            { className: 'text-2xl sm:text-3xl font-bold text-[#10241C] text-balance' },
            selectedCourse.title[lang]
          ),
          el(
            'p',
            { className: 'text-sm sm:text-base text-[#4C6358] leading-relaxed' },
            selectedCourse.description[lang]
          )
        )
      ),
      el(
        'div',
        { className: 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-start' },
        el(
          'div',
          { className: 'lg:col-span-7 space-y-3' },
          el('h2', { className: 'text-lg font-bold text-[#10241C]' }, t.courses.lessonsSection),
          el(
            'div',
            { className: 'bg-white rounded-2xl border border-[#176B4D]/12 divide-y divide-[#176B4D]/10' },
            selectedCourse.lessons.map((lesson) => {
              const isDone = progress.completedLessonIds.includes(lesson.id);
              return el(
                'div',
                {
                  className:
                    'p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4',
                },
                el(
                  'div',
                  { className: 'space-y-1' },
                  el(
                    'div',
                    { className: 'flex items-center gap-2 text-xs text-[#4C6358] tabular-nums' },
                    el('span', { className: 'font-semibold text-[#176B4D]' }, `0${lesson.order}.`),
                    el('span', null, lesson.olympiadLevel[lang]),
                    el('span', { ariaHidden: 'true' }, '·'),
                    el('span', null, `${lesson.durationMinutes} ${t.courses.minutesUnit}`),
                    el('span', { ariaHidden: 'true' }, '·'),
                    el('span', null, `+${lesson.xpReward} XP`)
                  ),
                  el('h3', { className: 'text-base font-bold text-[#10241C]' }, lesson.title[lang]),
                  el('p', { className: 'text-xs text-[#4C6358]' }, lesson.subtitle[lang])
                ),
                el(
                  'button',
                  {
                    type: 'button',
                    onClick: () => onStartLesson(lesson),
                    className: `min-h-[44px] px-4 py-2 text-sm font-semibold rounded-xl inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isDone
                        ? 'bg-[#DDF5E8] text-[#176B4D] hover:bg-[#c8edd9]'
                        : 'bg-[#176B4D] text-white hover:bg-[#12563D]'
                    }`,
                  },
                  isDone
                    ? [renderIcon('check-circle', 'w-4 h-4'), el('span', null, t.courses.reviewLabel)]
                    : [renderIcon('play', 'w-4 h-4'), el('span', null, t.courses.startLabel)]
                )
              );
            })
          )
        ),
        el(
          'div',
          {
            className:
              'lg:col-span-5 bg-[#DDF5E8]/60 rounded-2xl border border-[#176B4D]/15 p-5 sm:p-6 space-y-4',
          },
          el(
            'div',
            { className: 'flex items-center gap-2 text-[#176B4D]' },
            renderIcon('clipboard-check', 'w-5 h-5'),
            el('h2', { className: 'text-lg font-bold text-[#10241C]' }, t.courses.quizSectionTitle)
          ),
          el('p', { className: 'text-sm text-[#4C6358] leading-relaxed' }, t.courses.quizSectionDesc),
          el(
            'div',
            { className: 'text-xs text-[#10241C] font-medium tabular-nums' },
            `${selectedCourse.quizQuestions.length} ${t.courses.questionsUnit} · ${
              bestScore !== undefined ? `${t.courses.bestScore}: ${bestScore}%` : t.courses.notAttempted
            }`
          ),
          el(
            'button',
            {
              type: 'button',
              onClick: () => onStartCourseQuiz(selectedCourse),
              className:
                'min-h-[44px] w-full px-5 py-2.5 bg-[#176B4D] hover:bg-[#12563D] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer',
            },
            bestScore !== undefined ? t.courses.retakeQuiz : t.courses.startQuiz
          )
        )
      )
    );
  }

  const container = el('div', { className: 'space-y-8' });

  const matchesCompletionFilter = (course: Course) => {
    const doneCount = course.lessons.filter((l) =>
      progress.completedLessonIds.includes(l.id)
    ).length;
    if (filter === 'completed') return doneCount === course.lessons.length;
    if (filter === 'in-progress') return doneCount > 0 && doneCount < course.lessons.length;
    return true;
  };

  const renderCatalog = () => {
    const sections: {
      key: StudyAudience;
      title: string;
      subtitle: string;
      courses: Course[];
    }[] = [
      {
        key: 'olympiad',
        title: t.tracks.olympiadTitle,
        subtitle: t.tracks.olympiadSubtitle,
        courses: COURSES.filter((c) => c.audiences.includes('olympiad') && matchesCompletionFilter(c)),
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
        ].filter(matchesCompletionFilter),
      },
    ];

    const visibleSections = sections.filter(
      (s) => (audienceFilter === 'all' || audienceFilter === s.key) && s.courses.length > 0
    );

    const audienceTabs: { id: 'all' | StudyAudience; label: string }[] = [
      { id: 'all', label: t.tracks.allAudiences },
      { id: 'olympiad', label: t.tracks.olympiadBadge },
      { id: 'medical', label: t.tracks.medicalBadge },
    ];

    const completionTabs: { id: FilterState; label: string }[] = [
      { id: 'all', label: t.courses.filterAll },
      { id: 'in-progress', label: t.courses.filterInProgress },
      { id: 'completed', label: t.courses.filterCompleted },
    ];

    const header = el(
      'div',
      { className: 'flex flex-col lg:flex-row lg:items-end justify-between gap-4' },
      el(
        'div',
        { className: 'space-y-1.5' },
        el('h1', { className: 'text-2xl sm:text-3xl font-bold text-[#10241C] tracking-tight' }, t.courses.title),
        el('p', { className: 'text-sm sm:text-base text-[#4C6358] max-w-2xl' }, t.courses.subtitle)
      ),
      el(
        'div',
        { className: 'flex flex-wrap items-center gap-2 self-start lg:self-auto' },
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
                  renderCatalog();
                },
                className: `min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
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
          'div',
          { className: 'flex items-center gap-1 p-1 bg-white rounded-xl border border-[#176B4D]/12' },
          completionTabs.map((tab) =>
            el(
              'button',
              {
                type: 'button',
                onClick: () => {
                  filter = tab.id;
                  renderCatalog();
                },
                className: `min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#176B4D] text-white'
                    : 'text-[#4C6358] hover:text-[#10241C]'
                }`,
              },
              tab.label
            )
          )
        )
      )
    );

    const body =
      visibleSections.length === 0
        ? el(
            'div',
            { className: 'bg-white rounded-2xl border border-[#176B4D]/12 p-8 text-center space-y-2' },
            renderIcon('book-open', 'w-8 h-8 text-[#176B4D] mx-auto opacity-75'),
            el(
              'p',
              { className: 'text-sm text-[#4C6358]' },
              lang === 'fa'
                ? 'هنوز دوره‌ای در این فیلتر قرار ندارد. همه دوره‌ها را مشاهده کنید.'
                : 'No tracks match this filter yet. Switch back to All Tracks to begin.'
            ),
            el(
              'button',
              {
                type: 'button',
                onClick: () => {
                  filter = 'all';
                  audienceFilter = 'all';
                  renderCatalog();
                },
                className:
                  'mt-2 px-4 py-2 text-xs font-semibold text-[#176B4D] bg-[#DDF5E8] rounded-lg cursor-pointer',
              },
              t.courses.filterAll
            )
          )
        : el(
            'div',
            { className: 'space-y-8' },
            visibleSections.map((section) =>
              el(
                'section',
                { className: 'space-y-4' },
                el(
                  'div',
                  { className: 'space-y-1' },
                  el('h2', { className: 'text-xl font-bold text-[#10241C]' }, section.title),
                  el('p', { className: 'text-sm text-[#4C6358]' }, section.subtitle)
                ),
                el(
                  'div',
                  { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5' },
                  section.courses.map((course) => {
                    const doneCount = course.lessons.filter((l) =>
                      progress.completedLessonIds.includes(l.id)
                    ).length;
                    const pct = Math.round((doneCount / course.lessons.length) * 100);
                    const bestScore = progress.quizBestScores[course.id];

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
                        { className: 'h-44 w-full bg-[#F7F8F3] overflow-hidden' },
                        createScientificIllustration({
                          src: course.imagePath,
                          alt: course.title[lang],
                          courseId: course.id,
                          className:
                            'w-full h-full group-hover:scale-[1.02] transition-transform duration-200',
                        })
                      ),
                      el(
                        'div',
                        { className: 'p-5 flex-1 flex flex-col justify-between gap-4 w-full' },
                        el(
                          'div',
                          { className: 'space-y-1.5' },
                          el(
                            'div',
                            { className: 'text-xs text-[#4C6358]' },
                            `${course.accentLabel[lang]} · ${course.lessons.length} ${t.home.lessonsCount} · ${course.quizQuestions.length} ${t.courses.questionsUnit}`
                          ),
                          el('h3', { className: 'text-lg font-bold text-[#10241C]' }, course.title[lang]),
                          el(
                            'p',
                            { className: 'text-sm text-[#4C6358] leading-relaxed' },
                            course.description[lang]
                          )
                        ),
                        el(
                          'div',
                          { className: 'space-y-2 pt-2 border-t border-[#176B4D]/10' },
                          el(
                            'div',
                            { className: 'flex items-center justify-between text-xs tabular-nums' },
                            el(
                              'span',
                              { className: 'text-[#4C6358]' },
                              bestScore !== undefined
                                ? `${t.courses.bestScore}: ${bestScore}%`
                                : `${doneCount}/${course.lessons.length} ${t.home.completedCount}`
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
            )
          );

    container.replaceChildren(header, body);
  };

  renderCatalog();
  return container;
}
