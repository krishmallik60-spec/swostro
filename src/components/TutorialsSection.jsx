import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TUTORIALS } from '../data/swostroData';
import { ArrowRightIcon, PlayIcon } from './SwostroSvgs';
import { EASE_PREMIUM, FadeUp, SectionBadge } from './MotionPrimitives';

const THUMB_META = {
  dashboard: { image: '/images/qr-table.jpg', label: 'Setup Guide' },
  orders: { image: '/images/burger.jpg', label: 'POS & Orders' },
  menu: { image: '/images/momo.jpg', label: 'Menu & Stock' },
  qr: { image: '/images/pizza.jpg', label: 'QR Ordering' },
};

const GUIDE_STEPS = {
  dashboard: ['Add your restaurant and branch details.', 'Set up tables and staff roles.', 'Review your workspace before taking orders.'],
  orders: ['Open POS & Orders and select a table.', 'Add dishes and send the ticket to the kitchen.', 'Review the order before closing the bill.'],
  menu: ['Create menu categories and add dishes.', 'Set prices and link ingredients to recipes.', 'Review stock levels as orders are completed.'],
  qr: ['Select a table and generate its QR stand.', 'Place the code where guests can scan it.', 'Follow incoming orders on the kitchen display.'],
};

function PhotoTutorialThumb({ variant, duration, compact = false }) {
  const meta = THUMB_META[variant] || THUMB_META.dashboard;
  return (
    <div
      className={`relative w-full overflow-hidden bg-[#103844] ${
        compact ? 'aspect-[16/9]' : 'aspect-[16/10]'
      }`}
    >
      <img
        src={meta.image}
        alt={meta.label}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#08222B]/80 via-[#0C3542]/30 to-[#0C3542]/15" />

      {/* Center Frosted Play Button */}
      <span className="absolute inset-0 m-auto grid h-11 w-11 place-items-center rounded-full border border-white/50 bg-white/25 text-white backdrop-blur-md transition duration-200 group-hover:scale-110 group-hover:bg-white group-hover:text-teal">
        <PlayIcon className="ml-0.5 h-4 w-4" />
      </span>

      {/* Tag & Duration Pills */}
      <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md">
        {meta.label}
      </span>
      <span className="num absolute bottom-3 right-3 rounded-full bg-ink/75 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
        {duration}
      </span>
    </div>
  );
}

export default function TutorialsSection() {
  const [active, setActive] = useState(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      triggerRef.current?.focus();
    };
  }, [active]);

  return (
    <section id="tutorials" className="border-b border-line bg-white site-section">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <FadeUp className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <SectionBadge>Tutorials</SectionBadge>
            <h2 className="section-title mt-3">
              Product tutorials
            </h2>
            <p className="mt-1.5 text-sm text-ink-muted">
              Short walkthroughs to help your team get started fast.
            </p>
          </div>
          <span className="text-xs font-medium text-ink-subtle sm:hidden">
            Swipe to browse →
          </span>
        </FadeUp>

        {/* Responsive: peek horizontal carousel on mobile, 2x2 on tablet, 4-across on desktop */}
        <div className="no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {TUTORIALS.map((tut, idx) => (
            <motion.button
              key={tut.id}
              type="button"
              onClick={(event) => {
                triggerRef.current = event.currentTarget;
                setActive(tut);
              }}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: idx * 0.04, ease: EASE_PREMIUM }}
              className="group flex w-[82vw] max-w-[310px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-line bg-white text-left transition duration-200 hover:-translate-y-0.5 hover:border-teal/40 hover:shadow-card sm:w-auto sm:max-w-none"
            >
              <PhotoTutorialThumb variant={tut.variant} duration={tut.duration} />

              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  <h3 className="font-display text-[0.96rem] font-bold leading-snug text-ink">
                    {tut.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted line-clamp-2">
                    {tut.desc}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-teal">
                  View guide
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Clean Preview Modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/55 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-white shadow-2xl"
            >
              <div className="group">
                <PhotoTutorialThumb variant={active.variant} duration={active.duration} compact />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-mint px-3 py-0.5 text-[11px] font-semibold text-teal">
                    {active.tag} · {active.duration}
                  </span>
                  <button
                    type="button"
                    autoFocus
                    onClick={() => setActive(null)}
                    className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-ink hover:bg-mint"
                  >
                    Close
                  </button>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-ink">{active.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{active.desc}</p>
                <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ink">
                  {(GUIDE_STEPS[active.variant] || []).map((step) => <li key={step}>{step}</li>)}
                </ol>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
