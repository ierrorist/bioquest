import { pwaInstallManager, PWAInstallState } from '../services/pwaService';
import { Language } from '../types/bioquest';
import { el } from '../utils/dom';
import { renderIcon } from '../utils/icons';

export function createPWAInstallButton(
  lang: Language,
  variant: 'compact' | 'card' = 'compact',
  registerCleanup?: (fn: () => void) => void
): HTMLElement {
  const container = el('div', { className: 'contents' });
  let showIOSGuide = false;

  const render = (state: PWAInstallState) => {
    container.replaceChildren();

    if (state.isInstalled) {
      return;
    }

    if (state.isInstallable) {
      const btn = el(
        'button',
        {
          type: 'button',
          onClick: () => {
            void pwaInstallManager.install();
          },
          className: `min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            variant === 'card'
              ? 'w-full px-4 py-2.5 text-sm bg-[#176B4D] hover:bg-[#12563D] text-white'
              : 'px-3.5 py-2 text-xs bg-[#DDF5E8] hover:bg-[#c8edd9] text-[#176B4D]'
          }`,
        },
        renderIcon('download', 'w-4 h-4 shrink-0'),
        el('span', null, lang === 'fa' ? 'نصب اپلیکیشن' : 'Install App')
      );
      container.appendChild(btn);
      return;
    }

    if (state.isIOS) {
      const btn = el(
        'button',
        {
          type: 'button',
          onClick: () => {
            showIOSGuide = true;
            render(pwaInstallManager.getState());
          },
          className: `min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            variant === 'card'
              ? 'w-full px-4 py-2.5 text-sm bg-[#DDF5E8] hover:bg-[#c8edd9] text-[#176B4D]'
              : 'px-3.5 py-2 text-xs bg-[#DDF5E8] hover:bg-[#c8edd9] text-[#176B4D]'
          }`,
        },
        renderIcon('share', 'w-4 h-4 shrink-0'),
        el('span', null, lang === 'fa' ? 'نصب در آیفون' : 'Install on iOS')
      );
      container.appendChild(btn);

      if (showIOSGuide) {
        const closeGuide = () => {
          showIOSGuide = false;
          render(pwaInstallManager.getState());
        };

        const modal = el(
          'div',
          {
            className:
              'fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4',
            role: 'dialog',
            ariaModal: 'true',
            ariaLabelledby: 'ios-install-title',
          },
          el(
            'div',
            {
              className:
                'w-full max-w-sm rounded-3xl bg-white border border-[#176B4D]/15 p-6 shadow-xl space-y-4',
            },
            el(
              'div',
              { className: 'flex items-center justify-between gap-3' },
              el(
                'h3',
                { id: 'ios-install-title', className: 'text-lg font-bold text-[#10241C]' },
                lang === 'fa'
                  ? 'نصب BioQuest در آیفون و آیپد'
                  : 'Install BioQuest on iPhone / iPad'
              ),
              el(
                'button',
                {
                  type: 'button',
                  onClick: closeGuide,
                  ariaLabel: lang === 'fa' ? 'بستن' : 'Close',
                  className:
                    'min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center text-[#4C6358] hover:bg-[#F7F8F3] cursor-pointer',
                },
                renderIcon('x', 'w-5 h-5')
              )
            ),
            el(
              'ol',
              { className: 'space-y-2 text-sm text-[#4C6358] leading-relaxed list-decimal list-inside' },
              el(
                'li',
                null,
                lang === 'fa'
                  ? 'در نوار پایین مرورگر سافاری دکمه اشتراک‌گذاری (Share) را بزنید.'
                  : 'Tap the Share button in the Safari toolbar.'
              ),
              el(
                'li',
                null,
                lang === 'fa'
                  ? 'به پایین بکشید و گزینه Add to Home Screen را انتخاب کنید.'
                  : 'Scroll down and tap Add to Home Screen.'
              )
            ),
            el(
              'button',
              {
                type: 'button',
                onClick: closeGuide,
                className:
                  'min-h-[44px] w-full rounded-xl bg-[#176B4D] hover:bg-[#12563D] text-white text-sm font-semibold transition-colors cursor-pointer',
              },
              lang === 'fa' ? 'متوجه شدم' : 'Got it'
            )
          )
        );
        container.appendChild(modal);
      }
    }
  };

  render(pwaInstallManager.getState());
  const unsubscribe = pwaInstallManager.subscribe(render);
  if (registerCleanup) {
    registerCleanup(unsubscribe);
  }

  return container;
}
