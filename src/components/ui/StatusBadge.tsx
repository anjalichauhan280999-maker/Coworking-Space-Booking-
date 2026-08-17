import type { BookingStatus, SpaceAvailabilityStatus } from '@/lib/types'
import { AVAILABILITY_STYLES, STATUS_STYLES } from '@/lib/status'

interface StatusBadgeProps {
  status: BookingStatus
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const { color, bg } = STATUS_STYLES[status]
  return <Pill color={color} bg={bg} label={status} />
}

export function AvailabilityBadge({ status }: { status: SpaceAvailabilityStatus }) {
  const { color, bg } = AVAILABILITY_STYLES[status]
  return <Pill color={color} bg={bg} label={status} />
}

function Pill({ color, bg, label }: { color: string; bg: string; label: string }) {
  return (
    <span
      className="inline-flex items-center gap-[5px] rounded-full py-1.5 pl-2 pr-3 text-xs font-semibold"
      style={{ backgroundColor: bg, color }}
    >
      <span
        className="size-1 shrink-0 rounded-full"
        style={{ backgroundColor: color }}
      />
      {label}
    </span>
  )
}
