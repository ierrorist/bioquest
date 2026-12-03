import { TRANSLATIONS } from '../data/translations';
import { Language, TabId } from '../types/bioquest';
import { el } from '../utils/dom';
import { IconName, renderIcon } from '../utils/icons';

interface TopNavOptions {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  onLaunchDailyQuiz: () => void;
  lang: Language;
  onToggleLanguage: () => void;
}

export function createTopNav({
  activeTab,
  onSelectTab,
  onLaunchDailyQuiz,
  lang,
  onToggleLanguage,
}: TopNavOptions): DocumentFragment {
  const t = TRANSLATIONS[lang];
  const fragment = document.createDocumentFragment();

  const navItems: { id: TabId; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'courses', label: t.nav.courses },
    { id: 'leaderboard', label: t.nav.leaderboard },
    { id: 'profile', label: t.nav.profile },
  ];

  const desktopHeader = el(
    'header',
    { className: 'hidden md:block bg-white border-b border-[#176B4D]/12' },
    el(
      'div',
      { className: 'max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8' },
      el(
        'button',
        {
          type: 'button',
          onClick: () => onSelectTab('home'),
          className:
            'text-xl font-bold tracking-tight text-[#176B4D] font-display whitespace-nowrap shrink-0 cursor-pointer',
        },
        t.appName
      ),
      el(
        'nav',
        { className: 'flex items-center gap-7 text-sm font-medium', ariaLabel: 'Primary' },
        navItems.map((item) => {
          const isActive = activeTab === item.id;
          return el(
            'button',
            {
              type: 'button',
              onClick: () => onSelectTab(item.id),
              className: `py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                isActive
                  ? 'text-[#176B4D] border-[#176B4D]'
                  : 'text-[#4C6358] border-transparent hover:text-[#10241C]'
              }`,
            },
            item.label
          );
        })
      ),
      el(
        'div',
        { className: 'shrink-0' },
        el(
          'button',
          {
            type: 'button',
            onClick: onLaunchDailyQuiz,
            className:
              'px-4 py-2 text-sm font-semibold text-white bg-[#176B4D] hover:bg-[#12563D] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer',
          },
          t.nav.dailyQuiz
        )
      )
    )
  );

  const mobileHeader = el(
    'header',
    { className: 'md:hidden bg-white border-b border-[#176B4D]/12' },
    el(
      'div',
      { className: 'px-4 h-14 flex items-center justify-between gap-4' },
      el(
        'button',
        {
          type: 'button',
          onClick: () => onSelectTab('home'),
          className:
            'text-lg font-bold tracking-tight text-[#176B4D] font-display whitespace-nowrap shrink-0',
        },
        t.appName
      ),
      el(
        'button',
        {
          type: 'button',
          onClick: onToggleLanguage,
          className:
            'min-h-[44px] px-3 text-xs font-semibold text-[#176B4D] bg-[#DDF5E8] rounded-xl whitespace-nowrap shrink-0',
        },
        lang === 'en' ? 'فارسی' : 'English'
      )
    )
  );

  fragment.appendChild(desktopHeader);
  fragment.appendChild(mobileHeader);
  return fragment;
}

export function createMobileBottomNav({
  activeTab,
  onSelectTab,
  lang,
}: Pick<TopNavOptions, 'activeTab' | 'onSelectTab' | 'lang'>): HTMLElement {
  const t = TRANSLATIONS[lang];

  const items: { id: TabId; label: string; icon: IconName }[] = [
    { id: 'home', label: t.nav.home, icon: 'compass' },
    { id: 'courses', label: t.nav.courses, icon: 'book-open' },
    { id: 'leaderboard', label: t.nav.leaderboard, icon: 'trophy' },
    { id: 'profile', label: t.nav.profile, icon: 'user' },
  ];

  return el(
    'nav',
    {
      ariaLabel: 'Mobile Navigation',
      className:
        'md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#176B4D]/12 pb-safe',
    },
    el(
      'div',
      { className: 'grid grid-cols-4 h-16' },
      items.map(({ id, label, icon }) => {
        const isActive = activeTab === id;
        return el(
          'button',
          {
            type: 'button',
            onClick: () => onSelectTab(id),
            className: `min-h-[44px] flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
              isActive ? 'text-[#176B4D]' : 'text-[#4C6358] hover:text-[#10241C]'
            }`,
          },
          renderIcon(icon, 'w-5 h-5', isActive ? 2.4 : 1.8),
          el(
            'span',
            { className: 'text-[11px] font-medium leading-none truncate max-w-[76px]' },
            label
          )
        );
      })
    )
  );
}
