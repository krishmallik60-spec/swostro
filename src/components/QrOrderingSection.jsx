import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { QR_MENU_ITEMS } from '../data/swostroData';
import { ArrowRightIcon, CheckIcon, CustomIcon, QrCodeSvg } from './SwostroSvgs';
import { EASE_PREMIUM, FadeUp, SectionBadge } from './MotionPrimitives';

const TABLES = [
  { id: 'T01', label: 'Table 01', zone: 'Main Hall' },
  { id: 'T05', label: 'Table 05', zone: 'Window Seat' },
  { id: 'R02', label: 'Rooftop 02', zone: 'Terrace' },
];

const CATEGORIES = ['All', 'Momo', 'Burger', 'Pizza'];

const MENU_WITH_CATS = [
  { ...QR_MENU_ITEMS[0], cat: 'Momo' },
  { ...QR_MENU_ITEMS[1], cat: 'Burger' },
  { ...QR_MENU_ITEMS[2], cat: 'Pizza' },
];

const KITCHEN_STAGES = [
  { key: 'received', label: 'Order Received', sub: 'Ticket sent to kitchen' },
  { key: 'preparing', label: 'Preparing', sub: 'Chef started your dishes' },
  { key: 'ready', label: 'Ready to Serve', sub: 'On the way to your table' },
];

