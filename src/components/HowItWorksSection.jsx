import React from 'react';
import { motion } from 'framer-motion';
import { CustomIcon, QrCodeSvg } from './SwostroSvgs';
import { EASE_PREMIUM, FadeUp, SectionBadge } from './MotionPrimitives';

const STEPS = [
  {
    n: '01',
    title: 'Set up your restaurant',
    desc: 'Add branches, tables, and staff roles.',
    icon: 'restaurant',
    preview: (
      <div className="space-y-1.5 text-[11px]">
        <div className="flex justify-between rounded-lg bg-white px-2.5 py-1.5">
          <span className="text-ink-muted">Branch</span>
          <span className="font-semibold text-ink">Kathmandu</span>
        </div>
        <div className="flex justify-between rounded-lg bg-white px-2.5 py-1.5">
          <span className="text-ink-muted">Tables</span>
          <span className="num font-semibold text-teal">24 live</span>
        </div>
      </div>
    ),
  },
  {
    n: '02',
    title: 'Add menu & recipes',
    desc: 'Set prices and link ingredients to dishes.',
    icon: 'chef',
    preview: (
      <div className="space-y-1.5 text-[11px]">
        {[
          { name: 'Momo', price: '220', img: '/images/momo.jpg' },
          { name: 'Burger', price: '350', img: '/images/burger.jpg' },
        ].map((item) => (
          <div key={item.name} className="flex items-center gap-2 rounded-lg bg-white px-2 py-1.5">
            <img src={item.img} alt={item.name} className="h-5 w-5 rounded object-cover" />
            <span className="flex-1 font-medium text-ink">{item.name}</span>
            <span className="num font-semibold text-teal">Rs {item.price}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    n: '03',
    title: 'Connect tables & QR',
    desc: 'Print table QR stands in one click.',
    icon: 'qr',
    preview: (
      <div className="flex items-center gap-3 rounded-lg bg-white p-2">
        <QrCodeSvg className="h-11 w-11 shrink-0 rounded" />
        <div className="text-[11px]">
          <p className="font-semibold text-ink">Table 05</p>
          <p className="text-teal">Ready to print</p>
        </div>
      </div>
    ),
  },
  {
    n: '04',
    title: 'Start taking orders',
    desc: 'Track dine-in, QR, and delivery together.',
    icon: 'order',
    preview: (
      <div className="space-y-1.5 text-[11px]">
        <div className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5">
          <span className="font-medium text-ink">Table 07</span>
          <span className="rounded-full bg-mint-soft px-2 py-0.5 text-[10px] font-semibold text-teal">
            Preparing
          </span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5">
          <span className="font-medium text-ink">QR #218</span>
          <span className="rounded-full bg-teal px-2 py-0.5 text-[10px] font-semibold text-white">
            Ready
          </span>
        </div>
      </div>
    ),
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="band-mint border-b border-line site-section">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <FadeUp className="flex flex-col justify-between gap-6 border-b border-mint-deep pb-8 lg:flex-row lg:items-end">
          <div>
            <SectionBadge>How It Works</SectionBadge>
            <h2 className="section-title mt-3">
              Up and running in four steps
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-relaxed text-ink-muted">
            Set up your workspace, connect your tables, and start managing orders.
          </p>
        </FadeUp>

        {/* Full-Width 4-Column Horizontal Step Grid */}
        <div className="relative mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <motion.article
              key={step.n}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: i * 0.05, ease: EASE_PREMIUM }}
              className="ui-surface flex flex-col justify-between p-5 transition hover:-translate-y-0.5 hover:shadow-card"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="num grid h-10 w-10 place-items-center rounded-full bg-teal text-xs font-bold text-white">
                    {step.n}
                  </span>
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-mint-soft text-teal">
                    <CustomIcon name={step.icon} className="h-[18px] w-[18px]" />
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[1.05rem] font-bold text-ink">
                  {step.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">{step.desc}</p>
              </div>

              <div className="mt-5 rounded-2xl bg-mint/80 p-2.5">
                {step.preview}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
