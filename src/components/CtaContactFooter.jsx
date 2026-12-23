import ContactDetails from './ContactDetails';
import DemoContactLink from './DemoContactLink';
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRightIcon, CheckIcon, CustomIcon, SwostroWordmark, WaveSeparator } from './SwostroSvgs';
import { EASE_PREMIUM, FadeUp, SectionBadge } from './MotionPrimitives';

const FOOTER_COLS = [
  {
    title: 'Product',
    links: [
      { label: 'Features', page: 'home', href: '#features' },
      { label: 'Pricing', page: 'pricing', href: '#/pricing' },
      { label: 'Tutorials', page: 'home', href: '#tutorials' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', page: 'home', href: '#about' },
      { label: 'Contact', page: 'home', href: '#contact' },
      { label: 'Live Demo', demo: true, href: '#contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'FAQ', page: 'home', href: '#faqs' },
      { label: 'Free Trial', external: true, href: 'https://app.swostro.com/signup' },
    ],
  },
];

// Preserved exact Footer structure from swostro-react/src/components/Footer.jsx
export function RedesignedFooter({ onNavigate, waveBg = '#FFFFFF' }) {
  const go = (page, href) => (e) => {
    e.preventDefault();
    if (page === 'pricing') onNavigate('pricing');
    else onNavigate('home', href);
  };

  return (
    <footer className="relative" style={{ backgroundColor: waveBg }}>
      <WaveSeparator fill="#05262C" bg={waveBg} variant={3} />
      <div
        className="text-white/70"
        style={{
          background: '#05262C',
          paddingBottom: 'max(2rem, env(safe-area-inset-bottom))',
        }}
      >
        <div className="mx-auto max-w-7xl px-5 pb-2 pt-4 sm:px-8 lg:px-10">
          <div className="grid gap-10 border-b border-white/10 pb-10 sm:grid-cols-3 lg:grid-cols-5">
            <div className="sm:col-span-3 lg:col-span-2">
              <a
                href="#home"
                onClick={go('home', '#home')}
                className="inline-flex items-center gap-2.5 text-2xl font-extrabold tracking-tight text-white"
              >
                <SwostroWordmark dark />
              </a>
              <p className="mt-4 max-w-xs text-[15px] font-medium leading-relaxed">
                Restaurant management software for modern restaurants.
              </p>
            </div>

            {FOOTER_COLS.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h3 className="text-sm font-extrabold text-white">{col.title}</h3>
                <ul className="mt-4 space-y-1">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.demo ? (
                        <DemoContactLink className="inline-block py-1.5 text-[15px] font-medium transition hover:text-white">
                          {link.label}
                        </DemoContactLink>
                      ) : link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block py-1.5 text-[15px] font-medium transition hover:text-white"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <a
                          href={link.href}
                          onClick={go(link.page, link.href)}
                          className="inline-block py-1.5 text-[15px] font-medium transition hover:text-white"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="flex flex-col items-center justify-between gap-3 pt-6 text-xs font-medium sm:flex-row">
            <p>© {new Date().getFullYear()} Swostro. All rights reserved.</p>
            <a href="mailto:swostroadmin@gmail.com" className="py-2 transition hover:text-white">
              Contact support
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

const ABOUT_PILLARS = [
  {
    title: 'Built for Nepal',
    desc: 'Fonepay & NepalPay QR on bills, 13% VAT summaries, and Foodmandu/Pathao sync.',
  },
  {
    title: 'Fast onboarding',
    desc: 'Configure branches, menus, and print-ready table QR stands in minutes.',
  },
  {
    title: 'One calm system',
    desc: 'Counter POS, kitchen queue, inventory, and sales reports kept cleanly in sync.',
  },
];

export default function CtaContactFooter({
  prefillMessage,
  onClearPrefill,
  onNavigate,
}) {
  const [form, setForm] = useState({
    name: '',
    restaurant: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [showStickyCta, setShowStickyCta] = useState(false);

  useEffect(() => {
    if (prefillMessage) {
      setForm((prev) => ({ ...prev, message: prefillMessage }));
      onClearPrefill?.();
    }
  }, [prefillMessage, onClearPrefill]);

  useEffect(() => {
    const onScroll = () => {
      const contact = document.getElementById('contact');
      if (!contact) return;
      const rect = contact.getBoundingClientRect();
      setShowStickyCta(window.scrollY > 560 && rect.top > window.innerHeight * 0.65);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent('Swostro walkthrough request');
    const body = encodeURIComponent(
      `Name: ${form.name}\nRestaurant: ${form.restaurant}\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`
    );
    window.location.href = `mailto:swostroadmin@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <>
      {/* About Us — Full-Width Statement + 3-Col Pillar Grid */}
      <section id="about" className="border-b border-line bg-white site-section">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <FadeUp className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              <SectionBadge>About Us</SectionBadge>
              <h2 className="section-title mt-3">
                Practical software for everyday hospitality.
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-ink-muted sm:text-[0.98rem] lg:col-span-7 lg:max-w-2xl lg:justify-self-end">
              Swostro helps restaurants, cafés, and hospitality teams replace paper
              tickets and scattered spreadsheets with one calm, reliable operating system.
            </p>
          </FadeUp>

          <div className="mt-10 grid gap-4 border-t border-line pt-8 md:grid-cols-3">
            {ABOUT_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="flex items-start gap-3.5 rounded-2xl border border-mint-deep/65 bg-[#F7FBFA] p-5"
              >
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-teal text-white">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-ink">{pillar.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Width Contact Workspace */}
      <section id="contact" className="bg-white site-section">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:grid lg:grid-cols-12 lg:items-start lg:gap-12 lg:px-10">
          <FadeUp className="lg:col-span-5">
            <SectionBadge>Contact</SectionBadge>
            <h2 className="section-title mt-3">
              Book a live walkthrough
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
              Share your details to prepare an email to our team about a walkthrough.
            </p>

            <ContactDetails />
          </FadeUp>

          <FadeUp delay={0.06} className="mt-10 lg:col-span-7 lg:mt-0">
            <form
              onSubmit={handleSubmit}
              className="ui-surface space-y-4 p-5 sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-xs font-medium text-ink-muted">
                  Name
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15"
                  />
                </label>
                <label className="block text-xs font-medium text-ink-muted">
                  Restaurant
                  <input
                    required
                    type="text"
                    value={form.restaurant}
                    onChange={(e) => setForm({ ...form, restaurant: e.target.value })}
                    placeholder="Restaurant name"
                    className="mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15"
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-xs font-medium text-ink-muted">
                  Email
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@restaurant.com"
                    className="mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15"
                  />
                </label>
                <label className="block text-xs font-medium text-ink-muted">
                  Phone
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+977 98XXXXXXXX"
                    className="mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15"
                  />
                </label>
              </div>

              <label className="block text-xs font-medium text-ink-muted">
                Message
                <textarea
                  rows="3"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your restaurant"
                  className="mt-1.5 w-full resize-none rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15"
                />
              </label>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-teal-dark"
              >
                Open email draft
                <ArrowRightIcon className="h-4 w-4" />
              </button>

              {submitted && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: EASE_PREMIUM }}
                  role="status"
                  className="rounded-xl bg-mint px-4 py-3 text-center text-sm font-medium text-teal"
                >
                  Your email draft is ready. Please send it from your email app.
                </motion.p>
              )}
            </form>
          </FadeUp>
        </div>
      </section>

      <RedesignedFooter onNavigate={onNavigate} waveBg="#FFFFFF" />

      <motion.div
        initial={false}
        animate={showStickyCta ? { y: 0, opacity: 1 } : { y: 88, opacity: 0 }}
        transition={{ duration: 0.25, ease: EASE_PREMIUM }}
        className="fixed inset-x-4 z-40 lg:hidden"
        style={{ bottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
        aria-hidden={!showStickyCta}
      >
        <a href="https://app.swostro.com/signup"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-teal py-3.5 text-sm font-semibold text-white shadow-float"
        >
          Start Free Trial
          <ArrowRightIcon className="h-4 w-4" />
        </a>
      </motion.div>
    </>
  );
}