export default function QrOrderingSection({ onPlaceQrOrder }) {
  const [table, setTable] = useState(TABLES[1]);
  const [step, setStep] = useState('scan'); // 'scan' | 'scanning' | 'menu' | 'ticket'
  const [cat, setCat] = useState('All');
  const [counts, setCounts] = useState({ q1: 1, q2: 0, q3: 0 });
  const [kitchenStep, setKitchenStep] = useState(0);
  const [lastOrder, setLastOrder] = useState(null);

  const visibleItems = MENU_WITH_CATS.filter((m) => cat === 'All' || m.cat === cat);
  const totalItems = Object.values(counts).reduce((a, b) => a + b, 0);
  const totalPrice = MENU_WITH_CATS.reduce((s, m) => s + m.price * (counts[m.id] || 0), 0);

  // Auto-advance the live kitchen ticket status when an order is placed
  useEffect(() => {
    if (step !== 'ticket') return;
    setKitchenStep(0);
    const t1 = setTimeout(() => setKitchenStep(1), 1600);
    const t2 = setTimeout(() => setKitchenStep(2), 3400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [step]);

  const handleScan = () => {
    setStep('scanning');
    setTimeout(() => setStep('menu'), 950);
  };

  const adjust = (id, delta) => {
    setCounts((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta),
    }));
  };

  const handlePlaceOrder = () => {
    if (!totalItems) return;
    const items = MENU_WITH_CATS.filter((m) => counts[m.id] > 0).map((m) => ({
      name: m.name,
      qty: counts[m.id],
      price: m.price * counts[m.id],
    }));
    const payload = {
      id: `#${Math.floor(210 + Math.random() * 80)}`,
      table: table.label,
      zone: table.zone,
      items,
      total: totalPrice,
    };
    setLastOrder(payload);
    setStep('ticket');
    onPlaceQrOrder?.({
      name: `${table.label} · QR`,
      type: 'QR Order',
      items: items.map((i) => [i.name, i.qty]),
      amount: totalPrice,
    });
  };

  const resetFlow = () => {
    setStep('scan');
    setCounts({ q1: 1, q2: 0, q3: 0 });
    setCat('All');
  };

  const activeStageIndex =
    step === 'scan' || step === 'scanning' ? 0 : step === 'menu' ? 1 : 2;

  return (
    <section
      id="qr-ordering"
      className="border-b border-line bg-gradient-to-b from-white via-[#F5FBFA] to-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Clean Header + Interactive Step Switcher */}
        <FadeUp className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <SectionBadge>QR Ordering</SectionBadge>
            <h2 className="mt-3 font-display text-[1.75rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink sm:text-[2.3rem]">
              Try table QR ordering live
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Pick a table, scan the stand, customize dishes, and watch the ticket update in real time.
            </p>
          </div>

          {/* Interactive Step Pills — lets users jump directly */}
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto rounded-full border border-mint-deep/80 bg-white p-1 shadow-xs self-start lg:self-auto">
            {[
              { id: 'scan', label: '1. Scan', idx: 0 },
              { id: 'menu', label: '2. Menu', idx: 1 },
              { id: 'ticket', label: '3. Live Status', idx: 2 },
            ].map((s) => {
              const isAct = activeStageIndex === s.idx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    if (s.id === 'ticket' && !lastOrder) handlePlaceOrder();
                    else setStep(s.id);
                  }}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    isAct
                      ? 'bg-teal text-white shadow-xs'
                      : 'text-ink-muted hover:text-teal'
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
        </FadeUp>

        {/* Main Interactive Stage */}
        <div className="mt-8 grid items-stretch gap-5 lg:mt-10 lg:grid-cols-12">
          {/* LEFT: Table Selector + Interactive Guest Flow (Front-and-center on mobile!) */}
          <FadeUp className="order-1 lg:order-2 lg:col-span-7">
            <div className="glass-strong flex h-full flex-col justify-between overflow-hidden rounded-[26px] p-4 sm:p-6">
              {/* Top Table Selector Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-line pb-4">
                <div className="flex items-center gap-2">
                  <span className="grid h-8 w-8 place-items-center rounded-xl bg-mint-soft text-teal">
                    <CustomIcon name="qr" className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold text-ink">{table.label}</p>
                    <p className="text-[11px] text-ink-muted">{table.zone} · No app needed</p>
                  </div>
                </div>

                <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
                  {TABLES.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setTable(t);
                        if (step === 'ticket') setStep('menu');
                      }}
                      className={`shrink-0 rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
                        table.id === t.id
                          ? 'border-teal bg-mint-soft text-teal'
                          : 'border-line bg-white text-ink-muted hover:border-teal/35'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Animated Stage Body */}
              <div className="mt-5 flex-1">
                <AnimatePresence mode="wait">
                  {(step === 'scan' || step === 'scanning') && (
                    <motion.div
                      key="qr-scan-panel"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease: EASE_PREMIUM }}
                      className="grid items-center gap-6 py-4 sm:grid-cols-12"
                    >
                      <div className="flex justify-center sm:col-span-5">
                        <div className="relative overflow-hidden rounded-2xl border-2 border-mint-deep bg-white p-3.5 shadow-card">
                          <QrCodeSvg className="h-36 w-36 sm:h-40 sm:w-40" />
                          {step === 'scanning' && (
                            <span className="animate-scanline absolute left-2 right-2 h-0.5 rounded-full bg-teal shadow-[0_0_12px_rgba(21,89,109,0.7)]" />
                          )}
                          <p className="mt-2.5 text-center font-mono text-[10px] font-semibold uppercase tracking-wider text-teal">
                            {table.id} · SWOSTRO QR
                          </p>
                        </div>
                      </div>

                      <div className="text-center sm:col-span-7 sm:text-left">
                        <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
                          Scan {table.label} to open the menu
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                          Every table has a unique QR stand so orders arrive tagged with the
                          exact table number and floor section.
                        </p>
                        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                          <button
                            type="button"
                            onClick={handleScan}
                            disabled={step === 'scanning'}
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-dark disabled:opacity-70"
                          >
                            {step === 'scanning' ? 'Scanning table QR…' : 'Simulate Scan'}
                            <ArrowRightIcon className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setStep('menu')}
                            className="rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold text-ink-muted transition hover:border-teal/35 hover:text-teal"
                          >
                            Skip to menu
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 'menu' && (
                    <motion.div
                      key="qr-menu-panel"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease: EASE_PREMIUM }}
                    >
                      {/* Category Filter */}
                      <div className="no-scrollbar mb-4 flex items-center justify-between gap-2 overflow-x-auto">
                        <div className="flex gap-1.5">
                          {CATEGORIES.map((c) => (
                            <button
                              key={c}
                              type="button"
                              onClick={() => setCat(c)}
                              className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${
                                cat === c
                                  ? 'bg-teal text-white'
                                  : 'border border-line bg-white text-ink-muted hover:text-teal'
                              }`}
                            >
                              {c}
                            </button>
                          ))}
                        </div>
                        <span className="hidden text-[11px] font-medium text-ink-subtle sm:inline">
                          Ordering for {table.label}
                        </span>
                      </div>

                      {/* Responsive Dish Cards */}
                      <div className="grid gap-3 sm:grid-cols-3">
                        {visibleItems.map((item) => {
                          const qty = counts[item.id] || 0;
                          return (
                            <div
                              key={item.id}
                              className={`flex flex-col justify-between rounded-2xl border p-2.5 transition ${
                                qty > 0
                                  ? 'border-teal/45 bg-mint/60'
                                  : 'border-line bg-white hover:border-teal/25'
                              }`}
                            >
                              <div className="flex items-center gap-3 sm:block">
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="h-16 w-16 shrink-0 rounded-xl object-cover sm:h-24 sm:w-full"
                                />
                                <div className="min-w-0 flex-1 sm:mt-2.5">
                                  <p className="truncate text-sm font-bold text-ink sm:text-xs">
                                    {item.name}
                                  </p>
                                  <p className="text-[11px] text-ink-muted truncate sm:text-[10.5px]">
                                    {item.desc}
                                  </p>
                                  <p className="num mt-1 text-xs font-bold text-teal">
                                    NPR {item.price}
                                  </p>
                                </div>
                              </div>

                              <div className="mt-3 flex items-center justify-end sm:justify-between">
                                {qty > 0 ? (
                                  <div className="flex w-full items-center justify-between rounded-full bg-white p-1 ring-1 ring-mint-deep">
                                    <button
                                      type="button"
                                      onClick={() => adjust(item.id, -1)}
                                      aria-label={`Remove one ${item.name}`}
                                      className="grid h-7 w-7 place-items-center rounded-full bg-mint text-sm font-bold text-teal"
                                    >
                                      −
                                    </button>
                                    <span className="num text-xs font-bold text-ink">{qty}</span>
                                    <button
                                      type="button"
                                      onClick={() => adjust(item.id, 1)}
                                      aria-label={`Add one ${item.name}`}
                                      className="grid h-7 w-7 place-items-center rounded-full bg-teal text-sm font-bold text-white"
                                    >
                                      +
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => adjust(item.id, 1)}
                                    className="w-full rounded-full bg-mint-soft py-2 text-xs font-semibold text-teal transition hover:bg-teal hover:text-white active:scale-[0.98]"
                                  >
                                    + Add to order
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Sticky Order Action Bar */}
                      <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-mint-deep/80 bg-white p-3.5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="text-[11px] font-medium text-ink-muted">
                            {totalItems} item{totalItems === 1 ? '' : 's'} · {table.label}
                          </p>
                          <p className="num font-display text-lg font-extrabold text-ink">
                            NPR {totalPrice.toLocaleString()}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handlePlaceOrder}
                          disabled={!totalItems}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-dark disabled:opacity-40 sm:w-auto"
                        >
                          Place Order
                          <ArrowRightIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 'ticket' && (
                    <motion.div
                      key="qr-ticket-panel"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease: EASE_PREMIUM }}
                      className="grid gap-5 sm:grid-cols-12"
                    >
                      {/* Live Kitchen Progress Tracker */}
                      <div className="sm:col-span-6">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-soft px-3 py-1 text-[11px] font-semibold text-teal">
                          <CheckIcon className="h-3.5 w-3.5" />
                          Order {lastOrder?.id || '#218'} confirmed
                        </span>
                        <h3 className="mt-3 font-display text-lg font-bold text-ink">
                          Live kitchen status
                        </h3>

                        <div className="mt-4 space-y-3">
                          {KITCHEN_STAGES.map((st, idx) => {
                            const done = idx <= kitchenStep;
                            return (
                              <div key={st.key} className="flex items-start gap-3">
                                <span
                                  className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-bold transition-colors ${
                                    done
                                      ? 'bg-teal text-white'
                                      : 'bg-mint text-ink-subtle'
                                  }`}
                                >
                                  {done ? <CheckIcon className="h-3 w-3" /> : idx + 1}
                                </span>
                                <div>
                                  <p
                                    className={`text-sm font-semibold ${
                                      done ? 'text-ink' : 'text-ink-subtle'
                                    }`}
                                  >
                                    {st.label}
                                  </p>
                                  <p className="text-xs text-ink-muted">{st.sub}</p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Digital Receipt Summary */}
                      <div className="flex flex-col justify-between rounded-2xl border border-line bg-white p-4 sm:col-span-6">
                        <div>
                          <div className="flex items-center justify-between border-b border-dashed border-mint-deep pb-2.5 text-xs">
                            <span className="font-bold text-ink">
                              {lastOrder?.table || table.label}
                            </span>
                            <span className="text-teal font-semibold">
                              {lastOrder?.zone || table.zone}
                            </span>
                          </div>
                          <ul className="mt-3 space-y-2 text-xs">
                            {(lastOrder?.items || []).map((it) => (
                              <li key={it.name} className="flex justify-between">
                                <span className="text-ink">
                                  <strong>{it.qty}×</strong> {it.name}
                                </span>
                                <span className="num font-semibold text-ink-muted">
                                  NPR {it.price.toLocaleString()}
                                </span>
                              </li>
                            ))}
                          </ul>
                          <div className="mt-3 flex justify-between border-t border-dashed border-mint-deep pt-3 text-sm font-bold">
                            <span>Total</span>
                            <span className="num text-teal">
                              NPR {(lastOrder?.total || 0).toLocaleString()}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={resetFlow}
                          className="mt-4 w-full rounded-full border border-mint-deep bg-mint py-2.5 text-xs font-semibold text-teal transition hover:bg-teal hover:text-white"
                        >
                          Try another order
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </FadeUp>

          {/* RIGHT (left on desktop): Warm Atmospheric Table Photo Card */}
          <FadeUp delay={0.06} className="order-2 lg:order-1 lg:col-span-5">
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-[26px] border border-line bg-mint sm:min-h-[340px]">
              <img
                src="/images/qr-table.jpg"
                alt="Minimalist QR stand on a sunlit restaurant table beside steamed momos"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08222B]/75 via-[#08222B]/15 to-transparent" />
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-5 sm:bottom-5">
                <div className="text-white">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-white/75">
                    {table.zone}
                  </p>
                  <p className="mt-0.5 font-display text-lg font-bold leading-tight">
                    {table.label} QR Stand
                  </p>
                </div>
                <div className="shrink-0 rounded-xl bg-white p-1.5 shadow-md">
                  <QrCodeSvg className="h-12 w-12" />
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
