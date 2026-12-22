import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRightIcon, SwostroWordmark } from './SwostroSvgs';
import { EASE_PREMIUM } from './MotionPrimitives';

const DEMO_URL = 'https://app.swostro.com/login';

const CLIP_CLOSED = 'circle(0% at 92% 4%)';
const CLIP_OPEN = 'circle(150% at 92% 4%)';

const DESKTOP_NAV = [
  { label: 'Features', page: 'home', href: '#features' },
  { label: 'Pricing', page: 'home', href: '#pricing' },
  { label: 'Tutorials', page: 'home', href: '#tutorials' },
  { label: 'Contact', page: 'home', href: '#contact' },
];

const MOBILE_NAV = [
  { label: 'Home', page: 'home', href: '#home' },
  { label: 'Features', page: 'home', href: '#features' },
  { label: 'Pricing', page: 'home', href: '#pricing' },
  { label: 'Tutorials', page: 'home', href: '#tutorials' },
  { label: 'About', page: 'home', href: '#about' },
  { label: 'Contact', page: 'home', href: '#contact' },
];

export default function Header({ currentPage, onNavigate, onFreeTrial }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = (page, href) => (e) => {
    e?.preventDefault?.();
    const wasOpen = open;
    setOpen(false);
    setTimeout(
      () => {
        if (page === 'pricing') onNavigate('pricing');
        else onNavigate('home', href);
      },
      wasOpen ? 160 : 0
    );
  };

  const handleTrial = (e) => {
    e?.preventDefault?.();
    const wasOpen = open;
    setOpen(false);
    setTimeout(() => {
      if (onFreeTrial) onFreeTrial();
      else onNavigate('home', '#contact');
    }, wasOpen ? 160 : 0);
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 hidden px-6 pt-3.5 lg:block xl:px-10">
        <div
          className={`pointer-events-auto mx-auto grid h-[54px] max-w-5xl grid-cols-[1fr_auto_1fr] items-center gap-4 rounded-full border px-4 transition-all duration-300 xl:px-5 ${
            scrolled
              ? 'border-[#D9E6E4] bg-white shadow-[0_12px_36px_-18px_rgba(15,45,48,0.28)]'
              : 'border-white/80 bg-white/95 shadow-[0_10px_30px_-16px_rgba(15,45,48,0.25)] backdrop-blur-md'
          }`}
        >
          <button
            type="button"
            onClick={go('home', '#home')}
            aria-label="Swostro home"
            className="w-fit rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal"
          >
            <SwostroWordmark className="h-7 xl:h-8" />
          </button>

          <nav aria-label="Desktop navigation" className="flex items-center gap-0.5">
            {DESKTOP_NAV.map((link) => {
              const active = link.href === '#pricing' && currentPage === 'pricing';
              return (
                <button
                  key={link.label}
                  type="button"
                  onClick={active ? go('pricing') : go(link.page, link.href)}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors ${
                    active
                      ? 'bg-[#E9F5F3] text-teal'
                      : 'text-[#32484E] hover:bg-[#F2F7F6] hover:text-teal'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center justify-end gap-3.5 xl:gap-4">
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap text-[13px] font-semibold text-[#32484E] transition hover:text-teal"
            >
              Live Demo
            </a>
            <button
              type="button"
              onClick={handleTrial}
              className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-teal px-4 py-2 text-[12.5px] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(21,89,109,0.5)] transition hover:bg-teal-dark"
            >
              Start Free Trial
              <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </header>
      {/*
        DESKTOP (lg+): Full-width docked frosted-glass bar aligned to the exact max-w-7xl hero grid.
                       Brand + links grouped cleanly on the left; crisp Demo + Free Trial pill on the right.
        MOBILE (< lg): Seamlessly blended at top (scroll=0), morphs to a glassy floating pill on scroll.
      */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 lg:hidden ${
          scrolled ? 'px-3 pt-2.5 sm:px-6' : 'px-3 pt-2.5 sm:px-4'
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between transition-all duration-300 ${
            scrolled
              ? 'glass-strong h-[54px] rounded-full px-3 sm:h-[58px]'
              : 'glass-strong h-[56px] rounded-full px-3.5 sm:h-[60px]'
          }`}
        >
          {/* Left Group: Brand + Vertical Divider + Nav Links (balanced, zero dead center void) */}
          <div className="flex items-center lg:gap-7">
            <button
              type="button"
              onClick={go('home', '#home')}
              aria-label="Swostro home"
              className="shrink-0"
            >
              <SwostroWordmark className="h-8 sm:h-9 lg:h-[38px]" />
            </button>

            <span aria-hidden="true" className="hidden h-5 w-px bg-[#D7E4E2] lg:block" />

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
              {DESKTOP_NAV.map((link) => {
                const active = link.page === 'pricing' && currentPage === 'pricing';
                return (
                  <button
                    key={link.label}
                    type="button"
                    onClick={go(link.page, link.href)}
                    className={`rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-all ${
                      active
                        ? 'bg-[#E9F5F3] font-semibold text-teal'
                        : 'text-ink-muted hover:bg-black/[0.035] hover:text-ink'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right Group: Clean Demo Text Link + Sleek Pill CTA */}
          <div className="hidden items-center gap-5 lg:flex">
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13.5px] font-semibold text-ink-muted transition hover:text-teal"
            >
              Live Demo
            </a>
            <button
              type="button"
              onClick={handleTrial}
              className="group inline-flex items-center gap-2 rounded-full bg-teal px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_8px_20px_-10px_rgba(21,89,109,0.55)] transition hover:-translate-y-0.5 hover:bg-teal-dark"
            >
              Start Free Trial
              <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className={`grid h-9 w-9 place-items-center rounded-full text-teal transition active:scale-95 lg:hidden ${
              scrolled ? 'bg-mint-soft/90' : 'bg-mint/85'
            }`}
          >
            <span className="flex flex-col gap-[4px]">
              <i className="block h-[2px] w-4 rounded-full bg-teal" />
              <i className="block h-[2px] w-4 rounded-full bg-teal" />
              <i className="block h-[2px] w-2.5 self-end rounded-full bg-teal" />
            </span>
          </button>
        </div>
      </header>

      {/* Mobile Circular Reveal Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-[#F6FBFA]/95 px-5 backdrop-blur-2xl lg:hidden"
            style={{
              paddingTop: 'max(.75rem, env(safe-area-inset-top))',
              paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))',
            }}
            initial={{ clipPath: CLIP_CLOSED }}
            animate={{ clipPath: CLIP_OPEN }}
            exit={{ clipPath: CLIP_CLOSED }}
            transition={{ duration: 0.48, ease: EASE_PREMIUM }}
          >
            <div className="relative flex h-14 shrink-0 items-center justify-between border-b border-mint-deep/60 pb-3">
              <SwostroWordmark className="h-8" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid h-9 w-9 place-items-center rounded-full bg-white text-teal shadow-xs active:scale-95"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>

            <nav className="relative mt-2" aria-label="Mobile">
              {MOBILE_NAV.map((link, i) => {
                const isActive = link.page === 'pricing' && currentPage === 'pricing';
                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    onClick={go(link.page, link.href)}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.34, ease: EASE_PREMIUM, delay: 0.12 + i * 0.035 }}
                    className={`group flex min-h-[48px] items-center justify-between border-b border-mint-deep/50 py-2 text-[1rem] transition-colors ${
                      isActive ? 'font-semibold text-teal' : 'font-medium text-ink hover:text-teal'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowRightIcon className="h-4 w-4 text-teal/65 transition-transform group-active:translate-x-1" />
                  </motion.a>
                );
              })}
            </nav>

            <motion.div
              className="relative mt-auto flex flex-col gap-2.5 pt-7"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, ease: EASE_PREMIUM, delay: 0.34 }}
            >
              <button
                type="button"
                onClick={handleTrial}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-teal px-6 text-sm font-semibold text-white active:scale-[0.98]"
              >
                Start Free Trial
                <ArrowRightIcon className="h-4 w-4" />
              </button>
              <a
                href={DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full border border-mint-deep bg-white px-6 text-sm font-semibold text-teal active:scale-[0.98]"
              >
                Try Live Demo
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
