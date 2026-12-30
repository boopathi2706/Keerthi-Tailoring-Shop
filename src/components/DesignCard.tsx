import { motion, useReducedMotion } from 'framer-motion';
import { Eye, Layers } from 'lucide-react';
import { type BlouseDesign } from '../data/designs';

interface DesignCardProps {
  design: BlouseDesign;
  index?: number;
  onSelect?: (design: BlouseDesign) => void;
}

export function DesignCard({ design, index = 0, onSelect }: DesignCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const variantCount = design.variants.length;

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.55,
        delay: Math.min((index % 4) * 0.07, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex flex-col"
    >
      <button
        type="button"
        onClick={() => onSelect?.(design)}
        className="relative w-full overflow-hidden rounded-2xl bg-ivory-warm border border-gold/15 shadow-soft text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
        aria-label={`View ${design.title} (${variantCount} ${variantCount === 1 ? 'photo' : 'photos'})`}
      >
        <div className="aspect-[3/4] w-full overflow-hidden bg-ivory-warm">
          <img
            src={design.coverSrc}
            alt={`${design.title} — Bespoke designer blouse`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>

        {/* Subtle luxury hover overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {variantCount > 1 && (
          <div className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-ivory/90 px-2.5 py-1 text-[11px] font-medium text-charcoal shadow-sm backdrop-blur-sm">
            <Layers className="h-3 w-3 text-gold" />
            <span>{variantCount} Views</span>
          </div>
        )}

        <div className="pointer-events-none absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-charcoal shadow-sm opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          <Eye className="h-4 w-4 text-gold" />
        </div>
      </button>

      <div className="mt-3 flex items-center justify-between px-1">
        <div>
          <h3 className="font-editorial text-lg font-medium text-charcoal tracking-wide">
            {design.title}
          </h3>
          <p className="text-xs uppercase tracking-[0.18em] text-charcoal-muted">
            {design.code}
          </p>
        </div>
        <span className="h-1.5 w-1.5 rounded-full bg-peach" aria-hidden="true" />
      </div>
    </motion.article>
  );
}
