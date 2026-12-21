import React, { useState } from 'react';
import { POS_CATEGORIES, POS_MENU_ITEMS, POS_ORDER_TYPES } from '../data/swostroData';
import { ArrowRightIcon, CheckIcon } from './SwostroSvgs';
import { FadeUp, SectionBadge } from './MotionPrimitives';

export default function PosSection({ onSendOrder }) {
  const [orderType, setOrderType] = useState('Dine In');
  const [category, setCategory] = useState('All');
  const [cart, setCart] = useState({ p1: 2, p2: 1 });
  const [sent, setSent] = useState(false);
  const [showMobileBill, setShowMobileBill] = useState(false);

  const visibleItems = POS_MENU_ITEMS.filter(
    (item) => category === 'All' || item.category === category
  );

  const addItem = (id) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    setSent(false);
  };

  const decItem = (id) => {
    setCart((prev) => {
      const next = { ...prev };
      if (!next[id] || next[id] <= 1) delete next[id];
      else next[id] -= 1;
      return next;
    });
  };

  const cartEntries = Object.entries(cart)
    .map(([id, qty]) => {
      const item = POS_MENU_ITEMS.find((m) => m.id === id);
      return item ? { ...item, qty } : null;
    })
    .filter(Boolean);

  const totalItems = cartEntries.reduce((s, e) => s + e.qty, 0);
  const subtotal = cartEntries.reduce((s, e) => s + e.price * e.qty, 0);
  const vat = Math.round(subtotal * 0.13);
  const grandTotal = subtotal + vat;

  const handleSendKot = () => {
    if (!cartEntries.length) return;
    onSendOrder?.({
      name: orderType === 'Dine In' ? 'Table 07' : orderType,
      type: orderType,
      items: cartEntries.map((e) => [e.name, e.qty]),
      amount: grandTotal,
    });
    setCart({});
    setSent(true);
    setShowMobileBill(false);
    setTimeout(() => setSent(false), 2600);
  };

  return (
    <section id="pos" className="border-b border-line bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeUp className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-lg">
            <SectionBadge>Point of Sale</SectionBadge>
            <h2 className="mt-3 font-display text-[1.75rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink sm:text-[2.25rem]">
              Simple billing built for rush hours
            </h2>
          </div>

          {/* Minimal order-type underline tabs */}
          <div className="no-scrollbar flex gap-1 overflow-x-auto rounded-full bg-[#F3F8F7] p-1 text-xs font-semibold self-start sm:self-auto">
            {POS_ORDER_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setOrderType(type)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 transition ${orderType === type
                  ? 'bg-white text-teal shadow-xs'
                  : 'text-ink-muted hover:text-ink'
                  }`}
              >
                {type}
              </button>
            ))}
          </div>
        </FadeUp>

        {/* Clean Single-Border POS Canvas */}
        <FadeUp delay={0.05} className="mt-8 overflow-hidden rounded-[24px] border border-line bg-white shadow-[0_20px_50px_-32px_rgba(15,29,34,0.2)]">
          <div className="lg:grid lg:grid-cols-12">
            {/* LEFT: Real-Photo Menu Grid (Zero Emojis) */}
            <div className="p-4 sm:p-6 lg:col-span-8 lg:border-r lg:border-line">
              <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
                <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
                  {POS_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${category === cat
                        ? 'bg-teal text-white'
                        : 'bg-[#F4F8F7] text-ink-muted hover:text-ink'
                        }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                <span className="hidden text-xs font-medium text-ink-subtle sm:inline">
                  Table 07 · Floor A
                </span>
              </div>

              {/* Clean Responsive Grid — 1-col list on tiny phones, 2-col crisp photo cards on sm+ */}
              <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
                {visibleItems.map((item) => {
                  const qty = cart[item.id] || 0;
                  return (
                    <div
                      key={item.id}
                      className={`group flex items-center gap-3.5 rounded-2xl border p-2.5 transition sm:p-3 ${qty > 0
                        ? 'border-teal/40 bg-[#F4FAF9]'
                        : 'border-line bg-white hover:border-mint-deep'
                        }`}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-20 w-20 shrink-0 rounded-xl object-cover sm:h-[84px] sm:w-[84px]"
                      />

                      <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch py-0.5">
                        <div>
                          <p className="truncate font-display text-[13.5px] font-bold text-ink">
                            {item.name}
                          </p>
                          <p className="mt-0.5 truncate text-[11px] text-ink-muted">
                            {item.desc}
                          </p>
                        </div>

                        <div className="mt-2 flex items-center justify-between gap-2">
                          <span className="num text-xs font-bold text-teal">
                            NPR {item.price}
                          </span>

                          {qty > 0 ? (
                            <div className="flex items-center gap-1 rounded-full bg-white p-0.5 ring-1 ring-mint-deep">
                              <button
                                type="button"
                                onClick={() => decItem(item.id)}
                                aria-label={`Remove one ${item.name}`}
                                className="grid h-6 w-6 place-items-center rounded-full bg-mint text-xs font-bold text-teal"
                              >
                                −
                              </button>
                              <span className="num w-4 text-center text-[11px] font-bold text-ink">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => addItem(item.id)}
                                aria-label={`Add one ${item.name}`}
                                className="grid h-6 w-6 place-items-center rounded-full bg-teal text-xs font-bold text-white"
                              >
                                +
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => addItem(item.id)}
                              className="rounded-full bg-mint-soft px-3 py-1 text-[11px] font-semibold text-teal transition hover:bg-teal hover:text-white active:scale-95"
                            >
                              Add
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* RIGHT: Clean Receipt Summary (Always visible on lg+, toggleable on mobile) */}
            <div
              className={`flex flex-col justify-between bg-[#F9FCFB] p-5 sm:p-6 lg:col-span-4 ${showMobileBill ? 'block border-t border-line' : 'hidden lg:flex'
                }`}
            >
              <div>
                <div className="flex items-center justify-between border-b border-dashed border-mint-deep pb-3">
                  <div>
                    <p className="font-display text-sm font-bold text-ink">
                      {orderType} · Table 07
                    </p>
                    <p className="text-[11px] text-ink-muted">Order summary</p>
                  </div>
                  <span className="num text-[11px] font-semibold text-teal">
                    {totalItems} item{totalItems === 1 ? '' : 's'}
                  </span>
                </div>

                <div className="mt-4 min-h-[150px] space-y-2.5">
                  {cartEntries.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-10 text-center">
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-mint-soft text-teal">
                        <CheckIcon className="h-4 w-4" />
                      </span>
                      <p className="mt-2.5 text-xs font-semibold text-ink">
                        {sent ? 'Order sent to kitchen' : 'No items yet'}
                      </p>
                      <p className="mt-0.5 text-[11px] text-ink-muted">
                        Tap Add on any dish to start a bill.
                      </p>
                    </div>
                  ) : (
                    cartEntries.map((entry) => (
                      <div
                        key={entry.id}
                        className="flex items-center justify-between gap-2 text-xs"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <img
                            src={entry.image}
                            alt={entry.name}
                            className="h-8 w-8 shrink-0 rounded-lg object-cover"
                          />
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-ink">{entry.name}</p>
                            <p className="num text-[10.5px] text-ink-muted">
                              {entry.qty} × NPR {entry.price}
                            </p>
                          </div>
                        </div>
                        <span className="num shrink-0 font-semibold text-ink">
                          NPR {(entry.price * entry.qty).toLocaleString()}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="mt-5 border-t border-dashed border-mint-deep pt-4">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-ink-muted">
                    <span>Subtotal</span>
                    <span className="num font-medium text-ink">
                      NPR {subtotal.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-ink-muted">
                    <span>VAT (13%)</span>
                    <span className="num font-medium text-ink">
                      NPR {vat.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-line pt-2.5">
                    <span className="font-display text-sm font-bold text-ink">Total</span>
                    <span className="num font-display text-lg font-extrabold text-teal">
                      NPR {grandTotal.toLocaleString()}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSendKot}
                  disabled={!cartEntries.length}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-teal py-3 text-sm font-semibold text-white transition hover:bg-teal-dark disabled:opacity-40 active:scale-[0.98]"
                >
                  {sent ? 'Sent to Kitchen' : 'Send to Kitchen'}
                  {!sent && <ArrowRightIcon className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile compact sticky footer bar inside POS */}
          <div className="flex items-center justify-between gap-3 border-t border-line bg-[#F6FBFA] px-4 py-3 lg:hidden">
            <button
              type="button"
              onClick={() => setShowMobileBill((v) => !v)}
              className="text-left"
            >
              <p className="text-[11px] font-medium text-ink-muted">
                {totalItems} item{totalItems === 1 ? '' : 's'} ·{' '}
                <span className="text-teal underline underline-offset-2">
                  {showMobileBill ? 'Hide bill' : 'View bill'}
                </span>
              </p>
              <p className="num font-display text-base font-extrabold text-ink">
                NPR {grandTotal.toLocaleString()}
              </p>
            </button>

            <button
              type="button"
              onClick={handleSendKot}
              disabled={!cartEntries.length}
              className="inline-flex items-center gap-1.5 rounded-full bg-teal px-5 py-2.5 text-xs font-semibold text-white disabled:opacity-40 active:scale-95"
            >
              {sent ? 'Sent' : 'Send KOT'}
              {!sent && <ArrowRightIcon className="h-3.5 w-3.5" />}
            </button>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
