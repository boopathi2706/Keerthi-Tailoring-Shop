interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const logoModules = import.meta.glob<string>('/{logo,public/logo}.{png,webp,svg}', {
  eager: true,
  import: 'default',
});

const resolvedLogoUrl = Object.values(logoModules)[0] ?? null;

export function BrandLogo({ className = '', size = 'md' }: BrandLogoProps) {
  const sizeClasses = {
    sm: 'h-16 sm:h-20 -my-3',
    md: 'h-20 sm:h-24 md:h-28 -my-4 md:-my-6',
    lg: 'h-28 md:h-36 -my-5 md:-my-7',
  }[size];

  if (resolvedLogoUrl) {
    return (
      <img
        src={resolvedLogoUrl}
        alt="Keerthi Tailoring Shop"
        className={`${sizeClasses} w-auto object-contain mix-blend-multiply select-none ${className}`}
      />
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <div className="flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-full border border-gold/40 bg-ivory-warm text-gold shadow-sm">
        <span className="font-editorial text-lg md:text-xl font-semibold tracking-tight">
          K
        </span>
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-editorial text-lg md:text-xl font-semibold tracking-wide text-charcoal">
          Keerthi
        </span>
        <span className="text-[10px] uppercase tracking-[0.22em] text-gold font-medium mt-0.5">
          Tailoring Shop
        </span>
      </div>
    </div>
  );
}
