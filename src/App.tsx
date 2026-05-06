import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import PricingSection from './components/PricingSection';
import ScreenshotsSection from './components/ScreenshotsSection';
import TestimonialsSection from './components/TestimonialsSection';
import ComparisonSection from './components/ComparisonSection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { FloatingWhatsAppButton, MobileStickyDemoButton } from './components/FloatingActions';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timeout = window.setTimeout(() => setIsLoading(false), 900);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <AnimatePresence>
        {isLoading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(37,99,235,0.18),_transparent_35%),linear-gradient(180deg,#f8fbff_0%,#edf5ff_100%)]"
          >
            <div className="glass-card flex flex-col items-center gap-4 px-8 py-7">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 animate-bounce rounded-full bg-blue-600 [animation-delay:-0.2s]" />
                <span className="h-3 w-3 animate-bounce rounded-full bg-cyan-500 [animation-delay:-0.1s]" />
                <span className="h-3 w-3 animate-bounce rounded-full bg-emerald-500" />
              </div>
              <p className="text-sm font-extrabold uppercase tracking-[0.28em] text-blue-700">Loading BizLink</p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <PricingSection />
        <ScreenshotsSection />
        <TestimonialsSection />
        <ComparisonSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
      <MobileStickyDemoButton />
    </div>
  );
}
