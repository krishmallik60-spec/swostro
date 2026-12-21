import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FAQS } from '../data/swostroData';
import { ArrowRightIcon } from './SwostroSvgs';
import { EASE_PREMIUM, FadeUp, SectionBadge } from './MotionPrimitives';

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faqs" className="band-mint border-b border-line py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:grid lg:grid-cols-12 lg:items-start lg:gap-12 lg:px-10">
        {/* Left Anchor Column (4 cols) */}
        <FadeUp className="lg:col-span-4 lg:sticky lg:top-24">
          <SectionBadge>FAQ</SectionBadge>
          <h2 className="mt-4 font-display text-[2rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-ink sm:text-[2.6rem]">
            Frequently asked questions
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            Everything you need to know about onboarding, QR menus, inventory, and
            Nepali delivery sync.
          </p>

          <div className="glass-teal mt-7 rounded-2xl p-6 text-white">
            <p className="font-display text-base font-bold">Need a closer look?</p>
            <p className="mt-1 text-xs leading-relaxed text-white/75">
              Book a guided walkthrough with our team using your own menu items.
            </p>
            <a
              href="https://app.swostro.com/login"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-xs font-semibold text-teal transition hover:bg-mint"
            >
              Try Live Demo
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </FadeUp>

        {/* Right Full-Span Accordion (8 cols, clean 2-col feel on ultra-wide inside hairline rows) */}
        <div className="mt-8 space-y-2.5 lg:col-span-8 lg:mt-0">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? 'border-teal/35 bg-white shadow-xs'
                    : 'border-mint-deep/80 bg-white/75 hover:bg-white'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="font-display text-[0.95rem] font-semibold text-ink sm:text-[1.02rem]">
                    {item.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.2, ease: EASE_PREMIUM }}
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-base font-semibold transition-colors ${
                      isOpen ? 'bg-teal text-white' : 'bg-mint-soft text-teal'
                    }`}
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: EASE_PREMIUM }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-3xl px-5 pb-5 text-sm leading-relaxed text-ink-muted sm:px-6">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
