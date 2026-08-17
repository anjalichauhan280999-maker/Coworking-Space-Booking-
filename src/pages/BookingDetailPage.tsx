import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  LogIn,
  Mail,
  MapPin,
  NotebookPen,
  Pencil,
  Phone,
  Receipt,
  Users,
  Wallet,
  XCircle,
} from 'lucide-react'
import { SectionCard } from '@/components/ui/SectionCard'
import { Button } from '@/components/ui/Button'
import { Avatar } from '@/components/ui/Avatar'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { CheckInModal } from '@/components/bookings/CheckInModal'
import { CancelModal } from '@/components/bookings/CancelModal'
import { ResultModal } from '@/components/bookings/ResultModal'
import type { ResultState } from '@/components/bookings/ResultModal'
import { useBookings } from '@/app/bookings-store'
import { useNavigation } from '@/app/navigation'
import { formatCurrency, formatDateLong } from '@/lib/format'

export function BookingDetailPage({ bookingId }: { bookingId: string }) {
  const { getBooking, checkIn, cancel } = useBookings()
  const { navigate } = useNavigation()
  const booking = getBooking(bookingId)

  const [checkInOpen, setCheckInOpen] = useState(false)
  const [cancelOpen, setCancelOpen] = useState(false)
  const [result, setResult] = useState<ResultState | null>(null)

  if (!booking) {
    return (
      <div className="flex flex-col items-start gap-4">
        <p className="text-lg font-semibold text-ink">Booking not found.</p>
        <Button variant="secondary" onClick={() => navigate({ name: 'list' })}>
          Back to Bookings
        </Button>
      </div>
    )
  }

  const canCheckIn = booking.status === 'Confirmed' || booking.status === 'Pending'
  const canCancel = booking.status !== 'Cancelled' && booking.status !== 'Completed'
  const firstName = booking.member.name.split(' ')[0]

  function doCheckIn() {
    checkIn(booking!.id)
    setCheckInOpen(false)
    setResult({
      kind: 'checkedIn',
      message: `${booking!.member.name} has been checked in Successfully`,
    })
  }

  function doCancel() {
    cancel(booking!.id)
    setCancelOpen(false)
    setResult({ kind: 'cancelled', message: `Booking #${booking!.id} has been cancelled.` })
  }

  return (
    <>
      <div className="mb-8">
        <button
          type="button"
          onClick={() => navigate({ name: 'list' })}
          className="mb-3 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="size-4" strokeWidth={2} />
          Back to Bookings
        </button>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-[28px] font-bold text-ink sm:text-[32px]">#{booking.id}</h1>
            <StatusBadge status={booking.status} />
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <Button variant="secondary" onClick={() => navigate({ name: 'edit', bookingId: booking.id })}>
              Edit
              <Pencil className="size-4" strokeWidth={2} />
            </Button>
            {canCancel && (
              <Button variant="danger" onClick={() => setCancelOpen(true)}>
                Cancel
                <XCircle className="size-4" strokeWidth={2} />
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left column */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          <SectionCard title="MEMBER DETAILS" icon={Users}>
            <div className="mb-4 flex items-center gap-3">
              <Avatar name={booking.member.name} size={44} />
              <div>
                <p className="text-base font-bold text-ink">{booking.member.name}</p>
                <p className="text-sm text-faint">{booking.member.company}</p>
              </div>
            </div>
            <DetailRow label="Email">
              <Mail className="size-4 text-muted" strokeWidth={2} />
              {booking.member.email}
            </DetailRow>
            <DetailRow label="Phone">
              <Phone className="size-4 text-muted" strokeWidth={2} />
              {booking.member.phone}
            </DetailRow>
            <DetailRow label="Attendees" last>
              {booking.attendees} attendees
            </DetailRow>
          </SectionCard>

          <SectionCard title="BOOKING DETAILS" icon={CalendarDays}>
            <DetailRow label="Space">
              <MapPin className="size-4 text-muted" strokeWidth={2} />
              {booking.space.name}
            </DetailRow>
            <DetailRow label="Date">{formatDateLong(booking.date)}</DetailRow>
            <DetailRow label="Time">
              {booking.startTime} – {booking.endTime}
            </DetailRow>
            <DetailRow label="Duration">
              {booking.durationHours} {booking.durationHours === 1 ? 'hour' : 'hours'}
            </DetailRow>
            <DetailRow label="Booking Type" last>
              {booking.space.type}
            </DetailRow>
          </SectionCard>

          {booking.note && (
            <div className="flex flex-col gap-2 rounded-card border border-status-orange/40 bg-status-orange/[0.06] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-status-orange">
                <NotebookPen className="size-4" strokeWidth={2} />
                Notes
              </span>
              <span className="text-sm text-ink sm:text-right">{booking.note}</span>
            </div>
          )}

          <SectionCard title="Activity" icon={Clock}>
            <ol className="flex flex-col gap-4">
              <ActivityItem color="#6c3be2" title="Booking Created" time={booking.createdAt} />
              {booking.confirmedAt && (
                <ActivityItem
                  color="#00a31b"
                  title="Booking confirmed"
                  time={booking.confirmedAt}
                />
              )}
              {booking.status === 'Checked-in' && (
                <ActivityItem color="#00a31b" title="Member checked in" time="Today" />
              )}
              {booking.status === 'Cancelled' && (
                <ActivityItem color="#e40000" title="Booking cancelled" time="Today" last />
              )}
            </ol>
          </SectionCard>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-6">
          <SectionCard title="PAYMENT DETAILS" icon={Wallet}>
            <p className="text-sm text-muted">Total Amount</p>
            <div className="mt-1 flex items-center justify-between">
              <p className="text-4xl font-bold text-ink">
                {formatCurrency(booking.amount + booking.tax)}
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-status-green/10 px-2.5 py-1 text-xs font-semibold text-status-green">
                <span className="size-1.5 rounded-full bg-status-green" />
                Paid
              </span>
            </div>
            <div className="my-4 border-t border-line" />
            <div className="flex items-center justify-between py-1.5 text-sm">
              <span className="text-muted">Total Amount</span>
              <span className="font-semibold text-ink">{formatCurrency(booking.amount)}</span>
            </div>
            <div className="flex items-center justify-between py-1.5 text-sm">
              <span className="text-muted">Taxes (18% GST)</span>
              <span className="font-semibold text-ink">{formatCurrency(booking.tax)}</span>
            </div>
            <Button variant="secondary" className="mt-4 w-full text-ink">
              <Receipt className="size-[18px]" strokeWidth={2} />
              View Invoice
            </Button>
          </SectionCard>

          {canCheckIn && (
            <div className="rounded-panel border border-brand/15 bg-brand/[0.06] p-5">
              <h3 className="text-lg font-bold text-ink">Ready to Check in?</h3>
              <p className="mt-1 text-sm text-muted">
                Mark this member as arrived when they reach the front desk.
              </p>
              <Button
                variant="primary"
                className="mt-4 w-full"
                onClick={() => setCheckInOpen(true)}
              >
                Check-in {firstName}
                <LogIn className="size-[18px]" strokeWidth={2} />
              </Button>
            </div>
          )}
        </div>
      </div>

      <CheckInModal
        booking={checkInOpen ? booking : null}
        onClose={() => setCheckInOpen(false)}
        onConfirm={doCheckIn}
      />
      <CancelModal
        booking={cancelOpen ? booking : null}
        onClose={() => setCancelOpen(false)}
        onConfirm={doCancel}
      />
      <ResultModal result={result} onClose={() => setResult(null)} />
    </>
  )
}

function DetailRow({
  label,
  children,
  last,
}: {
  label: string
  children: ReactNode
  last?: boolean
}) {
  return (
    <div
      className={`flex items-center justify-between gap-4 py-3 ${
        last ? '' : 'border-b border-line'
      }`}
    >
      <span className="text-sm text-muted">{label}</span>
      <span className="inline-flex items-center gap-2 text-right text-sm font-semibold text-ink">
        {children}
      </span>
    </div>
  )
}

function ActivityItem({
  color,
  title,
  time,
  last,
}: {
  color: string
  title: string
  time: string
  last?: boolean
}) {
  return (
    <li className="flex gap-3">
      <div className="flex flex-col items-center">
        <span className="mt-1 size-2 shrink-0 rounded-full" style={{ backgroundColor: color }} />
        {!last && <span className="mt-1 w-px flex-1 bg-line" />}
      </div>
      <div className="pb-1">
        <p className="text-sm font-semibold text-ink">{title}</p>
        <p className="text-xs text-faint">{time}</p>
      </div>
    </li>
  )
}
