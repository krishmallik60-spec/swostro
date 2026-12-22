import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRightIcon, PlayIcon, QrCodeSvg } from './SwostroSvgs';
import { EASE_PREMIUM } from './MotionPrimitives';
import { SALES_SERIES, TOP_ITEMS } from '../data/swostroData';

const DEMO_URL = 'https://app.swostro.com/login';

const TODAY_SALES = SALES_SERIES.today;
const TOP_MOMO = TOP_ITEMS[0];

export default function HeroSection({ onFreeTrial }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-line bg-[#0D2830] pb-12 pt-24 sm:pb-14 sm:pt-28 lg:pb-16 lg:pt-28"
    >
      {/* User-provided modern teal café interior backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-cafe.jpg')" }}
      />
      {/* Balanced dark-teal scrim + center radial vignette so headline & navbar stay razor-sharp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(8,26,33,0.62)_0%,rgba(11,34,42,0.52)_48%,rgba(10,30,37,0.34)_78%,rgba(8,24,30,0.6)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-16 mx-auto h-[340px] max-w-3xl rounded-full bg-[radial-gradient(ellipse_at_center,rgba(7,23,29,0.5)_0%,transparent_72%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* CENTERED EDITORIAL COPY */}
        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_PREMIUM }}
            className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3.5 py-1 text-[11px] font-semibold tracking-[0.04em] text-white backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
            <span>Swostro Restaurant Management System · Nepal</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05, ease: EASE_PREMIUM }}
            className="mt-4 font-display text-[2.05rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-white drop-shadow-[0_4px_24px_rgba(9,62,107,0.22)] sm:text-[2.7rem] lg:text-[3.2rem]"
          >
            Run your restaurant
            <br />
            with quiet clarity.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE_PREMIUM }}
            className="mx-auto mt-3.5 max-w-lg text-[0.9rem] leading-[1.6] text-white/90 drop-shadow-[0_1px_10px_rgba(9,62,107,0.18)] sm:text-[0.96rem]"
          >
            Simple POS billing, table QR ordering, kitchen displays, and daily
            reports built for restaurants and cafés across Nepal.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15, ease: EASE_PREMIUM }}
            className="mt-6 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#0B4A78]/45 px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-[#0B4A78]/65"
            >
              <PlayIcon className="h-3 w-3" />
              View Demo
            </a>
            <button
              type="button"
              onClick={onFreeTrial}
              className="group inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-5 pr-2 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0E4A5C] shadow-[0_16px_32px_-12px_rgba(9,56,94,0.38)] transition hover:-translate-y-0.5 hover:bg-[#F2FBFA]"
            >
              <span>Start Free Trial</span>
              <span className="grid h-6 w-6 place-items-center rounded-full bg-teal text-white transition-transform group-hover:translate-x-0.5">
                <ArrowRightIcon className="h-3 w-3" />
              </span>
            </button>
          </motion.div>
        </div>

        {/* FLOATING 3D CONCAVE FEATURE ARC — Swostro Features & Real Data */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: EASE_PREMIUM }}
          className="mt-7 sm:mt-9"
        >
          <div
            className="mx-auto flex max-w-[1360px] items-center justify-start gap-2.5 overflow-x-auto px-3 py-8 sm:justify-center lg:gap-0 lg:overflow-visible"
            style={{ perspective: '950px', transformStyle: 'preserve-3d' }}
          >
            {[
              {
                key: 'edge-left',
                slotClass: 'hidden xl:block lg:-mr-3',
                transform: 'translateZ(105px) rotateY(54deg) translateY(-10px)',
                opacity: 0.88,
                delay: 0,
                card: (
                  <div className="flex h-full w-full flex-col justify-between rounded-[18px] border border-white/80 bg-white/95 p-3.5 shadow-[0_24px_45px_-16px_rgba(10,64,108,0.42)]">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-teal">
                      Loyalty
                    </span>
                    <div>
                      <p className="font-display text-[1.15rem] font-extrabold text-ink">
                        2,480+
                      </p>
                      <p className="text-[10px] text-ink-muted">Repeat guests</p>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#E3F3F1]">
                      <div className="h-full w-3/4 rounded-full bg-teal" />
                    </div>
                  </div>
                ),
              },
              {
                key: 'kds',
                slotClass: 'hidden lg:block lg:-mr-2',
                transform: 'translateZ(50px) rotateY(38deg) translateY(-6px)',
                opacity: 0.96,
                delay: 0.4,
                card: (
                  <div className="flex h-full w-full flex-col justify-between rounded-[18px] border border-white/85 bg-white/95 p-3.5 shadow-[0_24px_45px_-16px_rgba(10,64,108,0.4)]">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-teal">
                        Kitchen KDS
                      </span>
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    </div>
                    <div className="space-y-1.5 text-[10.5px]">
                      <div className="flex items-center justify-between rounded-lg bg-[#F2FAFA] px-2 py-1">
                        <span className="font-bold text-ink">Sofa L1</span>
                        <span className="font-semibold text-teal">just now</span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg bg-[#F2FAFA] px-2 py-1">
                        <span className="font-bold text-ink">Cabin 2</span>
                        <span className="text-ink-muted">4m ago</span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg bg-[#F2FAFA] px-2 py-1">
                        <span className="font-bold text-ink">Table 1</span>
                        <span className="text-ink-muted">4m ago</span>
                      </div>
                    </div>
                  </div>
                ),
              },
              {
                key: 'floor',
                slotClass: 'lg:mx-1',
                transform: 'translateZ(8px) rotateY(24deg) translateY(-2px)',
                opacity: 1,
                delay: 0.8,
                card: (
                  <div className="flex h-full w-full flex-col justify-between rounded-[18px] border border-white/85 bg-white/95 p-3.5 shadow-[0_24px_45px_-16px_rgba(10,64,108,0.4)]">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-teal">
                        Floor Map
                      </p>
                      <p className="text-[12px] font-bold text-ink">
                        Tables &amp; Cabins
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 text-[10px] font-bold">
                      <div className="rounded-lg bg-teal px-2 py-1.5 text-center text-white">
                        Sofa L1
                      </div>
                      <div className="rounded-lg bg-[#E4F4F2] px-2 py-1.5 text-center text-teal">
                        Cabin 2
                      </div>
                      <div className="rounded-lg border border-line bg-[#F8FCFC] px-2 py-1.5 text-center text-ink-muted">
                        Table 1
                      </div>
                      <div className="rounded-lg border border-line bg-[#F8FCFC] px-2 py-1.5 text-center text-ink-muted">
                        Table 4
                      </div>
                    </div>
                  </div>
                ),
              },
              {
                key: 'momo',
                slotClass: 'lg:mx-1.5',
                transform: 'translateZ(-24px) rotateY(11deg) translateY(0px)',
                opacity: 1,
                delay: 1.2,
                card: (
                  <div className="relative h-full w-full overflow-hidden rounded-[18px] border border-white/90 bg-white shadow-[0_24px_45px_-16px_rgba(10,64,108,0.4)]">
                    <img
                      src={TOP_MOMO.image}
                      alt={TOP_MOMO.subtitle}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,28,36,0.74)_0%,transparent_55%)]" />
                    <span className="absolute left-2.5 top-2.5 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-bold text-teal">
                      {TOP_MOMO.tag}
                    </span>
                    <div className="absolute inset-x-2.5 bottom-2.5 flex items-end justify-between text-white">
                      <div>
                        <p className="text-[11.5px] font-bold leading-tight">
                          {TOP_MOMO.subtitle}
                        </p>
                        <p className="text-[9.5px] text-white/80">
                          {TOP_MOMO.sold} plates
                        </p>
                      </div>
                      <span className="rounded-lg bg-white/95 px-1.5 py-0.5 text-[10px] font-bold text-ink">
                        Rs {TOP_MOMO.revenue.toLocaleString()}
                      </span>
                    </div>
                  </div>
                ),
              },
              {
                key: 'sales',
                slotClass: 'lg:mx-1.5',
                transform: 'translateZ(-42px) rotateY(0deg) translateY(2px)',
                opacity: 1,
                delay: 1.6,
                card: (
                  <div className="flex h-full w-full flex-col justify-between rounded-[18px] border border-white bg-white p-3.5 shadow-[0_28px_55px_-16px_rgba(9,56,94,0.44)]">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-ink-muted">
                          Today&apos;s Sales
                        </span>
                        <span className="rounded-full bg-[#E3F4F1] px-1.5 py-0.5 text-[9.5px] font-bold text-teal">
                          {TODAY_SALES.growth}
                        </span>
                      </div>
                      <p className="mt-1 font-display text-[1.35rem] font-extrabold leading-tight tracking-tight text-ink">
                        Rs {TODAY_SALES.total.toLocaleString()}
                      </p>
                      <p className="text-[10.5px] text-ink-muted">
                        {TODAY_SALES.orders} orders · VAT ready
                      </p>
                    </div>
                    <svg
                      viewBox="0 0 160 44"
                      className="h-11 w-full overflow-visible"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient id="heroChartFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#15596D" stopOpacity="0.3" />
                          <stop offset="100%" stopColor="#15596D" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0 38 L26 32 L52 21 L78 26 L104 14 L130 6 L160 10 L160 44 L0 44 Z"
                        fill="url(#heroChartFill)"
                      />
                      <path
                        d="M0 38 L26 32 L52 21 L78 26 L104 14 L130 6 L160 10"
                        fill="none"
                        stroke="#15596D"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                ),
              },
              {
                key: 'pos',
                slotClass: 'lg:mx-1.5',
                transform: 'translateZ(-24px) rotateY(-11deg) translateY(0px)',
                opacity: 1,
                delay: 2.0,
                card: (
                  <div className="flex h-full w-full flex-col justify-between rounded-[18px] border border-white/20 bg-[#0F2027] p-3.5 text-white shadow-[0_24px_45px_-16px_rgba(9,32,48,0.5)]">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#7DD3CC]">
                        POS &amp; Billing
                      </span>
                      <span className="h-2 w-2 rounded-full bg-[#7DD3CC]" />
                    </div>
                    <p className="font-display text-[13px] font-bold leading-snug">
                      Fast counter billing, split checks &amp; unified KOTs.
                    </p>
                    <div className="flex items-center justify-between rounded-xl bg-white/10 px-2.5 py-1.5 text-[10.5px]">
                      <span className="text-white/80">Sofa L1</span>
                      <span className="font-bold text-[#7DD3CC]">Rs 3,750</span>
                    </div>
                  </div>
                ),
              },
              {
                key: 'qr',
                slotClass: 'lg:mx-1',
                transform: 'translateZ(8px) rotateY(-24deg) translateY(-2px)',
                opacity: 1,
                delay: 2.4,
                card: (
                  <div className="flex h-full w-full flex-col items-center justify-center rounded-[18px] border border-white/35 bg-[#15596D]/80 p-3.5 text-center text-white shadow-[0_24px_45px_-16px_rgba(7,24,31,0.55)] backdrop-blur-md">
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-white p-1.5 shadow-sm">
                      <QrCodeSvg className="h-full w-full" />
                    </div>
                    <p className="mt-2.5 font-display text-[12.5px] font-bold">
                      Table QR Ordering
                    </p>
                    <p className="mt-0.5 text-[10.5px] text-white/85">
                      Scan menu → Direct KOT
                    </p>
                  </div>
                ),
              },
              {
                key: 'inventory',
                slotClass: 'hidden lg:block lg:-ml-2',
                transform: 'translateZ(50px) rotateY(-38deg) translateY(-6px)',
                opacity: 0.96,
                delay: 2.8,
                card: (
                  <div className="flex h-full w-full flex-col justify-between rounded-[18px] border border-white/85 bg-white/95 p-3.5 shadow-[0_24px_45px_-16px_rgba(10,64,108,0.4)]">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-teal">
                        Inventory &amp; Apps
                      </p>
                      <p className="text-[12px] font-bold text-ink">
                        Auto-Deduction
                      </p>
                    </div>
                    <div className="space-y-1.5 text-[10px]">
                      <div className="flex items-center justify-between rounded-lg bg-[#F4FAFA] px-2 py-1">
                        <span className="text-ink-muted">Buff stock</span>
                        <span className="font-bold text-ink">8.4 kg</span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg bg-amber-50 px-2 py-1">
                        <span className="text-amber-800">Achar</span>
                        <span className="font-bold text-amber-700">Low</span>
                      </div>
                      <div className="rounded-lg bg-[#E4F4F2] px-2 py-1 text-center font-semibold text-teal">
                        Foodmandu · Pathao
                      </div>
                    </div>
                  </div>
                ),
              },
              {
                key: 'edge-right',
                slotClass: 'hidden xl:block lg:-ml-3',
                transform: 'translateZ(105px) rotateY(-54deg) translateY(-10px)',
                opacity: 0.88,
                delay: 3.2,
                card: (
                  <div className="flex h-full w-full flex-col justify-between rounded-[18px] border border-white/80 bg-white/95 p-3.5 shadow-[0_24px_45px_-16px_rgba(10,64,108,0.42)]">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-teal">
                      7-Day Revenue
                    </span>
                    <div>
                      <p className="font-display text-[1.1rem] font-extrabold text-ink">
                        Rs 562k+
                      </p>
                      <p className="text-[10px] text-ink-muted">986 weekly orders</p>
                    </div>
                    <div className="flex items-end gap-1 pt-1">
                      {[40, 55, 65, 58, 82, 96, 75].map((h, idx) => (
                        <div
                          key={idx}
                          className="flex-1 rounded-t bg-teal/80"
                          style={{ height: `${Math.round(h * 0.28)}px` }}
                        />
                      ))}
                    </div>
                  </div>
                ),
              },
            ].map((item) => (
              <div
                key={item.key}
                className={`h-[168px] w-[168px] shrink-0 xl:h-[176px] xl:w-[176px] ${item.slotClass}`}
                style={{
                  transform: item.transform,
                  opacity: item.opacity,
                  transformStyle: 'preserve-3d',
                }}
              >
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 4.6,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: item.delay,
                  }}
                  whileHover={{ y: -12, scale: 1.05 }}
                  className="h-full w-full cursor-pointer"
                >
                  {item.card}
                </motion.div>
              </div>
            ))}
          </div>

          {/* Trust bar */}
          <div className="mt-4 flex flex-col items-center justify-center gap-1.5 text-center">
            <p className="text-[12.5px] font-medium text-white/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)]">
              Built for restaurants, cafés &amp; cloud kitchens across Nepal
            </p>
            <div className="flex items-center gap-1 text-amber-400" aria-label="5 out of 5 rating">
              {[...Array(5)].map((_, i) => (
                <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.96a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.447a1 1 0 0 0-.364 1.118l1.287 3.96c.3.921-.755 1.688-1.54 1.118l-3.368-2.447a1 1 0 0 0-1.175 0l-3.368 2.447c-.784.57-1.838-.197-1.539-1.118l1.287-3.96a1 1 0 0 0-.364-1.118L2.05 9.387c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.299-3.96Z" />
                </svg>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
