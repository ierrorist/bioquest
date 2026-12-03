import { ACHIEVEMENTS } from '../data/leaderboard';
import { TRANSLATIONS } from '../data/translations';
import { AchievementDefinition, Language, StudyAudience, UserProgress } from '../types/bioquest';
import { el } from '../utils/dom';
import { IconName, renderIcon } from '../utils/icons';
import { createPWAInstallButton } from './PWAInstallButton';

export interface ProfileViewOptions {
  progress: UserProgress;
  level: number;
  accuracy: number;
  onUpdateName: (name: string) => void;
  onSelectLanguage: (lang: Language) => void;
  onSelectStudyFocus: (focus: StudyAudience) => void;
  onResetProgress: () => void;
  registerCleanup: (fn: () => void) => void;
}

function getAchievementIconName(iconKey: AchievementDefinition['iconKey']): IconName {
  switch (iconKey) {
    case 'microscope':
      return 'microscope';
    case 'dna':
      return 'dna';
    case 'flame':
      return 'flame';
    case 'trophy':
      return 'trophy';
    case 'leaf':
      return 'leaf';
    case 'award':
      return 'award';
  }
}

export function createProfileView({
  progress,
  level,
  accuracy,
  onUpdateName,
  onSelectLanguage,
  onSelectStudyFocus,
  onResetProgress,
  registerCleanup,
}: ProfileViewOptions): HTMLElement {
  let isEditingName = false;
  let draftName = progress.learnerName;
  let confirmReset = false;

  const lang = progress.language;
  const t = TRANSLATIONS[lang];

  const identityCard = el('div', {
    className:
      'lg:col-span-7 bg-white rounded-2xl border border-[#176B4D]/12 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4',
  });

  const initials = progress.learnerName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  const renderIdentity = () => {
    const avatar = el(
      'div',
      {
        className:
          'w-14 h-14 rounded-2xl bg-[#176B4D] text-white font-display font-bold text-xl flex items-center justify-center shrink-0',
      },
      initials || 'BQ'
    );

    if (isEditingName) {
      const inputEl = el('input', {
        type: 'text',
        value: draftName,
        maxLength: 32,
        ariaLabel: t.profile.editName,
        className:
          'px-3 py-2 text-sm rounded-xl border border-[#176B4D]/30 bg-[#F7F8F3] text-[#10241C] focus:outline-none focus:ring-2 focus:ring-[#176B4D]',
        onInput: (e) => {
          draftName = (e.target as HTMLInputElement).value;
        },
      });

      const formEl = el(
        'form',
        {
          className: 'flex flex-wrap items-center gap-2',
          onSubmit: (e) => {
            e.preventDefault();
            if (draftName.trim()) {
              onUpdateName(draftName.trim());
            } else {
              isEditingName = false;
              renderIdentity();
            }
          },
        },
        inputEl,
        el(
          'button',
          {
            type: 'submit',
            className:
              'min-h-[40px] px-3.5 py-1.5 text-xs font-semibold bg-[#176B4D] text-white rounded-xl cursor-pointer',
          },
          t.profile.saveName
        ),
        el(
          'button',
          {
            type: 'button',
            onClick: () => {
              draftName = progress.learnerName;
              isEditingName = false;
              renderIdentity();
            },
            className: 'min-h-[40px] px-3 py-1.5 text-xs font-semibold text-[#4C6358] hover:text-[#10241C] cursor-pointer',
          },
          t.profile.cancel
        )
      );

      identityCard.replaceChildren(el('div', { className: 'flex items-center gap-4' }, avatar, formEl));
      queueMicrotask(() => inputEl.focus());
      return;
    }

    identityCard.replaceChildren(
      el(
        'div',
        { className: 'flex items-center gap-4' },
        avatar,
        el(
          'div',
          null,
          el('h2', { className: 'text-xl font-bold text-[#10241C]' }, progress.learnerName),
          el(
            'p',
            { className: 'text-xs text-[#4C6358] mt-0.5' },
            `${t.home.level} ${level} · ${progress.olympiadTrack}`
          )
        )
      ),
      el(
        'button',
        {
          type: 'button',
          onClick: () => {
            draftName = progress.learnerName;
            isEditingName = true;
            renderIdentity();
          },
          className:
            'min-h-[44px] px-4 py-2 text-xs font-semibold text-[#176B4D] bg-[#DDF5E8] hover:bg-[#c8edd9] rounded-xl transition-colors self-start sm:self-center cursor-pointer whitespace-nowrap',
        },
        t.profile.editName
      )
    );
  };

  renderIdentity();

  const settingsCard = el(
    'div',
    {
      className:
        'lg:col-span-5 bg-white rounded-2xl border border-[#176B4D]/12 p-5 sm:p-6 flex flex-col justify-between gap-3',
    },
    el('div', { className: 'text-sm font-bold text-[#10241C]' }, t.profile.languageLabel),
    el(
      'div',
      { className: 'grid grid-cols-2 gap-2' },
      el(
        'button',
        {
          type: 'button',
          onClick: () => onSelectLanguage('en'),
          className: `min-h-[44px] px-3 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
            lang === 'en'
              ? 'bg-[#176B4D] text-white border-[#176B4D]'
              : 'bg-[#F7F8F3] text-[#10241C] border-[#176B4D]/12 hover:border-[#176B4D]/35'
          }`,
        },
        t.profile.englishOption
      ),
      el(
        'button',
        {
          type: 'button',
          onClick: () => onSelectLanguage('fa'),
          className: `min-h-[44px] px-3 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
            lang === 'fa'
              ? 'bg-[#176B4D] text-white border-[#176B4D]'
              : 'bg-[#F7F8F3] text-[#10241C] border-[#176B4D]/12 hover:border-[#176B4D]/35'
          }`,
        },
        t.profile.persianOption
      )
    ),
    el(
      'div',
      { className: 'grid grid-cols-2 gap-2' },
      el(
        'button',
        {
          type: 'button',
          onClick: () => onSelectStudyFocus('olympiad'),
          className: `min-h-[44px] px-3 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
            progress.studyFocus === 'olympiad'
              ? 'bg-[#176B4D] text-white border-[#176B4D]'
              : 'bg-[#F7F8F3] text-[#10241C] border-[#176B4D]/12 hover:border-[#176B4D]/35'
          }`,
        },
        t.tracks.olympiadBadge
      ),
      el(
        'button',
        {
          type: 'button',
          onClick: () => onSelectStudyFocus('medical'),
          className: `min-h-[44px] px-3 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
            progress.studyFocus === 'medical'
              ? 'bg-[#176B4D] text-white border-[#176B4D]'
              : 'bg-[#F7F8F3] text-[#10241C] border-[#176B4D]/12 hover:border-[#176B4D]/35'
          }`,
        },
        t.tracks.medicalBadge
      )
    ),
    createPWAInstallButton(lang, 'card', registerCleanup)
  );

  const statsSection = el(
    'section',
    { className: 'space-y-3' },
    el('h2', { className: 'text-lg font-bold text-[#10241C]' }, t.profile.statsTitle),
    el(
      'div',
      { className: 'grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4' },
      el(
        'div',
        { className: 'bg-white rounded-2xl border border-[#176B4D]/12 p-4 sm:p-5' },
        el('div', { className: 'text-xs text-[#4C6358]' }, t.profile.totalXp),
        el('div', { className: 'text-2xl font-bold text-[#176B4D] font-mono-tabular mt-1' }, progress.xp)
      ),
      el(
        'div',
        { className: 'bg-white rounded-2xl border border-[#176B4D]/12 p-4 sm:p-5' },
        el('div', { className: 'text-xs text-[#4C6358]' }, t.profile.lessonsDone),
        el(
          'div',
          { className: 'text-2xl font-bold text-[#10241C] font-mono-tabular mt-1' },
          progress.completedLessonIds.length
        )
      ),
      el(
        'div',
        { className: 'bg-white rounded-2xl border border-[#176B4D]/12 p-4 sm:p-5' },
        el('div', { className: 'text-xs text-[#4C6358]' }, t.profile.quizAccuracy),
        el('div', { className: 'text-2xl font-bold text-[#10241C] font-mono-tabular mt-1' }, `${accuracy}%`)
      ),
      el(
        'div',
        { className: 'bg-white rounded-2xl border border-[#176B4D]/12 p-4 sm:p-5' },
        el('div', { className: 'text-xs text-[#4C6358]' }, t.profile.bestStreak),
        el(
          'div',
          { className: 'text-2xl font-bold text-[#10241C] font-mono-tabular mt-1' },
          `${progress.bestStreak} ${t.home.daysUnit}`
        )
      )
    )
  );

  const achievementsSection = el(
    'section',
    { className: 'space-y-3' },
    el('h2', { className: 'text-lg font-bold text-[#10241C]' }, t.profile.achievementsTitle),
    el(
      'div',
      { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4' },
      ACHIEVEMENTS.map((ach) => {
        const unlocked = ach.isUnlocked(progress);
        const iconName = getAchievementIconName(ach.iconKey);
        return el(
          'div',
          {
            className: `rounded-2xl border p-4 sm:p-5 flex items-start gap-4 transition-colors ${
              unlocked ? 'bg-white border-[#176B4D]/25' : 'bg-[#F7F8F3] border-[#176B4D]/10 opacity-80'
            }`,
          },
          el(
            'div',
            {
              className: `w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                unlocked ? 'bg-[#DDF5E8] text-[#176B4D]' : 'bg-white text-[#4C6358]'
              }`,
            },
            unlocked ? renderIcon(iconName, 'w-5 h-5') : renderIcon('lock', 'w-4 h-4')
          ),
          el(
            'div',
            { className: 'space-y-1 min-w-0' },
            el(
              'div',
              { className: 'text-xs font-semibold text-[#176B4D]' },
              `${unlocked ? t.profile.unlockedLabel : t.profile.lockedLabel} · +${ach.xpBonus} XP`
            ),
            el('h3', { className: 'text-sm font-bold text-[#10241C]' }, ach.title[lang]),
            el('p', { className: 'text-xs text-[#4C6358] leading-relaxed' }, ach.description[lang])
          )
        );
      })
    )
  );

  const resetSection = el('section', {
    className:
      'bg-white rounded-2xl border border-[#176B4D]/12 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4',
  });

  const renderReset = () => {
    resetSection.replaceChildren(
      el(
        'div',
        { className: 'space-y-1' },
        el('h2', { className: 'text-base font-bold text-[#10241C]' }, t.profile.resetTitle),
        el('p', { className: 'text-xs text-[#4C6358]' }, t.profile.resetDesc)
      ),
      confirmReset
        ? el(
            'div',
            { className: 'flex items-center gap-2 shrink-0' },
            el(
              'button',
              {
                type: 'button',
                onClick: () => {
                  onResetProgress();
                  confirmReset = false;
                },
                className:
                  'min-h-[44px] px-4 py-2 text-xs font-semibold bg-red-700 hover:bg-red-800 text-white rounded-xl transition-colors cursor-pointer',
              },
              t.profile.resetConfirm
            ),
            el(
              'button',
              {
                type: 'button',
                onClick: () => {
                  confirmReset = false;
                  renderReset();
                },
                className:
                  'min-h-[44px] px-4 py-2 text-xs font-semibold bg-[#F7F8F3] text-[#10241C] rounded-xl cursor-pointer',
              },
              t.profile.resetCancel
            )
          )
        : el(
            'button',
            {
              type: 'button',
              onClick: () => {
                confirmReset = true;
                renderReset();
              },
              className:
                'min-h-[44px] px-4 py-2 text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 rounded-xl inline-flex items-center gap-2 transition-colors self-start sm:self-center shrink-0 cursor-pointer',
            },
            renderIcon('rotate-ccw', 'w-4 h-4'),
            el('span', null, t.profile.resetBtn)
          )
    );
  };

  renderReset();

  return el(
    'div',
    { className: 'space-y-8' },
    el(
      'div',
      { className: 'space-y-1.5' },
      el('h1', { className: 'text-2xl sm:text-3xl font-bold text-[#10241C] tracking-tight' }, t.profile.title),
      el('p', { className: 'text-sm sm:text-base text-[#4C6358]' }, t.profile.subtitle)
    ),
    el('section', { className: 'grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch' }, identityCard, settingsCard),
    statsSection,
    achievementsSection,
    resetSection
  );
}
