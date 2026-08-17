import type { Booking } from '@/lib/types'
import { Avatar } from '@/components/ui/Avatar'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { RowActionsMenu } from '@/components/bookings/RowActionsMenu'
import { formatDate } from '@/lib/format'

interface RowCallbacks {
  onView: (b: Booking) => void
  onEdit: (b: Booking) => void
  onCheckIn: (b: Booking) => void
  onCancel: (b: Booking) => void
}

interface BookingsTableProps extends RowCallbacks {
  bookings: Booking[]
}

// Single source of truth for column tracks — shared by the header and every row
// so all columns align to identical vertical edges (fixed-grid structure).
const GRID_COLS =
  'grid grid-cols-[140px_250px_200px_180px_110px_110px_minmax(90px,1fr)]'

export function BookingsTable({ bookings, ...cb }: BookingsTableProps) {
  if (bookings.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-1 px-6 py-20 text-center">
        <p className="text-base font-semibold text-ink">No bookings found</p>
        <p className="text-sm text-faint">
          Try adjusting your search or filters to find what you are looking for.
        </p>
      </div>
    )
  }

  return (
    <>
      {/* Desktop / tablet table */}
      <div className="hidden overflow-x-auto md:block">
        <div className="min-w-[1120px]">
          {/* Header */}
          <div className={`${GRID_COLS} items-center border-b border-line px-5 py-5`}>
            <div className="text-xs font-bold text-ink">BOOKING ID</div>
            <div className="text-xs font-bold text-ink">MEMBER</div>
            <div className="text-xs font-bold text-ink">SPACE</div>
            <div className="text-xs font-bold text-ink">DATE &amp; TIME</div>
            <div className="text-xs font-bold text-ink">DURATION</div>
            <div className="text-xs font-bold text-ink">STATUS</div>
            <div className="text-right text-xs font-bold text-ink">ACTIONS</div>
          </div>
          {/* Rows */}
          {bookings.map((b) => (
            <div
              key={b.id}
              onClick={() => cb.onView(b)}
              className={`${GRID_COLS} cursor-pointer items-center border-b border-line-soft px-5 py-[18px] transition-colors last:border-b-0 hover:bg-canvas`}
            >
              <div className="pr-3 text-sm text-ink">{b.id}</div>
              <div className="flex min-w-0 items-center gap-3 pr-3">
                <Avatar name={b.member.name} size={36} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-ink">
                    {b.member.name}
                  </p>
                  <p className="truncate text-xs text-faint">{b.member.email}</p>
                </div>
              </div>
              <div className="min-w-0 pr-3">
                <p className="truncate text-sm font-semibold text-ink">{b.space.name}</p>
                <p className="truncate text-xs text-faint">{b.space.detail}</p>
              </div>
              <div className="min-w-0 pr-3">
                <p className="text-sm font-semibold text-ink">{formatDate(b.date)}</p>
                <p className="text-xs text-faint">
                  {b.startTime} – {b.endTime}
                </p>
              </div>
              <div className="pr-3 text-sm font-semibold text-ink">
                {b.durationHours} {b.durationHours === 1 ? 'hr' : 'hrs'}
              </div>
              <div>
                <StatusBadge status={b.status} />
              </div>
              <div
                className="flex justify-end"
                onClick={(e) => e.stopPropagation()}
              >
                <RowActionsMenu
                  booking={b}
                  onView={() => cb.onView(b)}
                  onEdit={() => cb.onEdit(b)}
                  onCheckIn={() => cb.onCheckIn(b)}
                  onCancel={() => cb.onCancel(b)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile cards */}
      <div className="flex flex-col divide-y divide-line-soft md:hidden">
        {bookings.map((b) => (
          <div key={b.id} className="flex flex-col gap-3 p-4" onClick={() => cb.onView(b)}>
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                <Avatar name={b.member.name} size={40} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-ink">
                    {b.member.name}
                  </p>
                  <p className="truncate text-xs text-faint">{b.id}</p>
                </div>
              </div>
              <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                <StatusBadge status={b.status} />
                <RowActionsMenu
                  booking={b}
                  onView={() => cb.onView(b)}
                  onEdit={() => cb.onEdit(b)}
                  onCheckIn={() => cb.onCheckIn(b)}
                  onCancel={() => cb.onCancel(b)}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <Meta label="Space" value={b.space.name} sub={b.space.detail} />
              <Meta
                label="Date & time"
                value={formatDate(b.date)}
                sub={`${b.startTime} – ${b.endTime}`}
              />
              <Meta
                label="Duration"
                value={`${b.durationHours} ${b.durationHours === 1 ? 'hr' : 'hrs'}`}
              />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

function Meta({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="min-w-0">
      <p className="text-[11px] uppercase tracking-wide5 text-faint">{label}</p>
      <p className="truncate font-semibold text-ink">{value}</p>
      {sub && <p className="truncate text-xs text-faint">{sub}</p>}
    </div>
  )
}
