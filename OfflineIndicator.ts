import { onlineStatusMonitor } from '../services/pwaService';
import { Language } from '../types/bioquest';
import { el } from '../utils/dom';
import { renderIcon } from '../utils/icons';

export interface OfflineIndicatorController {
  element: HTMLElement;
  setLanguage: (lang: Language) => void;
  destroy: () => void;
}

export function createOfflineIndicator(initialLang: Language): OfflineIndicatorController {
  let currentLang = initialLang;
  let isOnline = onlineStatusMonitor.getStatus();

  const container = el('div', { className: 'contents' });

  const render = () => {
    container.replaceChildren();
    if (isOnline) return;

    container.appendChild(
      el(
        'div',
        {
          role: 'status',
          className:
            'fixed bottom-20 md:bottom-5 start-4 z-50 flex items-center gap-2 rounded-xl bg-[#10241C] text-white px-3.5 py-2 text-xs font-semibold shadow-lg border border-white/10',
        },
        renderIcon('wifi-off', 'w-4 h-4 text-[#DDF5E8] shrink-0'),
        el(
          'span',
          null,
          currentLang === 'fa'
            ? 'حالت آفلاین — داده‌های ذخیره‌شده فعال هستند'
            : 'Offline Mode — Cached lessons active'
        )
      )
    );
  };

  render();
  const unsubscribe = onlineStatusMonitor.subscribe((online) => {
    isOnline = online;
    render();
  });

  return {
    element: container,
    setLanguage: (lang: Language) => {
      if (currentLang === lang) return;
      currentLang = lang;
      render();
    },
    destroy: unsubscribe,
  };
}
