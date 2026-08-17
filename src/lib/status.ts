import type { BookingStatus, SpaceAvailabilityStatus } from '@/lib/types'

interface StatusStyle {
  /** dot + text color */
  color: string
  /** translucent background */
  bg: string
}

export const STATUS_STYLES: Record<BookingStatus, StatusStyle> = {
  Confirmed: { color: '#6c3be2', bg: 'rgba(108,59,226,0.10)' },
  'Checked-in': { color: '#00a31b', bg: 'rgba(0,163,27,0.10)' },
  Pending: { color: '#fb6c00', bg: 'rgba(251,108,0,0.10)' },
  Completed: { color: '#475569', bg: 'rgba(71,85,105,0.10)' },
  Cancelled: { color: '#e40000', bg: 'rgba(228,0,0,0.10)' },
}

export const AVAILABILITY_STYLES: Record<SpaceAvailabilityStatus, StatusStyle> = {
  Available: { color: '#00a31b', bg: 'rgba(0,163,27,0.10)' },
  Occupied: { color: '#fb6c00', bg: 'rgba(251,108,0,0.10)' },
  Maintenance: { color: '#475569', bg: 'rgba(71,85,105,0.10)' },
}
