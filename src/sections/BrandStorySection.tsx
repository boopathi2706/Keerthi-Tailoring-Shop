import { motion, useReducedMotion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { STORY_DESIGN_PRIMARY, STORY_DESIGN_SECONDARY } from '../data/designs';

export function BrandStorySection() {
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="py-20 md:py-28 bg-ivory overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Editorial Imagery */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="overflow-hidden rounded-3xl border border-gold/20 bg-ivory-warm shadow-card">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={STORY_DESIGN_PRIMARY.coverSrc}
                    alt="Intricate gold zari back neckline blouse crafted at Keerthi Tailoring Shop"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              {STORY_DESIGN_SECONDARY && (
                <div className="hidden sm:block absolute -bottom-8 -right-6 w-44 md:w-52 overflow-hidden rounded-2xl border-4 border-ivory bg-ivory-warm shadow-card">
                  <div className="aspect-[3/4] w-full overflow-hidden">
                    <img
                      src={STORY_DESIGN_SECONDARY.coverSrc}
                      alt="Designer blouse detail from Keerthi collection"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right: Story Copy */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="h-px w-6 bg-gold/60" aria-hidden="true" />
              <span className="text-xs font-medium uppercase tracking-[0.24em] text-gold">
                Our Story
              </span>
            </div>

            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium text-charcoal leading-[1.12]">
              Crafted with Love.{' '}
              <span className="italic font-normal text-gold">
                Stitched with Perfection.
              </span>
            </h2>

            <div className="mt-6 space-y-4 text-sm sm:text-base text-charcoal-muted leading-relaxed">
              <p>
                Keerthi Tailoring Shop is a dedicated boutique where creativity,
                traditional Indian craftsmanship, and modern blouse designs come
                together.
              </p>
              <p>
                We believe a blouse is never just an accompaniment—it is the
                heart of every saree ensemble. From timeless bridal heirloom
                pieces to effortless festive silhouettes, each garment is shaped
                around your individuality.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-6 border-y border-gold/15 py-6">
              <div>
                <p className="font-editorial text-3xl font-medium text-charcoal">
                  Bespoke
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-charcoal-muted">
                  Individualized Patterns
                </p>
              </div>
              <div>
                <p className="font-editorial text-3xl font-medium text-charcoal">
                  Artisanal
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-charcoal-muted">
                  Handcrafted Finishing
                </p>
              </div>
            </div>

            <div className="mt-8">
              <Button
                variant="gold"
                size="md"
                onClick={() => navigate('/collections')}
              >
                View Designer Gallery
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
