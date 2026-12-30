import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { DesignCard } from '../components/DesignCard';
import { DesignModal } from '../components/DesignModal';
import { Pagination } from '../components/Pagination';
import { SectionHeading } from '../components/SectionHeading';
import { ALL_DESIGNS, type BlouseDesign } from '../data/designs';

const ITEMS_PER_PAGE = 12;

export function Collection() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedDesign, setSelectedDesign] = useState<BlouseDesign | null>(null);
  const headingRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const totalDesigns = ALL_DESIGNS.length;
  const totalPages = Math.max(1, Math.ceil(totalDesigns / ITEMS_PER_PAGE));

  const rawPageParam = Number(searchParams.get('page') ?? '1');
  const currentPage =
    Number.isFinite(rawPageParam) && rawPageParam >= 1
      ? Math.min(Math.floor(rawPageParam), totalPages)
      : 1;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const paginatedDesigns = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return ALL_DESIGNS.slice(start, start + ITEMS_PER_PAGE);
  }, [currentPage]);

  const handlePageChange = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    if (clamped === currentPage) return;

    setSearchParams(clamped === 1 ? {} : { page: String(clamped) });

    requestAnimationFrame(() => {
      headingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const startItem = totalDesigns === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1;
  const endItem = Math.min(currentPage * ITEMS_PER_PAGE, totalDesigns);

  return (
    <motion.main
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="min-h-screen bg-ivory pt-28 pb-20 md:pt-36 md:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={headingRef} className="scroll-mt-24">
          <SectionHeading
            eyebrow="Boutique Gallery"
            title="Our Designer Collections"
            subtitle="Discover beautiful blouse designs created for every occasion."
          />
        </div>

        {/* Collection count & page status */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 border-b border-gold/15 pb-4 text-xs uppercase tracking-[0.18em] text-charcoal-muted">
          <span>
            Showing {startItem}&ndash;{endItem} of {totalDesigns} Designs
          </span>
          <span>
            Page {currentPage} of {totalPages}
          </span>
        </div>

        {/* Responsive Gallery Grid: 2 cols mobile, 3 cols tablet, 4 cols desktop */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-7">
          {paginatedDesigns.map((design, idx) => (
            <DesignCard
              key={design.id}
              design={design}
              index={idx}
              onSelect={setSelectedDesign}
            />
          ))}
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>

      <DesignModal
        design={selectedDesign}
        onClose={() => setSelectedDesign(null)}
      />
    </motion.main>
  );
}
