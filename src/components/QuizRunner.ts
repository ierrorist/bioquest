import { TRANSLATIONS } from '../data/translations';
import { Language, QuizQuestion } from '../types/bioquest';
import { el } from '../utils/dom';
import { renderIcon } from '../utils/icons';

export interface QuizRunnerOptions {
  title: string;
  quizKey: string;
  questions: QuizQuestion[];
  previousBest?: number;
  lang: Language;
  onComplete: (
    quizKey: string,
    scorePct: number,
    earnedXp: number,
    totalQuestions: number,
    correctCount: number
  ) => void;
  onExit: () => void;
}

export function createQuizRunner({
  title,
  quizKey,
  questions,
  previousBest,
  lang,
  onComplete,
  onExit,
}: QuizRunnerOptions): HTMLElement {
  const t = TRANSLATIONS[lang];
  let currentIdx = 0;
  let selectedIdx: number | null = null;
  let isSubmitted = false;
  let answers: number[] = [];
  let isFinished = false;
  let earnedXpFinal = 0;
  let isNewBest = false;

  const container = el('div', { className: 'max-w-3xl mx-auto space-y-6 pb-8' });

  const render = (animateSummary: boolean) => {
    if (isFinished) {
      const correctCount = answers.reduce(
        (acc, ans, idx) => (ans === questions[idx].correctIndex ? acc + 1 : acc),
        0
      );
      const scorePct = Math.round((correctCount / questions.length) * 100);

      const summaryCard = el(
        'div',
        {
          className: `${
            animateSummary ? 'bq-step-enter ' : ''
          }bg-white rounded-3xl border border-[#176B4D]/15 p-6 sm:p-8 text-center space-y-5`,
        },
        el(
          'div',
          {
            className:
              'w-16 h-16 rounded-2xl bg-[#DDF5E8] text-[#176B4D] flex items-center justify-center mx-auto',
          },
          renderIcon('trophy', 'w-8 h-8')
        ),
        el(
          'div',
          { className: 'space-y-1.5' },
          isNewBest
            ? el('div', { className: 'text-xs font-bold text-[#176B4D]' }, t.quiz.newBestLabel)
            : null,
          el('h1', { className: 'text-2xl sm:text-3xl font-bold text-[#10241C]' }, t.quiz.summaryTitle),
          el('p', { className: 'text-sm text-[#4C6358]' }, t.quiz.summarySubtitle)
        ),
        el(
          'div',
          { className: 'grid grid-cols-2 gap-4 max-w-sm mx-auto' },
          el(
            'div',
            { className: 'bg-[#F7F8F3] rounded-2xl p-4 border border-[#176B4D]/10' },
            el('div', { className: 'text-xs text-[#4C6358]' }, t.quiz.scoreLabel),
            el(
              'div',
              { className: 'text-2xl font-bold text-[#10241C] font-mono-tabular mt-1' },
              `${scorePct}%`
            ),
            el(
              'div',
              { className: 'text-xs text-[#4C6358] tabular-nums mt-0.5' },
              `${correctCount}/${questions.length}`
            )
          ),
          el(
            'div',
            { className: 'bg-[#F7F8F3] rounded-2xl p-4 border border-[#176B4D]/10' },
            el('div', { className: 'text-xs text-[#4C6358]' }, t.quiz.xpEarnedLabel),
            el(
              'div',
              { className: 'text-2xl font-bold text-[#176B4D] font-mono-tabular mt-1' },
              `+${earnedXpFinal}`
            ),
            el('div', { className: 'text-xs text-[#4C6358] mt-0.5' }, 'XP')
          )
        ),
        el(
          'div',
          { className: 'flex flex-col sm:flex-row items-center justify-center gap-3 pt-2' },
          el(
            'button',
            {
              type: 'button',
              onClick: () => {
                currentIdx = 0;
                selectedIdx = null;
                isSubmitted = false;
                answers = [];
                isFinished = false;
                render(false);
              },
              className:
                'min-h-[44px] w-full sm:w-auto px-5 py-2.5 bg-[#DDF5E8] hover:bg-[#c8edd9] text-[#176B4D] text-sm font-semibold rounded-xl inline-flex items-center justify-center gap-2 transition-colors cursor-pointer',
            },
            renderIcon('rotate-ccw', 'w-4 h-4'),
            el('span', null, t.quiz.tryAgain)
          ),
          el(
            'button',
            {
              type: 'button',
              onClick: onExit,
              className:
                'min-h-[44px] w-full sm:w-auto px-6 py-2.5 bg-[#176B4D] hover:bg-[#12563D] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer',
            },
            t.quiz.backToDashboard
          )
        )
      );

      const reviewSection = el(
        'section',
        { className: 'space-y-3' },
        el('h2', { className: 'text-lg font-bold text-[#10241C]' }, t.quiz.reviewAnswers),
        el(
          'div',
          { className: 'bg-white rounded-2xl border border-[#176B4D]/12 divide-y divide-[#176B4D]/10' },
          questions.map((q, idx) => {
            const userAns = answers[idx];
            const isCorrect = userAns === q.correctIndex;
            return el(
              'div',
              { className: 'p-5 space-y-2' },
              el(
                'div',
                { className: 'flex items-center justify-between gap-2 text-xs' },
                el('span', { className: 'font-semibold text-[#4C6358]' }, `${idx + 1}. ${q.olympiadTopic[lang]}`),
                el(
                  'span',
                  {
                    className: `font-bold inline-flex items-center gap-1 ${
                      isCorrect ? 'text-[#176B4D]' : 'text-red-700'
                    }`,
                  },
                  isCorrect
                    ? [renderIcon('check-circle', 'w-3.5 h-3.5'), t.quiz.correct]
                    : [renderIcon('x-circle', 'w-3.5 h-3.5'), t.quiz.incorrect]
                )
              ),
              el('p', { className: 'text-sm font-bold text-[#10241C]' }, q.prompt[lang]),
              el('p', { className: 'text-xs text-[#176B4D] font-medium' }, q.options[q.correctIndex][lang]),
              el('p', { className: 'text-xs text-[#4C6358] leading-relaxed' }, q.explanation[lang])
            );
          })
        )
      );

      container.replaceChildren(summaryCard, reviewSection);
      return;
    }

    const currentQuestion = questions[currentIdx];
    const progressPct = Math.round(((currentIdx + (isSubmitted ? 1 : 0.35)) / questions.length) * 100);

    const handleSubmitOption = () => {
      if (selectedIdx === null || isSubmitted) return;
      isSubmitted = true;
      answers = [...answers, selectedIdx];
      render(false);
    };

    const handleNext = () => {
      if (currentIdx + 1 < questions.length) {
        currentIdx += 1;
        selectedIdx = null;
        isSubmitted = false;
        render(false);
      } else {
        const correctCount = answers.reduce(
          (acc, ans, idx) => (ans === questions[idx].correctIndex ? acc + 1 : acc),
          0
        );
        const scorePct = Math.round((correctCount / questions.length) * 100);
        const earnedXp = Math.max(15, correctCount * 20);
        earnedXpFinal = earnedXp;
        isNewBest = previousBest === undefined || scorePct > previousBest;
        onComplete(quizKey, scorePct, earnedXp, questions.length, correctCount);
        isFinished = true;
        render(true);
      }
    };

    const topBar = el(
      'div',
      { className: 'flex items-center gap-4' },
      el(
        'button',
        {
          type: 'button',
          onClick: onExit,
          ariaLabel: t.quiz.exitQuiz,
          className:
            'min-h-[44px] min-w-[44px] rounded-xl bg-white border border-[#176B4D]/12 flex items-center justify-center text-[#4C6358] hover:text-[#10241C] cursor-pointer shrink-0',
        },
        renderIcon('x', 'w-5 h-5')
      ),
      el(
        'div',
        { className: 'flex-1 space-y-1.5' },
        el(
          'div',
          { className: 'flex items-center justify-between text-xs text-[#4C6358] tabular-nums' },
          el('span', { className: 'font-semibold text-[#10241C] truncate' }, title),
          el('span', { className: 'shrink-0' }, `${t.quiz.questionOf} ${currentIdx + 1}/${questions.length}`)
        ),
        el(
          'div',
          { className: 'h-2.5 w-full bg-[#DDF5E8] rounded-full overflow-hidden' },
          el('div', {
            className: 'h-full bg-[#176B4D] rounded-full transition-all duration-300',
            style: { width: `${progressPct}%` },
          })
        )
      )
    );

    const questionCard = el(
      'div',
      { className: 'bg-white rounded-3xl border border-[#176B4D]/12 p-5 sm:p-8 space-y-6' },
      el(
        'div',
        { className: 'space-y-2' },
        el('div', { className: 'text-xs font-semibold text-[#176B4D]' }, currentQuestion.olympiadTopic[lang]),
        el(
          'h2',
          { className: 'text-lg sm:text-xl font-bold text-[#10241C] leading-snug' },
          currentQuestion.prompt[lang]
        )
      ),
      el(
        'div',
        { className: 'space-y-2.5' },
        currentQuestion.options.map((opt, idx) => {
          const isSelected = selectedIdx === idx;
          const isCorrectOpt = idx === currentQuestion.correctIndex;

          let optionClasses =
            'bg-[#F7F8F3] border-[#176B4D]/12 text-[#10241C] hover:border-[#176B4D]/40';
          if (!isSubmitted && isSelected) {
            optionClasses = 'bg-[#DDF5E8] border-[#176B4D] text-[#10241C]';
          } else if (isSubmitted && isCorrectOpt) {
            optionClasses = 'bg-[#DDF5E8] border-[#176B4D] text-[#10241C]';
          } else if (isSubmitted && isSelected && !isCorrectOpt) {
            optionClasses = 'bg-red-50 border-red-600 text-red-900';
          }

          return el(
            'button',
            {
              type: 'button',
              disabled: isSubmitted,
              onClick: () => {
                selectedIdx = idx;
                render(false);
              },
              className: `w-full min-h-[52px] text-start p-4 rounded-2xl border text-sm font-medium transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${optionClasses}`,
            },
            el('span', { className: 'leading-relaxed' }, opt[lang]),
            isSubmitted && isCorrectOpt
              ? renderIcon('check-circle', 'w-5 h-5 text-[#176B4D] shrink-0')
              : null,
            isSubmitted && isSelected && !isCorrectOpt
              ? renderIcon('x-circle', 'w-5 h-5 text-red-700 shrink-0')
              : null
          );
        })
      ),
      isSubmitted
        ? el(
            'div',
            {
              className: `rounded-2xl p-4 space-y-1.5 border ${
                selectedIdx === currentQuestion.correctIndex
                  ? 'bg-[#DDF5E8]/60 border-[#176B4D]/25'
                  : 'bg-red-50/70 border-red-200'
              }`,
            },
            el(
              'div',
              { className: 'text-xs font-bold text-[#176B4D]' },
              selectedIdx === currentQuestion.correctIndex ? t.quiz.correct : t.quiz.incorrect
            ),
            el(
              'p',
              { className: 'text-sm text-[#10241C] leading-relaxed' },
              currentQuestion.explanation[lang]
            )
          )
        : null,
      el(
        'div',
        { className: 'flex justify-end pt-2' },
        !isSubmitted
          ? el(
              'button',
              {
                type: 'button',
                disabled: selectedIdx === null,
                onClick: handleSubmitOption,
                className:
                  'min-h-[48px] w-full sm:w-auto px-6 py-3 bg-[#176B4D] hover:bg-[#12563D] disabled:opacity-45 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer disabled:cursor-not-allowed',
              },
              t.quiz.submitAnswer
            )
          : el(
              'button',
              {
                type: 'button',
                onClick: handleNext,
                className:
                  'min-h-[48px] w-full sm:w-auto px-6 py-3 bg-[#176B4D] hover:bg-[#12563D] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer',
              },
              currentIdx + 1 === questions.length ? t.quiz.finishQuiz : t.quiz.nextQuestion
            )
      )
    );

    container.replaceChildren(topBar, questionCard);
  };

  render(false);
  return container;
}
