import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRightIcon, PlayIcon } from './SwostroSvgs';
import { EASE_PREMIUM } from './MotionPrimitives';

const DEMO_URL = 'https://app.swostro.com/login';

export default function HeroSection({ onFreeTrial, onViewPricing }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-line bg-[linear-gradient(125deg,#FFFFFF_0%,#F6FAFC_48%,#EAF6F5_100%)] pb-12 pt-20 sm:pb-14 sm:pt-24 lg:pb-0 lg:pt-[84px]"
    >
      {/* Subtle matching right-side mint atmosphere behind the blended image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[58%] bg-[radial-gradient(ellipse_75%_80%_at_72%_46%,#E4F5F3_0%,rgba(231,247,246,0.45)_52%,transparent_80%)] lg:block"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:grid lg:min-h-[600px] lg:grid-cols-12 lg:items-center lg:gap-6 lg:px-8">
        {/* LEFT — Clean Editorial Copy */}
        <div className="relative z-10 lg:-top-12 lg:col-span-5 lg:py-20">
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_PREMIUM }}
            className="font-display text-[1.75rem] font-bold leading-[1.18] tracking-[-0.035em] text-ink sm:text-[2.125rem] lg:text-[2.65rem]"
          >
            Run your restaurant with quiet clarity.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_PREMIUM }}
            className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-ink-muted sm:text-[1.03rem]"
          >
            Simple POS billing, table QR ordering, kitchen displays, and daily
            reports designed for restaurants and cafés in Nepal.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: EASE_PREMIUM }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={onFreeTrial}
              className="group inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 text-[13.5px] font-semibold text-white shadow-[0_12px_26px_-12px_rgba(21,89,109,0.55)] transition hover:-translate-y-0.5 hover:bg-teal-dark"
            >
              Start Free Trial
              <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex items-center rounded-full px-6 py-3 text-[13.5px] font-semibold text-ink transition hover:-translate-y-0.5 hover:border-teal/40 hover:text-teal"
            >
              Try Live Demo
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.22, duration: 0.45 }}
            className="mt-7 flex items-center gap-6 text-[13px] text-ink-muted"
          >
            <a
              href="#tutorials"
              className="inline-flex items-center gap-2 font-medium transition hover:text-teal"
            >
              <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-teal shadow-xs ring-1 ring-mint-deep">
                <PlayIcon className="ml-0.5 h-2.5 w-2.5" />
              </span>
              Watch tutorials
            </a>
            <a
              href="#/pricing"
              onClick={(event) => {
                event.preventDefault();
                onViewPricing();
              }}
              className="font-medium transition hover:text-teal"
            >
              View pricing →
            </a>
          </motion.div>
        </div>

        {/* RIGHT — Seamless Frameless Studio POS Image (edges feathered invisibly into hero gradient) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: EASE_PREMIUM }}
          className="relative mx-auto mt-8 w-full max-w-[560px] lg:col-span-7 lg:mt-0 lg:flex lg:max-w-none lg:items-end lg:justify-end"
        >
          <div className="relative w-full lg:-mr-10 lg:w-[108%] xl:-mr-16 xl:w-[112%]">
            <img
              src="/images/hero-pos.jpg"
              alt="Swostro restaurant POS terminal with Scan to Order QR stand, Reports, POS & Orders, and Reservations"
              className="block h-auto w-full select-none object-contain"
              style={{
                mixBlendMode: 'multiply',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, #000 14%, #000 94%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 8%, #000 93%, transparent 100%)',
                WebkitMaskComposite: 'source-in',
                maskImage:
                  'linear-gradient(to right, transparent 0%, #000 14%, #000 94%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 8%, #000 93%, transparent 100%)',
                maskComposite: 'intersect',
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
