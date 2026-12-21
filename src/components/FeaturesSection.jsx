import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FEATURES } from '../data/swostroData';
import { QrCodeSvg } from './SwostroSvgs';
import { EASE_PREMIUM, FadeUp, SectionBadge } from './MotionPrimitives';

/**
 * Small, crisp, light-theme miniature UI graphics for each feature card.
 * Zero emojis, zero dark heavy slabs — pure white & soft mint with deep teal accents.
 */
function FeatureGraphic({ id }) {
  switch (id) {
    case 'qr-ordering':
      return (
        <div className="relative flex h-full w-full items-center justify-center gap-2 px-3">
          {/* Mini phone showing real food dish */}
          <div className="relative w-12 rounded-lg border border-[#CFE1DE] bg-white p-1 shadow-[0_6px_14px_-6px_rgba(21,89,109,0.2)]">
            <div className="mx-auto mb-1 h-0.5 w-4 rounded-full bg-[#D7E6E4]" />
            <img
              src="/images/momo.jpg"
              alt=""
              className="h-7 w-full rounded-[4px] object-cover"
            />
            <div className="mt-1 h-1.5 w-full rounded-full bg-[#15596D]" />
          </div>
          {/* Mini scan bracket card */}
          <div className="relative flex h-11 w-11 items-center justify-center rounded-lg border border-dashed border-[#8CC1C5] bg-white p-1">
            <QrCodeSvg className="h-full w-full" />
          </div>
        </div>
      );

    case 'pos-orders':
      return (
        <div className="relative flex h-full w-full items-center justify-center px-3">
          <div className="flex w-full max-w-[148px] items-stretch gap-1.5 rounded-lg border border-[#CFE1DE] bg-white p-1.5 shadow-[0_6px_14px_-6px_rgba(21,89,109,0.18)]">
            <div className="grid flex-1 grid-cols-2 gap-1">
              <img src="/images/momo.jpg" alt="" className="h-5 w-full rounded-[3px] object-cover" />
              <img src="/images/burger.jpg" alt="" className="h-5 w-full rounded-[3px] object-cover" />
              <img src="/images/pizza.jpg" alt="" className="h-5 w-full rounded-[3px] object-cover" />
              <div className="h-5 rounded-[3px] bg-[#E8F4F2]" />
            </div>
            <div className="flex w-10 flex-col justify-between rounded-[4px] bg-[#F3FAF9] p-1">
              <div className="space-y-1">
                <div className="h-1 w-full rounded-full bg-[#BFD9D6]" />
                <div className="h-1 w-3/4 rounded-full bg-[#D5E7E5]" />
              </div>
              <div className="h-2.5 w-full rounded-[3px] bg-[#15596D]" />
            </div>
          </div>
        </div>
      );

    case 'floor-map':
      return (
        <div className="relative flex h-full w-full items-center justify-center px-3">
          <div className="grid w-full max-w-[140px] grid-cols-3 gap-1.5 rounded-lg border border-[#CFE1DE] bg-white p-2 shadow-[0_6px_14px_-6px_rgba(21,89,109,0.16)]">
            <div className="flex h-6 items-center justify-center rounded-[5px] bg-[#15596D] text-[8px] font-bold text-white">
              T1
            </div>
            <div className="flex h-6 items-center justify-center rounded-[5px] border border-[#CFE1DE] bg-[#F7FBFA] text-[8px] font-semibold text-[#5B7377]">
              T2
            </div>
            <div className="flex h-6 items-center justify-center rounded-[5px] bg-[#DDF0ED] text-[8px] font-bold text-[#15596D]">
              T3
            </div>
            <div className="col-span-2 flex h-5 items-center justify-center rounded-[5px] bg-[#EAF5F4] text-[7.5px] font-bold text-[#15596D]">
              Cabin 1
            </div>
            <div className="flex h-5 items-center justify-center rounded-[5px] border border-[#CFE1DE] bg-[#F7FBFA] text-[7.5px] font-semibold text-[#5B7377]">
              T4
            </div>
          </div>
        </div>
      );

    case 'kds':
      return (
        <div className="relative flex h-full w-full items-center justify-center gap-1.5 px-3">
          {[
            { num: '#214', w: 'w-4/5', accent: 'bg-[#15596D]' },
            { num: '#215', w: 'w-2/5', accent: 'bg-[#56AAB0]' },
          ].map((tk) => (
            <div
              key={tk.num}
              className="w-[62px] rounded-lg border border-[#CFE1DE] bg-white p-1.5 shadow-[0_6px_14px_-6px_rgba(21,89,109,0.16)]"
            >
              <div className="flex items-center justify-between text-[7px] font-bold text-[#15596D]">
                <span>{tk.num}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#3DA697]" />
              </div>
              <div className="mt-1.5 space-y-1">
                <div className="h-1 w-full rounded-full bg-[#E3EFEF]" />
                <div className="h-1 w-3/4 rounded-full bg-[#E3EFEF]" />
              </div>
              <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#EAF5F4]">
                <div className={`h-full rounded-full ${tk.accent} ${tk.w}`} />
              </div>
            </div>
          ))}
        </div>
      );

    case 'inventory':
      return (
        <div className="relative flex h-full w-full items-center justify-center px-3">
          <div className="w-full max-w-[140px] space-y-1.5 rounded-lg border border-[#CFE1DE] bg-white p-2 shadow-[0_6px_14px_-6px_rgba(21,89,109,0.16)]">
            {[
              { w: 'w-[82%]', c: 'bg-[#15596D]' },
              { w: 'w-[58%]', c: 'bg-[#429BA5]' },
              { w: 'w-[28%]', c: 'bg-[#D98A36]' },
            ].map((bar, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <span className="h-2 w-2 shrink-0 rounded-[2px] bg-[#E3F1EF]" />
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#EEF6F5]">
                  <div className={`h-full rounded-full ${bar.c} ${bar.w}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'reports':
      return (
        <div className="relative flex h-full w-full items-center justify-center px-3">
          <div className="flex w-full max-w-[140px] flex-col rounded-lg border border-[#CFE1DE] bg-white p-2 shadow-[0_6px_14px_-6px_rgba(21,89,109,0.16)]">
            <div className="mb-1.5 flex items-center justify-between">
              <span className="h-1.5 w-8 rounded-full bg-[#CFE1DE]" />
              <span className="text-[7px] font-bold text-[#15596D]">+12%</span>
            </div>
            <div className="flex h-9 items-end gap-1">
              {[34, 52, 42, 68, 56, 86, 100].map((h, i) => (
                <span
                  key={i}
                  className={`flex-1 rounded-t-[2px] ${i >= 5 ? 'bg-[#15596D]' : 'bg-[#CAE2DF]'}`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      );

    case 'attendance':
      return (
        <div className="relative flex h-full w-full items-center justify-center px-3">
          <div className="w-full max-w-[140px] space-y-1.5 rounded-lg border border-[#CFE1DE] bg-white p-2 shadow-[0_6px_14px_-6px_rgba(21,89,109,0.16)]">
            {[
              { tone: 'bg-[#15596D]', status: 'bg-[#3DA697]' },
              { tone: 'bg-[#56AAB0]', status: 'bg-[#3DA697]' },
              { tone: 'bg-[#99C7C4]', status: 'bg-[#D9DEDE]' },
            ].map((row, i) => (
              <div key={i} className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className={`h-3 w-3 rounded-full ${row.tone}`} />
                  <span className="h-1.5 w-11 rounded-full bg-[#DFEBE9]" />
                </div>
                <span className={`h-1.5 w-4 rounded-full ${row.status}`} />
              </div>
            ))}
          </div>
        </div>
      );

    case 'loyalty':
      return (
        <div className="relative flex h-full w-full items-center justify-center px-3">
          <div className="relative flex w-full max-w-[138px] items-center justify-between rounded-lg border border-dashed border-[#7DB6BC] bg-white px-2.5 py-2 shadow-[0_6px_14px_-6px_rgba(21,89,109,0.18)]">
            <div>
              <p className="text-[9px] font-extrabold tracking-tight text-[#15596D]">
                10% OFF
              </p>
              <div className="mt-1 flex gap-0.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <span
                    key={n}
                    className={`h-1.5 w-1.5 rounded-full ${
                      n <= 4 ? 'bg-[#15596D]' : 'bg-[#DCEBE9]'
                    }`}
                  />
                ))}
              </div>
            </div>
            <span className="rounded bg-[#E9F5F3] px-1.5 py-0.5 text-[7px] font-bold text-[#15596D]">
              VIP
            </span>
          </div>
        </div>
      );

    case 'table-qr':
      return (
        <div className="relative flex h-full w-full flex-col items-center justify-center px-3">
          <div className="rounded-t-md border border-[#CFE1DE] bg-white p-1.5 shadow-[0_4px_12px_-6px_rgba(21,89,109,0.2)]">
            <QrCodeSvg className="h-9 w-9" />
          </div>
          {/* Minimal light oak wooden base */}
          <div className="h-2 w-14 rounded-[3px] bg-gradient-to-b from-[#DFC39F] to-[#C9A67D] shadow-xs" />
        </div>
      );

    case 'delivery':
      return (
        <div className="relative flex h-full w-full items-center justify-center gap-1.5 px-3">
          <div className="flex flex-col gap-1">
            <span className="rounded-md border border-[#CFE1DE] bg-white px-2 py-0.5 text-[7px] font-bold text-[#15596D] shadow-xs">
              FM #42
            </span>
            <span className="rounded-md border border-[#CFE1DE] bg-white px-2 py-0.5 text-[7px] font-bold text-[#15596D] shadow-xs">
              PF #18
            </span>
          </div>
          <svg viewBox="0 0 18 24" className="h-5 w-4 text-[#7DB6BC]" fill="none" aria-hidden="true">
            <path d="M1 5c6 0 6 7 14 7M1 19c6 0 6-7 14-7M12 9l3.5 3-3.5 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="rounded-lg bg-[#15596D] px-2.5 py-2 text-center shadow-xs">
            <p className="text-[7px] font-semibold text-white/75">Queue</p>
            <p className="num text-[9px] font-extrabold text-white">02</p>
          </div>
        </div>
      );

    default:
      return null;
  }
}

export default function FeaturesSection() {
  const [activeId, setActiveId] = useState(null);

  const toggle = (id) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="features" className="border-b border-line bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <FadeUp className="mx-auto max-w-xl text-center">
          <SectionBadge>Features</SectionBadge>
          <h2 className="mt-3 font-display text-[1.75rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink sm:text-[2.25rem]">
            Everything your restaurant needs
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
            Tap any feature to learn how it fits into your workflow.
          </p>
        </FadeUp>

        {/* Compact, light-themed graphic cards — items-start so clicking expands only that card cleanly */}
        <div className="mt-10 grid grid-cols-2 items-start gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
          {FEATURES.map((feat, idx) => {
            const isOpen = activeId === feat.id;
            return (
              <motion.article
                key={feat.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  layout: { duration: 0.28, ease: EASE_PREMIUM },
                  opacity: { duration: 0.4, delay: (idx % 5) * 0.035 },
                  y: { duration: 0.4, delay: (idx % 5) * 0.035, ease: EASE_PREMIUM },
                }}
                className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? 'border-teal/45 bg-white shadow-[0_14px_30px_-16px_rgba(21,89,109,0.28)]'
                    : 'border-line bg-white hover:border-teal/30 hover:shadow-[0_10px_24px_-16px_rgba(21,89,109,0.2)]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(feat.id)}
                  aria-expanded={isOpen}
                  className="group block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal"
                >
                  {/* Small Light-Theme Graphic Stage */}
                  <div className="relative h-[78px] w-full overflow-hidden border-b border-line/70 bg-gradient-to-br from-[#F3FAF9] via-[#F9FCFB] to-[#EAF5F3] transition-colors group-hover:from-[#ECF7F5] group-hover:to-[#E3F2EF] sm:h-[88px]">
                    <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]">
                      <FeatureGraphic id={feat.id} />
                    </div>
                  </div>

                  {/* Compact Title Row */}
                  <div className="flex items-center justify-between gap-2 px-3.5 py-3 sm:px-4">
                    <h3 className="font-display text-[0.84rem] font-bold leading-snug text-ink sm:text-[0.9rem]">
                      {feat.title}
                    </h3>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.2, ease: EASE_PREMIUM }}
                      aria-hidden="true"
                      className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-sm font-semibold transition-colors ${
                        isOpen
                          ? 'bg-teal text-white'
                          : 'bg-mint text-teal group-hover:bg-mint-soft'
                      }`}
                    >
                      +
                    </motion.span>
                  </div>
                </button>

                {/* Description revealed only after clicking */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: EASE_PREMIUM }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-line/60 px-3.5 pb-3.5 pt-2.5 text-[0.76rem] leading-relaxed text-ink-muted sm:px-4 sm:pb-4 sm:text-[0.8rem]">
                        {feat.desc}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
