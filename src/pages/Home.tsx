import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { DesignModal } from '../components/DesignModal';
import { type BlouseDesign } from '../data/designs';
import { BrandStorySection } from '../sections/BrandStorySection';
import { CraftSection } from '../sections/CraftSection';
import { CTASection } from '../sections/CTASection';
import { FeaturedCollection } from '../sections/FeaturedCollection';
import { HeroSection } from '../sections/HeroSection';
import { TailoringScrollSection } from '../sections/TailoringScrollSection';

export function Home() {
  const [selectedDesign, setSelectedDesign] = useState<BlouseDesign | null>(null);
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
      return;
    }

    const targetId = location.hash.replace('#', '');
    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);

    return () => window.clearTimeout(timer);
  }, [location.hash]);

  return (
    <motion.main
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <HeroSection />
      <TailoringScrollSection />
      <FeaturedCollection onSelectDesign={setSelectedDesign} />
      <CraftSection />
      <BrandStorySection />
      <CTASection />
      <DesignModal
        design={selectedDesign}
        onClose={() => setSelectedDesign(null)}
      />
    </motion.main>
  );
}
