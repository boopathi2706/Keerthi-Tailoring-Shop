import { motion, useReducedMotion } from 'framer-motion';
import { Scissors, Ruler, Sparkles, Award } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

const CRAFT_PILLARS = [
  {
    icon: Scissors,
    title: 'Precision Cutting',
    description:
      'Every silk, velvet, and brocade panel is cut with balanced grain alignment for natural drape and poise.',
  },
  {
    icon: Ruler,
    title: 'Perfect Measurements',
    description:
      'Thoughtful, individualized sizing that contours gracefully to your posture without compromising comfort.',
  },
  {
    icon: Sparkles,
    title: 'Expert Stitching',
    description:
      'Reinforced seams, clean darts, and refined piping crafted by experienced artisans who know couture.',
  },
  {
    icon: Award,
    title: 'Beautiful Finishing',
    description:
      'Delicate hand-tacked borders, custom dori ties, and crisp pressing that elevate every silhouette.',
  },
];

export function CraftSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="our-craft" className="py-20 md:py-28 bg-ivory-warm border-y border-gold/15">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Craftsmanship"
          title="Passion in Every Stitch."
          subtitle="Behind every Keerthi blouse is hours of quiet dedication—combining time-honored Indian tailoring with refined modern silhouettes."
        />

        <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {CRAFT_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group rounded-2xl border border-gold/15 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold/35"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ivory-warm text-gold border border-gold/20 transition-colors duration-300 group-hover:bg-sage group-hover:text-white group-hover:border-sage">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>

                <h3 className="mt-6 font-editorial text-2xl font-medium text-charcoal">
                  {pillar.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-charcoal-muted">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
