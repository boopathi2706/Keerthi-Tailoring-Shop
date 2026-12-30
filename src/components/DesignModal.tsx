import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { type BlouseDesign } from '../data/designs';

interface DesignModalProps {
  design: BlouseDesign | null;
  onClose: () => void;
}

export function DesignModal({ design, onClose }: DesignModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [design?.id]);

  useEffect(() => {
    if (!design) return;
    const total = design.variants.length;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && total > 1) {
        setActiveIndex((prev) => (prev + 1) % total);
      } else if (e.key === 'ArrowLeft' && total > 1) {
        setActiveIndex((prev) => (prev - 1 + total) % total);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [design, onClose]);

  const activeVariant = design?.variants[activeIndex] ?? design?.variants[0];
  const totalVariants = design?.variants.length ?? 0;

  return (
    <AnimatePresence>
      {design && activeVariant && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/80 p-3 sm:p-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={design.title}
        >
          <motion.div
            initial={prefersReducedMotion ? false : { scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-ivory shadow-2xl border border-gold/25"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-charcoal shadow-sm transition-colors hover:bg-white hover:text-gold"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Main image viewer */}
            <div className="relative flex-1 min-h-0 bg-ivory-warm flex items-center justify-center overflow-hidden">
              <img
                key={activeVariant.id}
                src={activeVariant.src}
                alt={`${activeVariant.label} — Bespoke designer blouse`}
                className="max-h-[64vh] sm:max-h-[68vh] w-auto max-w-full object-contain"
              />

              {totalVariants > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => (prev - 1 + totalVariants) % totalVariants)
                    }
                    aria-label="Previous view"
                    className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-charcoal shadow-md transition-all hover:bg-white hover:text-gold"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => (prev + 1) % totalVariants)
                    }
                    aria-label="Next view"
                    className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-charcoal shadow-md transition-all hover:bg-white hover:text-gold"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Info & Variant Thumbnail Strip */}
            <div className="border-t border-gold/15 bg-ivory px-5 py-4 sm:px-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-editorial text-2xl font-medium text-charcoal">
                    {activeVariant.label}
                  </h3>
                  <p className="text-xs uppercase tracking-[0.2em] text-gold mt-0.5">
                    {design.title} &middot; View {activeIndex + 1} of {totalVariants}
                  </p>
                </div>
                <span className="hidden sm:inline-flex rounded-full border border-sage/30 bg-sage/10 px-3.5 py-1 text-xs font-medium text-sage-dark">
                  Keerthi Bespoke
                </span>
              </div>

              {totalVariants > 1 && (
                <div className="mt-3.5 flex items-center gap-2.5 overflow-x-auto pb-1">
                  {design.variants.map((variant, idx) => {
                    const isSelected = idx === activeIndex;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Show ${variant.label}`}
                        className={`group relative shrink-0 overflow-hidden rounded-xl border-2 transition-all duration-200 ${
                          isSelected
                            ? 'border-sage ring-2 ring-sage/25'
                            : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={variant.src}
                          alt={variant.label}
                          loading="lazy"
                          decoding="async"
                          className="h-14 w-12 object-cover object-top"
                        />
                        <span
                          className={`block text-[10px] font-medium py-0.5 text-center ${
                            isSelected
                              ? 'bg-sage text-white'
                              : 'bg-ivory-warm text-charcoal-muted'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
