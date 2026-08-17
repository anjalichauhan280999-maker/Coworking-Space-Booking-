import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/cn'

interface PaginationProps {
  page: number
  pageCount: number
  rangeStart: number
  rangeEnd: number
  total: number
  onPageChange: (page: number) => void
}

export function Pagination({
  page,
  pageCount,
  rangeStart,
  rangeEnd,
  total,
  onPageChange,
}: PaginationProps) {
  const pages = Array.from({ length: pageCount }, (_, i) => i + 1)

  return (
    <div className="flex flex-col gap-3 border-t border-line-card px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm tracking-wide5 text-faint">
        Showing {rangeStart} to {rangeEnd} of {total} bookings
      </p>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          className="flex h-8 items-center gap-1 rounded-md pl-2 pr-2.5 text-sm text-faint transition-colors hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="size-4" strokeWidth={2} />
          Previous
        </button>
        {pages.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange(p)}
            className={cn(
              'grid size-8 place-items-center rounded-md text-sm transition-colors',
              p === page
                ? 'bg-brand font-semibold text-white'
                : 'text-muted hover:bg-black/5',
            )}
          >
            {p}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page === pageCount}
          className="flex h-8 items-center gap-1 rounded-md pl-2.5 pr-2 text-sm text-faint transition-colors hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
          <ChevronRight className="size-4" strokeWidth={2} />
        </button>
      </div>
    </div>
  )
}
