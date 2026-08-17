import { useCallback, useState } from 'react'
import { Eye, LogIn, MoreVertical, Pencil, XCircle } from 'lucide-react'
import { useClickOutside } from '@/lib/useClickOutside'
import type { Booking } from '@/lib/types'
import { cn } from '@/lib/cn'

interface RowActionsMenuProps {
  booking: Booking
  onView: () => void
  onEdit: () => void
  onCheckIn: () => void
  onCancel: () => void
}

export function RowActionsMenu({
  booking,
  onView,
  onEdit,
  onCheckIn,
  onCancel,
}: RowActionsMenuProps) {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const ref = useClickOutside<HTMLDivElement>(close)

  const canCheckIn = booking.status === 'Confirmed' || booking.status === 'Pending'
  const canCancel = booking.status !== 'Cancelled' && booking.status !== 'Completed'

  function run(fn: () => void) {
    setOpen(false)
    fn()
  }

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={cn(
          'grid size-7 place-items-center rounded-md text-muted transition-colors hover:bg-black/5',
          open && 'bg-black/5',
        )}
        aria-label="Row actions"
      >
        <MoreVertical className="size-[18px]" strokeWidth={2} />
      </button>
      {open && (
        <div className="absolute right-0 z-30 mt-1 w-44 overflow-hidden rounded-xl border border-line-card bg-white p-1.5 shadow-soft">
          <MenuItem icon={Eye} label="View details" onClick={() => run(onView)} />
          <MenuItem icon={Pencil} label="Edit booking" onClick={() => run(onEdit)} />
          {canCheckIn && (
            <MenuItem icon={LogIn} label="Check-in" onClick={() => run(onCheckIn)} />
          )}
          {canCancel && (
            <MenuItem
              icon={XCircle}
              label="Cancel booking"
              destructive
              onClick={() => run(onCancel)}
            />
          )}
        </div>
      )}
    </div>
  )
}

function MenuItem({
  icon: Icon,
  label,
  onClick,
  destructive,
}: {
  icon: typeof Eye
  label: string
  onClick: () => void
  destructive?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition-colors',
        destructive
          ? 'text-status-red hover:bg-status-red/5'
          : 'text-ink hover:bg-canvas',
      )}
    >
      <Icon className="size-4 shrink-0" strokeWidth={2} />
      {label}
    </button>
  )
}
