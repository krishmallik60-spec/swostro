import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { EASE_PREMIUM, ScrollProgressBar } from './components/MotionPrimitives';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import QrOrderingSection from './components/QrOrderingSection';
import HowItWorksSection from './components/HowItWorksSection';
import PricingSection from './components/PricingSection';
import TutorialsSection from './components/TutorialsSection';
import FaqSection from './components/FaqSection';
import CtaContactFooter, { RedesignedFooter } from './components/CtaContactFooter';
import PricingPage from './components/PricingPage';

function getInitialPage() {
  if (typeof window === 'undefined') return 'home';
  return window.location.hash === '#/pricing' || window.location.hash === '#pricing'
    ? 'pricing'
    : 'home';
}

export default function App() {
  const [page, setPage] = useState(getInitialPage);
  const [toast, setToast] = useState(null);
  const [prefillMessage, setPrefillMessage] = useState('');

  useEffect(() => {
    const onHashChange = () => {
      setPage(
        window.location.hash === '#/pricing' || window.location.hash === '#pricing'
          ? 'pricing'
          : 'home'
      );
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback((targetPage, sectionHash) => {
    if (targetPage === 'pricing') {
      window.location.hash = '#/pricing';
      setPage('pricing');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setPage('home');
    if (sectionHash) {
      if (window.location.hash === '#/pricing' || window.location.hash === '#pricing') {
        window.history.replaceState(null, '', sectionHash);
      }
      setTimeout(() => {
        const el = document.querySelector(sectionHash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 90);
    } else {
      window.location.hash = '';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleFreeTrial = useCallback(() => {
    setPrefillMessage("Hi Swostro team, I'd like to start a free trial for my restaurant.");
    handleNavigate('home', '#contact');
  }, [handleNavigate]);

  const handleSelectPlan = useCallback(
    (msg) => {
      setPrefillMessage(msg);
      handleNavigate('home', '#contact');
    },
    [handleNavigate]
  );

  const showToast = useCallback((text) => {
    setToast(text);
    setTimeout(() => {
      setToast((prev) => (prev === text ? null : prev));
    }, 3000);
  }, []);

  const handleNewOrder = useCallback(
    (payload) => {
      showToast(
        `${payload.name} sent to kitchen · NPR ${payload.amount.toLocaleString()}`
      );
    },
    [showToast]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-ink">
        <ScrollProgressBar />
        <Header
          currentPage={page}
          onNavigate={handleNavigate}
          onFreeTrial={handleFreeTrial}
        />

        <AnimatePresence mode="wait">
          {page === 'home' ? (
            <motion.main
              key="home-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24, ease: EASE_PREMIUM }}
            >
              <HeroSection onFreeTrial={handleFreeTrial} />
              <FeaturesSection />
              <QrOrderingSection onPlaceQrOrder={handleNewOrder} />
              <HowItWorksSection />
              <PricingSection
                onComparePlans={() => handleNavigate('pricing')}
                onAccounting={() =>
                  handleSelectPlan("Hi Swostro team, I'd like to sign up for Accounting.")
                }
              />
              <TutorialsSection />
              <FaqSection />
              <CtaContactFooter
                prefillMessage={prefillMessage}
                onClearPrefill={() => setPrefillMessage('')}
                onNavigate={handleNavigate}
                onFreeTrial={handleFreeTrial}
              />
            </motion.main>
          ) : (
            <motion.main
              key="pricing-page"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE_PREMIUM }}
            >
              <PricingPage
                onSelectPlan={handleSelectPlan}
                onGoHome={() => handleNavigate('home', '#features')}
              />
              <RedesignedFooter onNavigate={handleNavigate} waveBg="#FFFFFF" />
            </motion.main>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              className="fixed left-1/2 top-24 z-[60] -translate-x-1/2 px-4"
            >
              <div className="flex items-center gap-2 whitespace-nowrap rounded-full bg-teal px-5 py-2.5 text-xs font-semibold text-white shadow-float">
                <span>{toast}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
