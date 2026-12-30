import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const getPageNumbers = (): (number | 'ellipsis')[] => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const pages: (number | 'ellipsis')[] = [1];
    if (currentPage > 3) pages.push('ellipsis');

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (currentPage < totalPages - 2) pages.push('ellipsis');
    pages.push(totalPages);
    return pages;
  };

  const pages = getPageNumbers();

  return (
    <nav
      aria-label="Collection pagination"
      className="mt-12 md:mt-16 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
    >
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        aria-label="Previous page"
        className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-white px-4 py-2 text-xs sm:text-sm font-medium text-charcoal transition-colors hover:border-gold hover:bg-ivory-warm disabled:opacity-40 disabled:pointer-events-none"
      >
        <ChevronLeft className="h-4 w-4" />
        <span>Previous</span>
      </button>

      <div className="flex items-center gap-1 sm:gap-1.5">
        {pages.map((item, idx) =>
          item === 'ellipsis' ? (
            <span
              key={`ellipsis-${idx}`}
              className="px-2 text-sm text-charcoal-muted select-none"
              aria-hidden="true"
            >
              &hellip;
            </span>
          ) : (
            <button
              key={item}
              type="button"
              onClick={() => onPageChange(item)}
              aria-current={item === currentPage ? 'page' : undefined}
              className={`h-9 min-w-[2.25rem] rounded-full px-3 text-xs sm:text-sm font-medium transition-all duration-200 ${
                item === currentPage
                  ? 'bg-sage text-white shadow-sm'
                  : 'bg-white/70 text-charcoal hover:bg-ivory-warm border border-gold/15'
              }`}
            >
              {item}
            </button>
          )
        )}
      </div>

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        aria-label="Next page"
        className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-white px-4 py-2 text-xs sm:text-sm font-medium text-charcoal transition-colors hover:border-gold hover:bg-ivory-warm disabled:opacity-40 disabled:pointer-events-none"
      >
        <span>Next</span>
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}
