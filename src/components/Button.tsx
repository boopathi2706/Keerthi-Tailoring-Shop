import { type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface ButtonProps {
  children: ReactNode;
  variant?: 'sage' | 'gold' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  ariaLabel?: string;
}

export function Button({
  children,
  variant = 'sage',
  size = 'md',
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  ariaLabel,
}: ButtonProps) {
  const prefersReducedMotion = useReducedMotion();

  const variantClasses = {
    sage: 'bg-sage text-white hover:bg-sage-dark shadow-sm border border-sage',
    gold: 'bg-gold text-white hover:bg-gold-dark shadow-sm border border-gold',
    outline:
      'bg-transparent text-charcoal border border-gold/50 hover:border-gold hover:bg-gold/5',
    ghost: 'bg-transparent text-charcoal hover:bg-charcoal/5 border border-transparent',
  }[variant];

  const sizeClasses = {
    sm: 'px-4 py-2 text-xs tracking-wider',
    md: 'px-6 py-3 text-sm tracking-wide',
    lg: 'px-8 py-3.5 text-sm md:text-base tracking-wide',
  }[size];

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      whileHover={prefersReducedMotion || disabled ? undefined : { y: -1 }}
      whileTap={prefersReducedMotion || disabled ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2 focus-visible:ring-offset-ivory disabled:opacity-45 disabled:pointer-events-none ${variantClasses} ${sizeClasses} ${className}`}
    >
      {children}
    </motion.button>
  );
}
