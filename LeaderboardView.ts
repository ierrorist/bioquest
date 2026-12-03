import { DEMO_LEARNERS } from '../data/leaderboard';
import { TRANSLATIONS } from '../data/translations';
import { UserProgress } from '../types/bioquest';
import { el } from '../utils/dom';
import { renderIcon } from '../utils/icons';

export interface LeaderboardViewOptions {
  progress: UserProgress;
  accuracy: number;
  dailyXpEarned: number;
}

type PeriodTab = 'weekly' | 'all-time';

export function createLeaderboardView({
  progress,
  accuracy,
  dailyXpEarned,
}: LeaderboardViewOptions): HTMLElement {
  let period: PeriodTab = 'all-time';
  const lang = progress.language;
  const t = TRANSLATIONS[lang];

  const container = el('div', { className: 'space-y-6' });

  const render = () => {
    const userWeeklyXp = Math.max(dailyXpEarned, Math.min(progress.xp, dailyXpEarned + 30));

    const combinedEntries = [
      ...DEMO_LEARNERS.map((d) => ({
        id: d.id,
        displayName: d.name[lang],
        track: d.track[lang],
        xp: period === 'weekly' ? d.weeklyXp : d.totalXp,
        streak: d.streakDays,
        accuracy: d.accuracy,
        isCurrentUser: false,
        isDemo: true,
      })),
      {
        id: 'current-user',
        displayName: progress.learnerName,
        track: progress.olympiadTrack,
        xp: period === 'weekly' ? userWeeklyXp : progress.xp,
        streak: progress.streakDays,
        accuracy,
        isCurrentUser: true,
        isDemo: false,
      },
    ].sort((a, b) => b.xp - a.xp);

    const userRank = combinedEntries.findIndex((e) => e.isCurrentUser) + 1;

    const header = el(
      'div',
      { className: 'flex flex-col md:flex-row md:items-end justify-between gap-4' },
      el(
        'div',
        { className: 'space-y-1.5' },
        el(
          'h1',
          { className: 'text-2xl sm:text-3xl font-bold text-[#10241C] tracking-tight' },
          t.leaderboard.title
        ),
        el('p', { className: 'text-sm sm:text-base text-[#4C6358]' }, t.leaderboard.subtitle)
      ),
      el(
        'div',
        {
          className:
            'flex items-center gap-1 p-1 bg-white rounded-xl border border-[#176B4D]/12 self-start md:self-auto',
        },
        el(
          'button',
          {
            type: 'button',
            onClick: () => {
              period = 'weekly';
              render();
            },
            className: `min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              period === 'weekly'
                ? 'bg-[#176B4D] text-white'
                : 'text-[#4C6358] hover:text-[#10241C]'
            }`,
          },
          t.leaderboard.weeklyTab
        ),
        el(
          'button',
          {
            type: 'button',
            onClick: () => {
              period = 'all-time';
              render();
            },
            className: `min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              period === 'all-time'
                ? 'bg-[#176B4D] text-white'
                : 'text-[#4C6358] hover:text-[#10241C]'
            }`,
          },
          t.leaderboard.allTimeTab
        )
      )
    );

    const noticeAndStanding = el(
      'div',
      { className: 'grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch' },
      el(
        'div',
        {
          className:
            'lg:col-span-8 bg-[#DDF5E8]/55 rounded-2xl border border-[#176B4D]/15 p-4 flex items-start gap-3',
        },
        renderIcon('info', 'w-5 h-5 text-[#176B4D] shrink-0 mt-0.5'),
        el('p', { className: 'text-sm text-[#10241C] leading-relaxed' }, t.leaderboard.demoBanner)
      ),
      el(
        'div',
        {
          className:
            'lg:col-span-4 bg-white rounded-2xl border border-[#176B4D]/12 p-4 flex items-center justify-between gap-4',
        },
        el(
          'div',
          null,
          el('div', { className: 'text-xs text-[#4C6358]' }, t.leaderboard.yourStanding),
          el(
            'div',
            { className: 'text-lg font-bold text-[#176B4D] font-mono-tabular mt-0.5' },
            `#${userRank} · ${period === 'weekly' ? userWeeklyXp : progress.xp} XP`
          )
        ),
        renderIcon('trophy', 'w-7 h-7 text-[#176B4D] shrink-0')
      )
    );

    const table = el(
      'div',
      { className: 'bg-white rounded-2xl border border-[#176B4D]/12 overflow-hidden' },
      el(
        'div',
        {
          className:
            'hidden sm:grid grid-cols-12 px-5 py-3 bg-[#F7F8F3] border-b border-[#176B4D]/10 text-xs font-semibold text-[#4C6358]',
        },
        el('div', { className: 'col-span-1' }, t.leaderboard.rankCol),
        el('div', { className: 'col-span-5' }, t.leaderboard.learnerCol),
        el('div', { className: 'col-span-2 text-end' }, t.leaderboard.streakCol),
        el('div', { className: 'col-span-2 text-end' }, t.leaderboard.accuracyCol),
        el('div', { className: 'col-span-2 text-end' }, t.leaderboard.xpCol)
      ),
      el(
        'div',
        { className: 'divide-y divide-[#176B4D]/10' },
        combinedEntries.map((entry, idx) => {
          const rank = idx + 1;
          return el(
            'div',
            {
              className: `px-4 sm:px-5 py-4 grid grid-cols-12 items-center gap-2 ${
                entry.isCurrentUser ? 'bg-[#DDF5E8]/55' : ''
              }`,
            },
            el(
              'div',
              { className: 'col-span-2 sm:col-span-1 font-mono-tabular font-bold text-sm text-[#176B4D]' },
              `#${rank}`
            ),
            el(
              'div',
              { className: 'col-span-6 sm:col-span-5 min-w-0' },
              el(
                'div',
                { className: 'font-semibold text-sm text-[#10241C] truncate' },
                `${entry.displayName} `,
                entry.isCurrentUser
                  ? el('span', { className: 'text-xs font-bold text-[#176B4D]' }, `(${t.leaderboard.youLabel})`)
                  : null
              ),
              el(
                'div',
                { className: 'text-xs text-[#4C6358] truncate' },
                `${entry.track}${entry.isDemo ? ` · ${t.leaderboard.demoTag}` : ''}`
              )
            ),
            el(
              'div',
              { className: 'hidden sm:block sm:col-span-2 text-end text-sm font-mono-tabular text-[#4C6358]' },
              `${entry.streak} ${t.home.daysUnit}`
            ),
            el(
              'div',
              { className: 'hidden sm:block sm:col-span-2 text-end text-sm font-mono-tabular text-[#4C6358]' },
              `${entry.accuracy}%`
            ),
            el(
              'div',
              { className: 'col-span-4 sm:col-span-2 text-end font-mono-tabular font-bold text-sm text-[#176B4D]' },
              `${entry.xp} XP`
            )
          );
        })
      )
    );

    container.replaceChildren(header, noticeAndStanding, table);
  };

  render();
  return container;
}
