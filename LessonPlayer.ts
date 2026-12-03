import { TRANSLATIONS } from '../data/translations';
import { Language, Lesson } from '../types/bioquest';
import { el } from '../utils/dom';
import { renderIcon } from '../utils/icons';
import { createInteractiveConceptVisual } from './InteractiveConceptVisual';

export interface LessonPlayerOptions {
  lesson: Lesson;
  lang: Language;
  onComplete: (earnedXp: number, questionsAnswered: number, correctAnswers: number) => void;
  onExit: () => void;
}

export function createLessonPlayer({
  lesson,
  lang,
  onComplete,
  onExit,
}: LessonPlayerOptions): HTMLElement {
  const t = TRANSLATIONS[lang];
  let stepIndex = 0;
  let selectedOption: number | null = null;
  let isChecked = false;
  let correctCount = 0;
  let answeredCount = 0;
  let bonusXp = 0;
  let isFinished = false;

  const container = el('div');

  const render = (animateCard: boolean) => {
    const currentStep = lesson.steps[stepIndex];
    const totalSteps = lesson.steps.length;
    const progressPct = isFinished
      ? 100
      : Math.round(
          ((stepIndex + (isChecked || currentStep.kind === 'concept' ? 1 : 0.4)) / totalSteps) * 100
        );

    if (isFinished) {
      const totalEarned = lesson.xpReward + bonusXp;
      const accuracyPct =
        answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 100;

      container.className = 'max-w-2xl mx-auto py-8';
      container.replaceChildren(
        el(
          'div',
          {
            className:
              'bq-step-enter bg-white rounded-3xl border border-[#176B4D]/15 p-6 sm:p-8 text-center space-y-6',
          },
          el(
            'div',
            {
              className:
                'w-16 h-16 rounded-2xl bg-[#DDF5E8] text-[#176B4D] flex items-center justify-center mx-auto',
            },
            renderIcon('check-circle', 'w-9 h-9')
          ),
          el(
            'div',
            { className: 'space-y-2' },
            el('h1', { className: 'text-2xl sm:text-3xl font-bold text-[#10241C]' }, t.lesson.completedTitle),
            el('p', { className: 'text-sm text-[#4C6358]' }, t.lesson.completedSubtitle)
          ),
          el(
            'div',
            { className: 'grid grid-cols-2 gap-4 max-w-sm mx-auto' },
            el(
              'div',
              { className: 'bg-[#F7F8F3] rounded-2xl p-4 border border-[#176B4D]/10' },
              el('div', { className: 'text-xs text-[#4C6358]' }, t.lesson.xpEarned),
              el(
                'div',
                { className: 'text-2xl font-bold text-[#176B4D] font-mono-tabular mt-1' },
                `+${totalEarned}`
              )
            ),
            el(
              'div',
              { className: 'bg-[#F7F8F3] rounded-2xl p-4 border border-[#176B4D]/10' },
              el('div', { className: 'text-xs text-[#4C6358]' }, t.lesson.accuracyScore),
              el(
                'div',
                { className: 'text-2xl font-bold text-[#10241C] font-mono-tabular mt-1' },
                `${accuracyPct}%`
              )
            )
          ),
          el(
            'button',
            {
              type: 'button',
              onClick: onExit,
              className:
                'min-h-[48px] px-8 py-3 bg-[#176B4D] hover:bg-[#12563D] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer',
            },
            t.lesson.returnToCourse
          )
        )
      );
      return;
    }

    const handleNext = () => {
      if (stepIndex + 1 < totalSteps) {
        stepIndex += 1;
        selectedOption = null;
        isChecked = false;
        render(true);
      } else {
        const totalEarned = lesson.xpReward + bonusXp;
        onComplete(totalEarned, answeredCount, correctCount);
        isFinished = true;
        render(true);
      }
    };

    const handleCheck = () => {
      if (currentStep.kind !== 'question' || selectedOption === null || isChecked) return;
      const isCorrect = selectedOption === currentStep.correctIndex;
      isChecked = true;
      answeredCount += 1;
      if (isCorrect) {
        correctCount += 1;
        bonusXp += currentStep.xpReward;
      }
      render(false);
    };

    const topBar = el(
      'div',
      { className: 'flex items-center gap-4' },
      el(
        'button',
        {
          type: 'button',
          onClick: onExit,
          ariaLabel: t.lesson.exitLesson,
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
          el('span', { className: 'font-medium text-[#10241C] truncate' }, lesson.title[lang]),
          el('span', { className: 'shrink-0' }, `${t.lesson.stepOf} ${stepIndex + 1}/${totalSteps}`)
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

    const stepCard = el(
      'div',
      {
        className: `${
          animateCard ? 'bq-step-enter ' : ''
        }bg-white rounded-3xl border border-[#176B4D]/12 p-5 sm:p-8 space-y-6`,
      },
      currentStep.kind === 'concept'
        ? [
            el(
              'div',
              { className: 'space-y-2' },
              el('div', { className: 'text-xs font-semibold text-[#176B4D]' }, t.lesson.conceptLabel),
              el(
                'h2',
                { className: 'text-xl sm:text-2xl font-bold text-[#10241C] text-balance' },
                currentStep.title[lang]
              )
            ),
            el(
              'p',
              { className: 'text-sm sm:text-base text-[#10241C] leading-relaxed' },
              currentStep.body[lang]
            ),
            currentStep.visualId ? createInteractiveConceptVisual(currentStep.visualId, lang) : null,
            currentStep.formula
              ? el(
                  'div',
                  {
                    dir: 'ltr',
                    className:
                      'rounded-xl bg-[#F7F8F3] border border-[#176B4D]/12 px-4 py-3 text-xs sm:text-sm font-mono-tabular text-[#176B4D] font-medium overflow-x-auto',
                  },
                  currentStep.formula
                )
              : null,
            el(
              'div',
              { className: 'rounded-2xl bg-[#DDF5E8]/60 p-4 flex items-start gap-3' },
              renderIcon('lightbulb', 'w-5 h-5 text-[#176B4D] shrink-0 mt-0.5'),
              el(
                'div',
                { className: 'space-y-1' },
                el('div', { className: 'text-xs font-bold text-[#176B4D]' }, t.lesson.keyTakeaway),
                el(
                  'p',
                  { className: 'text-sm text-[#10241C] leading-relaxed' },
                  currentStep.keyTakeaway[lang]
                )
              )
            ),
            el(
              'div',
              { className: 'flex justify-end pt-2' },
              el(
                'button',
                {
                  type: 'button',
                  onClick: handleNext,
                  className:
                    'min-h-[48px] w-full sm:w-auto px-6 py-3 bg-[#176B4D] hover:bg-[#12563D] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer',
                },
                stepIndex + 1 === totalSteps ? t.lesson.finishLesson : t.lesson.continueBtn
              )
            ),
          ]
        : [
            el(
              'div',
              { className: 'space-y-2' },
              el(
                'div',
                { className: 'text-xs font-semibold text-[#176B4D] tabular-nums' },
                `${t.lesson.questionLabel} · +${currentStep.xpReward} XP`
              ),
              el(
                'h2',
                { className: 'text-lg sm:text-xl font-bold text-[#10241C] leading-snug' },
                currentStep.prompt[lang]
              )
            ),
            el(
              'div',
              { className: 'space-y-2.5' },
              currentStep.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrectOption = idx === currentStep.correctIndex;

                let styleClass =
                  'bg-[#F7F8F3] border-[#176B4D]/12 text-[#10241C] hover:border-[#176B4D]/40';
                if (!isChecked && isSelected) {
                  styleClass = 'bg-[#DDF5E8] border-[#176B4D] text-[#10241C]';
                } else if (isChecked && isCorrectOption) {
                  styleClass = 'bg-[#DDF5E8] border-[#176B4D] text-[#10241C]';
                } else if (isChecked && isSelected && !isCorrectOption) {
                  styleClass = 'bg-red-50 border-red-600 text-red-900';
                }

                return el(
                  'button',
                  {
                    type: 'button',
                    disabled: isChecked,
                    onClick: () => {
                      selectedOption = idx;
                      render(false);
                    },
                    className: `w-full min-h-[52px] text-start p-4 rounded-2xl border text-sm font-medium transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${styleClass}`,
                  },
                  el('span', { className: 'leading-relaxed' }, opt[lang]),
                  isChecked && isCorrectOption
                    ? renderIcon('check-circle', 'w-5 h-5 text-[#176B4D] shrink-0')
                    : null,
                  isChecked && isSelected && !isCorrectOption
                    ? renderIcon('x-circle', 'w-5 h-5 text-red-700 shrink-0')
                    : null
                );
              })
            ),
            isChecked
              ? el(
                  'div',
                  {
                    className: `rounded-2xl p-4 space-y-1.5 border ${
                      selectedOption === currentStep.correctIndex
                        ? 'bg-[#DDF5E8]/60 border-[#176B4D]/25'
                        : 'bg-red-50/70 border-red-200'
                    }`,
                  },
                  el(
                    'div',
                    { className: 'flex items-center gap-2 text-sm font-bold' },
                    selectedOption === currentStep.correctIndex
                      ? [
                          renderIcon('check-circle', 'w-4 h-4 text-[#176B4D]'),
                          el('span', { className: 'text-[#176B4D]' }, t.lesson.correctFeedback),
                        ]
                      : [
                          renderIcon('x-circle', 'w-4 h-4 text-red-700'),
                          el('span', { className: 'text-red-800' }, t.lesson.incorrectFeedback),
                        ]
                  ),
                  el(
                    'div',
                    { className: 'text-xs font-semibold text-[#4C6358] pt-1' },
                    t.lesson.explanationTitle
                  ),
                  el(
                    'p',
                    { className: 'text-sm text-[#10241C] leading-relaxed' },
                    currentStep.explanation[lang]
                  )
                )
              : null,
            el(
              'div',
              { className: 'flex justify-end pt-2' },
              !isChecked
                ? el(
                    'button',
                    {
                      type: 'button',
                      disabled: selectedOption === null,
                      onClick: handleCheck,
                      className:
                        'min-h-[48px] w-full sm:w-auto px-6 py-3 bg-[#176B4D] hover:bg-[#12563D] disabled:opacity-45 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer disabled:cursor-not-allowed',
                    },
                    t.lesson.checkAnswer
                  )
                : el(
                    'button',
                    {
                      type: 'button',
                      onClick: handleNext,
                      className:
                        'min-h-[48px] w-full sm:w-auto px-6 py-3 bg-[#176B4D] hover:bg-[#12563D] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer',
                    },
                    stepIndex + 1 === totalSteps ? t.lesson.finishLesson : t.lesson.continueBtn
                  )
            ),
          ]
    );

    container.className = 'max-w-3xl mx-auto space-y-6 pb-8';
    container.replaceChildren(topBar, stepCard);
  };

  render(true);
  return container;
}
