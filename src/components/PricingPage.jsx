import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  PRICING_COMPARISON,
  PRICING_FAQS,
  PRICING_PLANS,
} from '../data/swostroData';
import { ArrowRightIcon, CheckIcon } from './SwostroSvgs';
import { EASE_PREMIUM, FadeUp, SectionBadge } from './MotionPrimitives';

function CellValue({ value }) {
  if (value === true) {
    return (
      <span className="mx-auto grid h-5 w-5 place-items-center rounded-full bg-mint-soft text-teal">
        <CheckIcon className="h-3 w-3" />
      </span>
    );
  }
  if (value === false) return <span className="text-ink-subtle/40">—</span>;
  return <span className="text-xs font-semibold text-ink">{value}</span>;
}

const VAT_RATE = 1.13;

export default function PricingPage({ onSelectPlan, onGoHome }) {
  const [includeVat, setIncludeVat] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const calc = (amount) => Math.round(includeVat ? amount * VAT_RATE : amount);

  return (
    <div className="bg-gradient-to-b from-[#F4FAF9] via-white to-white pt-28 sm:pt-32">
      <section className="mx-auto max-w-[1400px] px-4 pb-10 text-center sm:px-6 lg:px-10">
        <SectionBadge>Pricing</SectionBadge>
        <h1 className="mx-auto mt-4 max-w-2xl font-display text-[2.25rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[3.1rem]">
          Choose your plan
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-sm text-ink-muted sm:text-base">
          Free to try. Pay only when your trial ends. Prices plus 13% VAT.
        </p>

        <div className="glass mt-7 inline-flex items-center rounded-full p-1">
          {[
            { id: false, label: 'Excl. 13% VAT' },
            { id: true, label: 'Incl. 13% VAT' },
          ].map((opt) => (
            <button
              key={String(opt.id)}
              type="button"
              onClick={() => setIncludeVat(opt.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                includeVat === opt.id
                  ? 'bg-teal text-white'
                  : 'text-ink-muted hover:text-teal'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 pb-16 sm:px-6 lg:px-10 lg:pb-20">
        <div className="grid items-stretch gap-5 lg:grid-cols-3">
          {PRICING_PLANS.map((plan, idx) => {
            const isRec = plan.popular;
            const initial = calc(plan.initialPrice);
            const renewal = calc(plan.renewalPrice);
            return (
              <motion.article
                key={plan.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_PREMIUM }}
                className={`flex flex-col justify-between rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1 ${
                  isRec
                    ? 'glass-teal text-white lg:-mt-3 lg:mb-3'
                    : 'glass-strong text-ink'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-xl font-bold">{plan.name}</h2>
                    {plan.badge && (
                      <span className="rounded-full bg-white/20 px-3 py-0.5 text-[11px] font-semibold text-white ring-1 ring-white/25">
                        {plan.badge}
                      </span>
                    )}
                  </div>
                  <p className={`mt-1 text-xs font-medium ${isRec ? 'text-white/80' : 'text-teal'}`}>
                    {plan.outlets}
                  </p>

                  <div className={`mt-6 border-y py-5 ${isRec ? 'border-white/20' : 'border-line'}`}>
                    <div className="flex items-baseline gap-1.5">
                      <span className={`text-xs font-semibold ${isRec ? 'text-white/75' : 'text-ink-muted'}`}>
                        NPR
                      </span>
                      <span className="num font-display text-4xl font-extrabold">
                        {initial.toLocaleString()}
                      </span>
                    </div>
                    <p className={`num mt-1.5 text-xs ${isRec ? 'text-white/80' : 'text-ink-muted'}`}>
                      then NPR {renewal.toLocaleString()} a year
                      {includeVat ? ' (incl. VAT)' : ' · plus 13% VAT'}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2.5 text-sm">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <span
                          className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                            isRec ? 'bg-white/20 text-white' : 'bg-mint-soft text-teal'
                          }`}
                        >
                          <CheckIcon className="h-3 w-3" />
                        </span>
                        <span className={isRec ? 'text-white/95' : 'text-ink'}>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="https://app.swostro.com/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold transition ${
                    isRec
                      ? 'bg-white text-teal hover:bg-mint'
                      : 'border border-mint-deep bg-white text-teal hover:bg-mint'
                  }`}
                >
                  {plan.cta}
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-sm text-ink-muted sm:flex-row">
          <p>Prices plus 13% VAT.</p>
          <p>
            Only need Accounting?{' '}
            <button
              type="button"
              onClick={() => onSelectPlan("Hi Swostro team, I'd like to sign up for Accounting.")}
              className="font-semibold text-teal underline underline-offset-4"
            >
              Sign up for Accounting
            </button>
          </p>
        </div>

        <FadeUp className="mt-16 sm:mt-24">
          <h2 className="text-center font-display text-2xl font-extrabold text-ink sm:text-3xl">
            Compare plans
          </h2>
          <div className="mt-8 overflow-hidden rounded-3xl border border-line bg-white shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-line bg-mint/60">
                    <th className="px-6 py-4 font-display font-bold text-ink">Feature</th>
                    <th className="px-4 py-4 text-center font-display font-bold text-ink">Basic</th>
                    <th className="px-4 py-4 text-center font-display font-bold text-teal">Standard</th>
                    <th className="px-4 py-4 text-center font-display font-bold text-ink">Pro</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {PRICING_COMPARISON.map((row) => (
                    <tr key={row.feature} className="hover:bg-mint/30">
                      <td className="px-6 py-3 font-medium text-ink">{row.feature}</td>
                      <td className="px-4 py-3 text-center"><CellValue value={row.basic} /></td>
                      <td className="bg-mint/30 px-4 py-3 text-center"><CellValue value={row.standard} /></td>
                      <td className="px-4 py-3 text-center"><CellValue value={row.pro} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </FadeUp>

        <FadeUp className="mx-auto mt-16 max-w-3xl sm:mt-24">
          <h2 className="text-center font-display text-2xl font-extrabold text-ink">
            Billing questions
          </h2>
          <div className="mt-8 space-y-3">
            {PRICING_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className={`overflow-hidden rounded-2xl border transition ${
                    isOpen ? 'border-teal/35 bg-mint/40' : 'border-line bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-display text-sm font-semibold text-ink sm:text-base">
                      {item.q}
                    </span>
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-mint text-teal">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 text-sm leading-relaxed text-ink-muted">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </FadeUp>

        <FadeUp className="mt-16 rounded-3xl bg-teal px-6 py-12 text-center text-white sm:px-12">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Not sure which plan fits?
          </h2>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="https://app.swostro.com/login"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-teal hover:bg-mint"
            >
              Try Live Demo
            </a>
            <button
              type="button"
              onClick={() => onSelectPlan("Hi Swostro team, I'd like to start a free trial and pick the right plan.")}
              className="rounded-full border border-white/35 px-7 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Start Free Trial
            </button>
          </div>
        </FadeUp>
      </section>
    </div>
  );
}
