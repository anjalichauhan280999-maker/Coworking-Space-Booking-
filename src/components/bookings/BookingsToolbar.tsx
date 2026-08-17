import { Calendar, LayoutGrid, ListFilter, Search } from 'lucide-react'
import { Dropdown } from '@/components/ui/Dropdown'

export interface Filters {
  query: string
  date: string
  space: string
  status: string
}

interface BookingsToolbarProps {
  filters: Filters
  dateOptions: string[]
  spaceOptions: string[]
  statusOptions: string[]
  onChange: (patch: Partial<Filters>) => void
  onClear: () => void
  hasActiveFilters: boolean
}

export function BookingsToolbar({
  filters,
  dateOptions,
  spaceOptions,
  statusOptions,
  onChange,
  onClear,
  hasActiveFilters,
}: BookingsToolbarProps) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
      {/* Search */}
      <div className="flex h-10 flex-1 items-center gap-2 overflow-hidden rounded-lg border border-line-input bg-white px-3">
        <Search className="size-4 shrink-0 text-faint" strokeWidth={2} />
        <input
          value={filters.query}
          onChange={(e) => onChange({ query: e.target.value })}
          placeholder="Search member, booking ID or space..."
          className="w-full bg-transparent text-sm text-ink placeholder:text-faint focus:outline-none"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onClear}
          disabled={!hasActiveFilters}
          className="h-10 px-2.5 text-sm text-[#64748b] transition-colors hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
        >
          Clear filters
        </button>
        <Dropdown
          icon={Calendar}
          value={filters.date}
          options={dateOptions}
          onChange={(v) => onChange({ date: v })}
        />
        <Dropdown
          icon={LayoutGrid}
          value={filters.space}
          options={spaceOptions}
          onChange={(v) => onChange({ space: v })}
        />
        <Dropdown
          icon={ListFilter}
          value={filters.status}
          options={statusOptions}
          onChange={(v) => onChange({ status: v })}
          align="right"
        />
      </div>
    </div>
  )
}
