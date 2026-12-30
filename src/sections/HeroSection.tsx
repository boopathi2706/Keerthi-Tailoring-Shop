import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { HERO_DESIGN } from '../data/designs';

export function HeroSection() {
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  const scrollToCraft = () => {
    const el = document.getElementById('tailoring-story');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative min-h-[92vh] lg:min-h-screen flex items-center overflow-hidden bg-ivory pt-24 pb-16 md:pt-28 md:pb-20">
      {/* Subtle decorative boutique accents */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-peach/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-sage/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Copy */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/70 px-4 py-1.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.26em] text-gold shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              <span>THE ART OF PERFECT FIT</span>
            </div>

            <h1 className="mt-6 font-editorial text-5xl sm:text-6xl lg:text-7xl font-medium text-charcoal leading-[1.06] tracking-tight">
              Every Stitch{' '}
              <span className="italic font-normal text-gold">Tells a Story.</span>
            </h1>

            <p className="mt-6 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-charcoal-muted leading-relaxed">
              Crafting beautiful blouse designs with passion, precision and
              timeless elegance.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Button
                variant="sage"
                size="lg"
                onClick={() => navigate('/collections')}
                className="w-full sm:w-auto"
              >
                <span>Explore Collections</span>
                <ArrowRight className="h-4 w-4" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={scrollToCraft}
                className="w-full sm:w-auto"
              >
                Discover Our Craft
              </Button>
            </div>

            {/* Subtle boutique trust strip */}
            <div className="mt-12 flex flex-wrap items-center justify-center lg:justify-start gap-x-8 gap-y-3 border-t border-gold/15 pt-6 text-xs uppercase tracking-[0.18em] text-charcoal-muted">
              <span>Bespoke Tailoring</span>
              <span className="h-1 w-1 rounded-full bg-peach" aria-hidden="true" />
              <span>Handcrafted Zari &amp; Embroidery</span>
              <span className="h-1 w-1 rounded-full bg-peach" aria-hidden="true" />
              <span>Made-to-Measure Fit</span>
            </div>
          </motion.div>

          {/* Editorial Hero Visual */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-md">
              {/* Decorative offset frame */}
              <div
                className="absolute -inset-3 rounded-[2rem] border border-gold/30 translate-x-2 translate-y-2 pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-5 -left-5 h-24 w-24 rounded-full bg-peach/30 blur-xl pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative overflow-hidden rounded-[1.75rem] bg-ivory-warm border border-gold/20 shadow-card">
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={HERO_DESIGN.coverSrc}
                    alt="Handcrafted designer Indian blouse from Keerthi Tailoring Shop"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                {/* Minimal editorial caption pill */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-white/40 bg-ivory/90 px-4 py-3 backdrop-blur-md shadow-sm">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-gold font-semibold">
                      Signature Atelier
                    </p>
                    <p className="font-editorial text-base font-medium text-charcoal">
                      {HERO_DESIGN.title}
                    </p>
                  </div>
                  <span className="rounded-full bg-sage/15 px-3 py-1 text-[11px] font-medium text-sage-dark">
                    Couture Fit
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
