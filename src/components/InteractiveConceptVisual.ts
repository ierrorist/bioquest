import { Language, VisualModelId } from '../types/bioquest';
import { el, svgEl } from '../utils/dom';

function toggleBtnClass(active: boolean): string {
  return `px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
    active ? 'bg-[#176B4D] text-white' : 'text-[#4C6358] hover:text-[#10241C]'
  }`;
}

export function createInteractiveConceptVisual(
  visualId: VisualModelId,
  lang: Language
): HTMLElement {
  let mode: 'a' | 'b' = 'a';
  let qFreq = 0.1;

  if (visualId === 'membrane-transport') {
    const wrapper = el('div', {
      className: 'rounded-2xl border border-[#176B4D]/15 bg-[#F7F8F3] p-4',
    });

    const renderMembrane = () => {
      const isCold = mode === 'a';
      const svg = svgEl('svg', {
        viewBox: '0 0 360 110',
        class: 'w-full h-28',
        'aria-hidden': 'true',
      });

      [30, 75, 120, 165, 210, 255, 300].forEach((x, idx) => {
        const g = svgEl(
          'g',
          { transform: `translate(${x}, 0)` },
          svgEl('circle', { cx: 14, cy: 24, r: 9, fill: '#176B4D' }),
          svgEl('path', {
            d: isCold ? 'M11 33 L11 54 M17 33 L21 44 L17 54' : 'M11 33 L9 54 M17 33 L19 54',
            stroke: '#176B4D',
            'stroke-width': '2.2',
            fill: 'none',
            'stroke-linecap': 'round',
          }),
          idx % 2 === 1
            ? svgEl('rect', {
                x: 27,
                y: 30,
                width: 8,
                height: 20,
                rx: 3,
                fill: '#059669',
                opacity: isCold ? 0.95 : 0.85,
              })
            : null,
          svgEl('circle', { cx: 14, cy: 86, r: 9, fill: '#176B4D', opacity: 0.85 }),
          svgEl('path', {
            d: 'M11 77 L11 58 M17 77 L17 58',
            stroke: '#176B4D',
            'stroke-width': '2.2',
            fill: 'none',
            'stroke-linecap': 'round',
            opacity: 0.85,
          })
        );
        svg.appendChild(g);
      });

      wrapper.replaceChildren(
        el(
          'div',
          { className: 'flex flex-wrap items-center justify-between gap-2 mb-3' },
          el(
            'span',
            { className: 'text-xs font-medium text-[#4C6358]' },
            lang === 'fa' ? 'مدل تعاملی سیالیت غشا' : 'Interactive Membrane Fluidity Model'
          ),
          el(
            'div',
            { className: 'flex items-center gap-1 p-1 bg-white rounded-lg border border-[#176B4D]/10' },
            el(
              'button',
              {
                type: 'button',
                onClick: () => {
                  mode = 'a';
                  renderMembrane();
                },
                className: toggleBtnClass(isCold),
              },
              lang === 'fa' ? 'دمای پایین (۴°C)' : 'Low Temp (4 °C)'
            ),
            el(
              'button',
              {
                type: 'button',
                onClick: () => {
                  mode = 'b';
                  renderMembrane();
                },
                className: toggleBtnClass(!isCold),
              },
              lang === 'fa' ? 'دمای بالا (۴۰°C)' : 'High Temp (40 °C)'
            )
          )
        ),
        svg,
        el(
          'p',
          { className: 'text-xs text-[#4C6358] mt-1' },
          isCold
            ? lang === 'fa'
              ? 'کلسترول و اسیدهای چرب سیس مانع فشرده‌شدن کریستالی و سفت‌شدن غشا می‌شوند.'
              : 'Cholesterol and cis-kinks prevent tight packing, preserving fluidity in cold conditions.'
            : lang === 'fa'
              ? 'حلقه‌های استروئیدی کلسترول حرکت جانبی فسفولیپیدها را مهار کرده و پایداری غشا را حفظ می‌کنند.'
              : 'Cholesterol steroid rings restrain excessive lateral motion, stabilizing the bilayer.'
        )
      );
    };

    renderMembrane();
    return wrapper;
  }

  if (visualId === 'atp-synthase') {
    const wrapper = el('div', {
      className: 'rounded-2xl border border-[#176B4D]/15 bg-[#F7F8F3] p-4',
    });

    const renderAtp = () => {
      const normal = mode === 'a';
      wrapper.replaceChildren(
        el(
          'div',
          { className: 'flex flex-wrap items-center justify-between gap-2 mb-3' },
          el(
            'span',
            { className: 'text-xs font-medium text-[#4C6358]' },
            lang === 'fa'
              ? 'شبیه‌ساز زنجیره تنفسی میتوکندری'
              : 'Mitochondrial Chemiosmosis Toggle'
          ),
          el(
            'div',
            { className: 'flex items-center gap-1 p-1 bg-white rounded-lg border border-[#176B4D]/10' },
            el(
              'button',
              {
                type: 'button',
                onClick: () => {
                  mode = 'a';
                  renderAtp();
                },
                className: toggleBtnClass(normal),
              },
              lang === 'fa' ? 'حالت جفت‌شده (عادی)' : 'Coupled (Normal)'
            ),
            el(
              'button',
              {
                type: 'button',
                onClick: () => {
                  mode = 'b';
                  renderAtp();
                },
                className: toggleBtnClass(!normal),
              },
              lang === 'fa' ? 'افزودن 2,4-DNP' : 'Add 2,4-DNP'
            )
          )
        ),
        el(
          'div',
          { className: 'grid grid-cols-3 gap-2 text-center py-2' },
          el(
            'div',
            { className: 'bg-white rounded-xl p-3 border border-[#176B4D]/10' },
            el(
              'div',
              { className: 'text-[11px] text-[#4C6358]' },
              lang === 'fa' ? 'شیب +H' : 'H+ Gradient'
            ),
            el(
              'div',
              { className: 'text-sm font-semibold text-[#10241C] mt-1 font-mono-tabular' },
              normal
                ? lang === 'fa'
                  ? 'بالا'
                  : 'High Δp'
                : lang === 'fa'
                  ? 'تخلیه‌شده'
                  : 'Collapsed'
            )
          ),
          el(
            'div',
            { className: 'bg-white rounded-xl p-3 border border-[#176B4D]/10' },
            el(
              'div',
              { className: 'text-[11px] text-[#4C6358]' },
              lang === 'fa' ? 'مصرف O2' : 'O2 Rate'
            ),
            el(
              'div',
              { className: 'text-sm font-semibold text-[#176B4D] mt-1 font-mono-tabular' },
              normal
                ? lang === 'fa'
                  ? 'متعادل'
                  : 'Baseline'
                : lang === 'fa'
                  ? 'بسیار بالا ▲'
                  : 'Elevated ▲'
            )
          ),
          el(
            'div',
            { className: 'bg-white rounded-xl p-3 border border-[#176B4D]/10' },
            el(
              'div',
              { className: 'text-[11px] text-[#4C6358]' },
              lang === 'fa' ? 'سنتز ATP' : 'ATP Yield'
            ),
            el(
              'div',
              { className: 'text-sm font-semibold text-[#10241C] mt-1 font-mono-tabular' },
              normal
                ? lang === 'fa'
                  ? 'فعال'
                  : 'Active'
                : lang === 'fa'
                  ? 'متوقف + گرما'
                  : 'Halted + Heat'
            )
          )
        )
      );
    };

    renderAtp();
    return wrapper;
  }

  if (visualId === 'hardy-weinberg') {
    const labelEl = el('label', {
      htmlFor: 'hw-slider',
      className: 'text-xs font-medium text-[#10241C]',
    });
    const pSpan = el('span', { className: 'text-xs font-mono-tabular text-[#176B4D]' });
    const p2Val = el('div', { className: 'text-sm font-semibold font-mono-tabular text-[#10241C]' });
    const twoPqVal = el('div', { className: 'text-sm font-semibold font-mono-tabular text-[#176B4D]' });
    const q2Val = el('div', { className: 'text-sm font-semibold font-mono-tabular text-[#10241C]' });

    const updateNumbers = () => {
      const p = Number((1 - qFreq).toFixed(2));
      labelEl.textContent =
        lang === 'fa'
          ? `فراوانی آلل مغلوب (q): ${qFreq.toFixed(2)}`
          : `Recessive Allele Frequency (q): ${qFreq.toFixed(2)}`;
      pSpan.textContent = `p = ${p.toFixed(2)}`;
      p2Val.textContent = `${(p * p * 100).toFixed(1)}%`;
      twoPqVal.textContent = `${(2 * p * qFreq * 100).toFixed(1)}%`;
      q2Val.textContent = `${(qFreq * qFreq * 100).toFixed(2)}%`;
    };

    const slider = el('input', {
      id: 'hw-slider',
      type: 'range',
      min: '0.02',
      max: '0.5',
      step: '0.02',
      value: String(qFreq),
      className: 'w-full accent-[#176B4D] cursor-pointer',
      onInput: (e) => {
        qFreq = parseFloat((e.target as HTMLInputElement).value);
        updateNumbers();
      },
    });

    updateNumbers();

    return el(
      'div',
      { className: 'rounded-2xl border border-[#176B4D]/15 bg-[#F7F8F3] p-4' },
      el('div', { className: 'flex items-center justify-between gap-3 mb-2' }, labelEl, pSpan),
      slider,
      el(
        'div',
        { className: 'grid grid-cols-3 gap-2 mt-3 text-center' },
        el(
          'div',
          { className: 'bg-white rounded-xl p-2.5 border border-[#176B4D]/10' },
          el('div', { className: 'text-[11px] text-[#4C6358]' }, 'p² (AA)'),
          p2Val
        ),
        el(
          'div',
          { className: 'bg-[#DDF5E8] rounded-xl p-2.5 border border-[#176B4D]/20' },
          el('div', { className: 'text-[11px] text-[#176B4D] font-medium' }, '2pq (Aa)'),
          twoPqVal
        ),
        el(
          'div',
          { className: 'bg-white rounded-xl p-2.5 border border-[#176B4D]/10' },
          el('div', { className: 'text-[11px] text-[#4C6358]' }, 'q² (aa)'),
          q2Val
        )
      )
    );
  }

  if (visualId === 'bohr-effect') {
    const wrapper = el('div', {
      className: 'rounded-2xl border border-[#176B4D]/15 bg-[#F7F8F3] p-4',
    });

    const renderBohr = () => {
      const isSprint = mode === 'b';
      const svg = svgEl(
        'svg',
        { viewBox: '0 0 320 120', class: 'w-full h-28' },
        svgEl('line', { x1: 36, y1: 100, x2: 296, y2: 100, stroke: '#4C6358', 'stroke-width': 1.2 }),
        svgEl('line', { x1: 36, y1: 12, x2: 36, y2: 100, stroke: '#4C6358', 'stroke-width': 1.2 }),
        svgEl('path', {
          d: 'M36 100 C 65 95, 85 45, 130 25 C 185 16, 240 15, 290 14',
          fill: 'none',
          stroke: '#176B4D',
          'stroke-width': isSprint ? 1.8 : 3,
          'stroke-dasharray': isSprint ? '4 4' : undefined,
          opacity: isSprint ? 0.45 : 1,
        }),
        svgEl('path', {
          d: 'M36 100 C 80 97, 115 62, 165 34 C 215 19, 255 16, 290 15',
          fill: 'none',
          stroke: '#B45309',
          'stroke-width': isSprint ? 3 : 1.5,
          opacity: isSprint ? 1 : 0.25,
        }),
        svgEl('text', { x: 160, y: 114, 'text-anchor': 'middle', 'font-size': 9, fill: '#4C6358' }, 'pO2 (mmHg)'),
        svgEl(
          'text',
          {
            x: 16,
            y: 58,
            'text-anchor': 'middle',
            'font-size': 9,
            fill: '#4C6358',
            transform: 'rotate(-90 16 58)',
          },
          '% HbO2'
        )
      );

      wrapper.replaceChildren(
        el(
          'div',
          { className: 'flex flex-wrap items-center justify-between gap-2 mb-3' },
          el(
            'span',
            { className: 'text-xs font-medium text-[#4C6358]' },
            lang === 'fa' ? 'منحنی اشباع هموگلوبین' : 'O2 Dissociation Curve Shift'
          ),
          el(
            'div',
            { className: 'flex items-center gap-1 p-1 bg-white rounded-lg border border-[#176B4D]/10' },
            el(
              'button',
              {
                type: 'button',
                onClick: () => {
                  mode = 'a';
                  renderBohr();
                },
                className: toggleBtnClass(!isSprint),
              },
              lang === 'fa' ? 'استراحت (pH 7.4)' : 'Rest (pH 7.4)'
            ),
            el(
              'button',
              {
                type: 'button',
                onClick: () => {
                  mode = 'b';
                  renderBohr();
                },
                className: toggleBtnClass(isSprint),
              },
              lang === 'fa' ? 'ورزش شدید (pH 7.2)' : 'Sprint (pH 7.2)'
            )
          )
        ),
        svg,
        el(
          'p',
          { className: 'text-xs text-[#4C6358]' },
          isSprint
            ? lang === 'fa'
              ? 'کاهش pH و افزایش CO2 منحنی را به راست منتقل کرده و P50 را بالا می‌برد تا اکسیژن بیشتری در ماهیچه آزاد شود.'
              : 'Rightward Bohr shift raises P50, unloading extra oxygen directly to metabolically active tissue.'
            : lang === 'fa'
              ? 'در pH طبیعی ۷٫۴، هموگلوبین در شش‌ها به سرعت اشباع می‌شود (منحنی پیوسته سبز).'
              : 'At resting pH 7.4, hemoglobin loads oxygen efficiently in alveolar capillaries.'
        )
      );
    };

    renderBohr();
    return wrapper;
  }

  if (visualId === 'xylem-phloem') {
    const wrapper = el('div', {
      className: 'rounded-2xl border border-[#176B4D]/15 bg-[#F7F8F3] p-4',
    });

    const renderXylem = () => {
      const isOpen = mode === 'a';
      wrapper.replaceChildren(
        el(
          'div',
          { className: 'flex flex-wrap items-center justify-between gap-2 mb-3' },
          el(
            'span',
            { className: 'text-xs font-medium text-[#4C6358]' },
            lang === 'fa' ? 'تنظیم روزنه و تورژسانس' : 'Guard Cell Turgor State'
          ),
          el(
            'div',
            { className: 'flex items-center gap-1 p-1 bg-white rounded-lg border border-[#176B4D]/10' },
            el(
              'button',
              {
                type: 'button',
                onClick: () => {
                  mode = 'a';
                  renderXylem();
                },
                className: toggleBtnClass(isOpen),
              },
              lang === 'fa' ? 'نور آبی (روزنه باز)' : 'Blue Light (Open)'
            ),
            el(
              'button',
              {
                type: 'button',
                onClick: () => {
                  mode = 'b';
                  renderXylem();
                },
                className: toggleBtnClass(!isOpen),
              },
              lang === 'fa' ? 'خشکی / ABA (بسته)' : 'Drought / ABA (Closed)'
            )
          )
        ),
        el(
          'div',
          { className: 'grid grid-cols-2 gap-2 text-xs' },
          el(
            'div',
            { className: 'bg-white rounded-xl p-3 border border-[#176B4D]/10' },
            el('div', { className: 'text-[#4C6358]' }, lang === 'fa' ? 'غشای یاخته نگهبان' : 'Ion Flux'),
            el(
              'div',
              { className: 'font-semibold text-[#176B4D] mt-1' },
              isOpen
                ? lang === 'fa'
                  ? 'ورود +K و -Cl و آب'
                  : 'K+, Cl-, H2O Influx'
                : lang === 'fa'
                  ? 'خروج +K و آب'
                  : 'K+, Cl-, H2O Efflux'
            )
          ),
          el(
            'div',
            { className: 'bg-white rounded-xl p-3 border border-[#176B4D]/10' },
            el('div', { className: 'text-[#4C6358]' }, lang === 'fa' ? 'فشار آوند چوبی' : 'Transpiration Pull'),
            el(
              'div',
              { className: 'font-semibold text-[#10241C] mt-1' },
              isOpen
                ? lang === 'fa'
                  ? 'تعرق فعال (Ψp منفی)'
                  : 'Active Negative Tension'
                : lang === 'fa'
                  ? 'حفظ آب برگ'
                  : 'Water Conserved'
            )
          )
        )
      );
    };

    renderXylem();
    return wrapper;
  }

  if (visualId === 'michaelis-menten') {
    const wrapper = el('div', {
      className: 'rounded-2xl border border-[#176B4D]/15 bg-[#F7F8F3] p-4',
    });

    const renderMM = () => {
      const isComp = mode === 'a';
      wrapper.replaceChildren(
        el(
          'div',
          { className: 'flex flex-wrap items-center justify-between gap-2 mb-3' },
          el(
            'span',
            { className: 'text-xs font-medium text-[#4C6358]' },
            lang === 'fa' ? 'منحنی سینتیک میکائلیس-منتن' : 'Michaelis-Menten Inhibitor Effect'
          ),
          el(
            'div',
            { className: 'flex items-center gap-1 p-1 bg-white rounded-lg border border-[#176B4D]/10' },
            el(
              'button',
              {
                type: 'button',
                onClick: () => {
                  mode = 'a';
                  renderMM();
                },
                className: toggleBtnClass(isComp),
              },
              lang === 'fa' ? 'مهار رقابتی' : 'Competitive'
            ),
            el(
              'button',
              {
                type: 'button',
                onClick: () => {
                  mode = 'b';
                  renderMM();
                },
                className: toggleBtnClass(!isComp),
              },
              lang === 'fa' ? 'مهار غیررقابتی' : 'Non-Competitive'
            )
          )
        ),
        el(
          'div',
          { className: 'grid grid-cols-2 gap-2 text-xs' },
          el(
            'div',
            { className: 'bg-white rounded-xl p-3 border border-[#176B4D]/10' },
            el('div', { className: 'text-[#4C6358]' }, 'Vmax'),
            el(
              'div',
              { className: 'font-semibold text-[#176B4D] mt-1 font-mono-tabular' },
              isComp
                ? lang === 'fa'
                  ? 'ثابت (بدون تغییر)'
                  : 'Unchanged'
                : lang === 'fa'
                  ? 'کاهش می‌یابد ▼'
                  : 'Decreases ▼'
            )
          ),
          el(
            'div',
            { className: 'bg-white rounded-xl p-3 border border-[#176B4D]/10' },
            el('div', { className: 'text-[#4C6358]' }, `Km ${lang === 'fa' ? 'ظاهری' : '(Apparent)'}`),
            el(
              'div',
              { className: 'font-semibold text-[#10241C] mt-1 font-mono-tabular' },
              isComp
                ? lang === 'fa'
                  ? 'افزایش می‌یابد ▲'
                  : 'Increases ▲'
                : lang === 'fa'
                  ? 'ثابت (بدون تغییر)'
                  : 'Unchanged'
            )
          )
        )
      );
    };

    renderMM();
    return wrapper;
  }

  if (visualId === 'pedigree-pcr') {
    const wrapper = el('div', {
      className: 'rounded-2xl border border-[#176B4D]/15 bg-[#F7F8F3] p-4',
    });

    const renderPedigree = () => {
      const isCarrier = mode === 'a';
      wrapper.replaceChildren(
        el(
          'div',
          { className: 'flex flex-wrap items-center justify-between gap-2 mb-3' },
          el(
            'span',
            { className: 'text-xs font-medium text-[#4C6358]' },
            lang === 'fa'
              ? 'احتمال شرطی در شجره‌نامه اتوزومی مغلوب'
              : 'Autosomal Recessive Conditional Odds'
          ),
          el(
            'div',
            { className: 'flex items-center gap-1 p-1 bg-white rounded-lg border border-[#176B4D]/10' },
            el(
              'button',
              {
                type: 'button',
                onClick: () => {
                  mode = 'a';
                  renderPedigree();
                },
                className: toggleBtnClass(isCarrier),
              },
              lang === 'fa' ? 'فرزند سالم (Aa × Aa)' : 'Healthy Sibling (Aa × Aa)'
            ),
            el(
              'button',
              {
                type: 'button',
                onClick: () => {
                  mode = 'b';
                  renderPedigree();
                },
                className: toggleBtnClass(!isCarrier),
              },
              lang === 'fa' ? 'پیش از تولد (نامعلوم)' : 'Unborn Fetus'
            )
          )
        ),
        el(
          'div',
          { className: 'grid grid-cols-3 gap-2 text-center text-xs' },
          el(
            'div',
            { className: 'bg-white rounded-xl p-2.5 border border-[#176B4D]/10' },
            el('div', { className: 'text-[#4C6358]' }, 'AA'),
            el(
              'div',
              { className: 'font-semibold font-mono-tabular text-[#10241C] mt-1' },
              isCarrier ? '1/3' : '1/4'
            )
          ),
          el(
            'div',
            { className: 'bg-[#DDF5E8] rounded-xl p-2.5 border border-[#176B4D]/20' },
            el(
              'div',
              { className: 'text-[#176B4D] font-medium' },
              `Aa (${lang === 'fa' ? 'ناقل' : 'Carrier'})`
            ),
            el(
              'div',
              { className: 'font-semibold font-mono-tabular text-[#176B4D] mt-1' },
              isCarrier ? '2/3' : '2/4'
            )
          ),
          el(
            'div',
            { className: 'bg-white rounded-xl p-2.5 border border-[#176B4D]/10' },
            el('div', { className: 'text-[#4C6358]' }, 'aa'),
            el(
              'div',
              { className: 'font-semibold font-mono-tabular text-[#10241C] mt-1' },
              isCarrier ? '0 (excluded)' : '1/4'
            )
          )
        )
      );
    };

    renderPedigree();
    return wrapper;
  }

  if (visualId === 'phylogeny-cladogram') {
    const wrapper = el('div', {
      className: 'rounded-2xl border border-[#176B4D]/15 bg-[#F7F8F3] p-4',
    });

    const renderPhylogeny = () => {
      const isMono = mode === 'a';
      wrapper.replaceChildren(
        el(
          'div',
          { className: 'flex flex-wrap items-center justify-between gap-2 mb-3' },
          el(
            'span',
            { className: 'text-xs font-medium text-[#4C6358]' },
            lang === 'fa' ? 'مقایسه گروه‌های تاکسونومیک' : 'Clade Classification Comparison'
          ),
          el(
            'div',
            { className: 'flex items-center gap-1 p-1 bg-white rounded-lg border border-[#176B4D]/10' },
            el(
              'button',
              {
                type: 'button',
                onClick: () => {
                  mode = 'a';
                  renderPhylogeny();
                },
                className: toggleBtnClass(isMono),
              },
              lang === 'fa' ? 'تک‌تبار (Monophyletic)' : 'Monophyletic'
            ),
            el(
              'button',
              {
                type: 'button',
                onClick: () => {
                  mode = 'b';
                  renderPhylogeny();
                },
                className: toggleBtnClass(!isMono),
              },
              lang === 'fa' ? 'پیراتبار (Paraphyletic)' : 'Paraphyletic'
            )
          )
        ),
        el(
          'p',
          {
            className:
              'text-xs text-[#10241C] bg-white rounded-xl p-3 border border-[#176B4D]/10 leading-relaxed',
          },
          isMono
            ? lang === 'fa'
              ? 'شامل جد مشترک و تمام نوادگان آن (مثلاً خزندگان به همراه پرندگان در کلاد Sauropsida).'
              : 'Includes the common ancestor plus ALL descendants (e.g., Reptilia + Birds = Sauropsida clade).'
            : lang === 'fa'
              ? 'شامل جد مشترک اما بدون یکی از شاخه‌های نواده (مثلاً خزندگان سنتی بدون پرندگان).'
              : 'Includes the common ancestor but omits one descendant lineage (e.g., traditional Reptiles excluding Birds).'
        )
      );
    };

    renderPhylogeny();
    return wrapper;
  }

  // Fallback compact formula visual for dna-transcription & trophic-pyramid
  return el(
    'div',
    { className: 'rounded-2xl border border-[#176B4D]/15 bg-[#DDF5E8]/45 p-4 text-xs text-[#10241C]' },
    visualId === 'dna-transcription'
      ? el(
          'div',
          { className: 'space-y-1.5 font-mono-tabular' },
          el(
            'div',
            { className: 'text-[#4C6358]' },
            lang === 'fa' ? 'رشته رمزگذار (غیرالگو):' : 'Coding Strand (Non-template):'
          ),
          el('div', { className: 'text-[#10241C] font-medium' }, '5′ — A T G  C A T  G G C — 3′'),
          el(
            'div',
            { className: 'text-[#176B4D] font-semibold' },
            '5′ — A U G  C A U  G G C — 3′  (mRNA)'
          ),
          el(
            'div',
            { className: 'text-[#4C6358]' },
            `3′ — T A C  G T A  C C G — 5′  (${lang === 'fa' ? 'الگو' : 'Template'})`
          )
        )
      : el(
          'div',
          { className: 'space-y-2' },
          el(
            'div',
            { className: 'flex items-center justify-between bg-white/80 rounded-lg px-3 py-2' },
            el(
              'span',
              null,
              lang === 'fa' ? 'شکارچیان عالی (سطح ۴)' : 'Tertiary Consumers'
            ),
            el('span', { className: 'font-mono-tabular font-semibold text-[#176B4D]' }, '10 kcal')
          ),
          el(
            'div',
            { className: 'flex items-center justify-between bg-white/80 rounded-lg px-3 py-2' },
            el('span', null, lang === 'fa' ? 'گیاه‌خواران (سطح ۲)' : 'Primary Consumers'),
            el('span', { className: 'font-mono-tabular font-semibold text-[#176B4D]' }, '1,000 kcal')
          ),
          el(
            'div',
            {
              className:
                'flex items-center justify-between bg-white rounded-lg px-3 py-2 border border-[#176B4D]/15',
            },
            el(
              'span',
              null,
              lang === 'fa' ? 'تولیدکنندگان اولیه (NPP)' : 'Primary Producers (NPP)'
            ),
            el(
              'span',
              { className: 'font-mono-tabular font-semibold text-[#176B4D]' },
              '10,000 kcal'
            )
          )
        )
  );
}
