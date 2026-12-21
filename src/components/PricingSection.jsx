import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PRICING_PLANS } from '../data/swostroData';
import { ArrowRightIcon, CheckIcon } from './SwostroSvgs';
import { EASE_PREMIUM, FadeUp, SectionBadge } from './MotionPrimitives';

const LOGIN_URL = 'https://app.swostro.com/login';
const VAT_RATE = 1.13;

export default function PricingSection({ onComparePlans }) {
  const [includeVat, setIncludeVat] = useState(false);

  const calc = (amount) => Math.round(includeVat ? amount * VAT_RATE : amount);

  return (
    <section
      id="pricing"
      className="border-b border-line bg-gradient-to-b from-white via-[#F5FBFA] to-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + VAT Toggle */}
        <FadeUp className="flex flex-col items-center justify-between gap-5 text-center md:flex-row md:items-end md:text-left">
          <div className="max-w-xl">
            <SectionBadge>Pricing</SectionBadge>
            <h2 className="mt-3 font-display text-[1.75rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink sm:text-[2.25rem]">
              Simple, transparent plans
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
              Free to try. Pay only when your trial ends.
            </p>
          </div>

          <div className="inline-flex shrink-0 items-center rounded-full border border-mint-deep/80 bg-white p-1 shadow-xs">
            {[
              { id: false, label: 'Excl. 13% VAT' },
              { id: true, label: 'Incl. 13% VAT' },
            ].map((opt) => (
              <button
                key={String(opt.id)}
                type="button"
                onClick={() => setIncludeVat(opt.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition sm:px-4 ${
                  includeVat === opt.id
                    ? 'bg-teal text-white shadow-xs'
                    : 'text-ink-muted hover:text-teal'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </FadeUp>

        {/* Responsive 3-Plan Grid: 1 col mobile, 3 balanced cols on md+ */}
        <div className="mt-9 grid items-stretch gap-4 sm:gap-5 md:grid-cols-3 lg:mt-11 lg:gap-6">
          {PRICING_PLANS.map((plan, idx) => {
            const isRec = plan.popular;
            const initial = calc(plan.initialPrice);
            const renewal = calc(plan.renewalPrice);

            return (
              <motion.article
                key={plan.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.42, delay: idx * 0.05, ease: EASE_PREMIUM }}
                className={`flex flex-col justify-between rounded-[24px] p-5 transition-all duration-200 hover:-translate-y-0.5 sm:p-6 lg:p-7 ${
                  isRec
                    ? 'glass-teal text-white md:-my-2 md:py-8 lg:py-9'
                    : 'border border-line bg-white text-ink shadow-xs hover:border-teal/35 hover:shadow-card'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-extrabold sm:text-xl">
                      {plan.name}
                    </h3>
                    {plan.badge && (
                      <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10.5px] font-semibold text-white ring-1 ring-white/25">
                        {plan.badge}
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-1 text-xs font-medium ${
                      isRec ? 'text-white/80' : 'text-teal'
                    }`}
                  >
                    {plan.outlets}
                  </p>

                  {/* Price Block */}
                  <div
                    className={`mt-5 border-y py-4 sm:py-5 ${
                      isRec ? 'border-white/20' : 'border-line'
                    }`}
                  >
                    <div className="flex items-baseline gap-1.5">
                      <span
                        className={`text-xs font-semibold ${
                          isRec ? 'text-white/75' : 'text-ink-muted'
                        }`}
                      >
                        NPR
                      </span>
                      <span className="num font-display text-3xl font-extrabold tracking-tight sm:text-[2.15rem] lg:text-4xl">
                        {initial.toLocaleString()}
                      </span>
                    </div>
                    <p
                      className={`num mt-1.5 text-[11.5px] sm:text-xs ${
                        isRec ? 'text-white/80' : 'text-ink-muted'
                      }`}
                    >
                      then NPR {renewal.toLocaleString()} / year
                      {includeVat ? ' (incl. VAT)' : ' · +13% VAT'}
                    </p>
                  </div>

                  {/* Feature List */}
                  <ul className="mt-5 space-y-2.5 text-[13px] sm:text-[13.5px]">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <span
                          className={`mt-0.5 grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full ${
                            isRec
                              ? 'bg-white/20 text-white'
                              : 'bg-mint-soft text-teal'
                          }`}
                        >
                          <CheckIcon className="h-2.5 w-2.5" />
                        </span>
                        <span className={isRec ? 'text-white/95' : 'text-ink'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Choosing any plan opens https://app.swostro.com/login */}
                <a
                  href={LOGIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full py-3 text-[13.5px] font-semibold transition active:scale-[0.98] ${
                    isRec
                      ? 'bg-white text-teal hover:bg-mint'
                      : 'bg-teal text-white hover:bg-teal-dark'
                  }`}
                >
                  {plan.cta}
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </a>
              </motion.article>
            );
          })}
        </div>

        {/* Clean Footer Links Row */}
        <div className="mt-7 flex flex-col items-center justify-between gap-3 text-center text-xs text-ink-muted sm:flex-row sm:text-sm">
          <p>
            Prices plus 13% VAT. Only need Accounting?{' '}
            <a
              href="https://app.swostro.com/signup"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-teal underline underline-offset-4 transition hover:text-teal-dark"
            >
              Sign up for Accounting
            </a>
          </p>

          <button
            type="button"
            onClick={onComparePlans}
            className="inline-flex items-center gap-1.5 font-semibold text-teal transition hover:text-teal-dark"
          >
            Compare all features
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
