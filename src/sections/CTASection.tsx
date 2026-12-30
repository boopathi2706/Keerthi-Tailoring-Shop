import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';

export function CTASection() {
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-20 md:py-24 bg-ivory">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-gold/25 bg-white px-6 py-14 sm:px-12 sm:py-16 text-center shadow-card"
        >
          {/* Subtle peach & sage corner flourishes */}
          <div
            className="pointer-events-none absolute -top-16 -left-16 h-48 w-48 rounded-full bg-peach/20 blur-2xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-sage/15 blur-2xl"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-gold">
              Keerthi Tailoring Shop
            </span>

            <h2 className="mt-3 font-editorial text-3xl sm:text-5xl font-medium text-charcoal leading-tight">
              Your Perfect Blouse Begins Here.
            </h2>

            <p className="mt-4 text-sm sm:text-base text-charcoal-muted leading-relaxed">
              Discover designs that reflect your style and elegance.
            </p>

            <div className="mt-8 flex justify-center">
              <Button
                variant="sage"
                size="lg"
                onClick={() => navigate('/collections')}
              >
                <span>Explore Our Collection</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
