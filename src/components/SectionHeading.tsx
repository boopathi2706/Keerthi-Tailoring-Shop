import { motion, useReducedMotion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
}: SectionHeadingProps) {
  const prefersReducedMotion = useReducedMotion();
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`${isCentered ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-xl'} ${className}`}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2.5 mb-3 ${
            isCentered ? 'justify-center' : 'justify-start'
          }`}
        >
          <span className="h-px w-6 bg-gold/60" aria-hidden="true" />
          <span className="text-xs font-medium uppercase tracking-[0.24em] text-gold">
            {eyebrow}
          </span>
          <span className="h-px w-6 bg-gold/60" aria-hidden="true" />
        </div>
      )}

      <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium text-charcoal leading-[1.12] tracking-tight">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-sm sm:text-base text-charcoal-muted leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
