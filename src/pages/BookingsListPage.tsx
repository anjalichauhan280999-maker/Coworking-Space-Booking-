import { useMemo, useState } from 'react'
import { Download, Plus } from 'lucide-react'
import { PageHeader } from '@/components/layout/PageHeader'
import { Button } from '@/components/ui/Button'
import { BookingsToolbar } from '@/components/bookings/BookingsToolbar'
import type { Filters } from '@/components/bookings/BookingsToolbar'
import { BookingsTable } from '@/components/bookings/BookingsTable'
import { Pagination } from '@/components/bookings/Pagination'
import { CheckInModal } from '@/components/bookings/CheckInModal'
import { CancelModal } from '@/components/bookings/CancelModal'
import { ResultModal } from '@/components/bookings/ResultModal'
import type { ResultState } from '@/components/bookings/ResultModal'
import { useBookings } from '@/app/bookings-store'
import { useNavigation } from '@/app/navigation'
import type { Booking } from '@/lib/types'
import { formatDate } from '@/lib/format'

const PAGE_SIZE = 8

const DEFAULTS: Filters = {
  query: '',
  date: 'All dates',
  space: 'All Spaces',
  status: 'All Statuses',
}

export function BookingsListPage() {
  const { bookings, checkIn, cancel } = useBookings()
  const { navigate } = useNavigation()

  const [filters, setFilters] = useState<Filters>(DEFAULTS)
  const [page, setPage] = useState(1)
  const [checkInTarget, setCheckInTarget] = useState<Booking | null>(null)
  const [cancelTarget, setCancelTarget] = useState<Booking | null>(null)
  const [result, setResult] = useState<ResultState | null>(null)

  const dateOptions = useMemo(() => {
    const unique = Array.from(new Set(bookings.map((b) => b.date))).sort()
    return ['All dates', ...unique.map(formatDate)]
  }, [bookings])

  const spaceOptions = [
    'All Spaces',
    'Meeting Room',
    'Private Cabin',
    'Hot Desk',
    'Dedicated Desk',
  ]
  const statusOptions = [
    'All Statuses',
    'Confirmed',
    'Checked-in',
    'Pending',
    'Completed',
    'Cancelled',
  ]

  const filtered = useMemo(() => {
    const q = filters.query.trim().toLowerCase()
    return bookings.filter((b) => {
      if (q) {
        const haystack = `${b.id} ${b.member.name} ${b.member.email} ${b.space.name}`.toLowerCase()
        if (!haystack.includes(q)) return false
      }
      if (filters.date !== 'All dates' && formatDate(b.date) !== filters.date) return false
      if (filters.space !== 'All Spaces' && b.space.type !== filters.space) return false
      if (filters.status !== 'All Statuses' && b.status !== filters.status) return false
      return true
    })
  }, [bookings, filters])

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, pageCount)
  const start = (safePage - 1) * PAGE_SIZE
  const pageRows = filtered.slice(start, start + PAGE_SIZE)
  const rangeStart = filtered.length === 0 ? 0 : start + 1
  const rangeEnd = Math.min(start + PAGE_SIZE, filtered.length)

  const hasActiveFilters =
    filters.query !== '' ||
    filters.date !== DEFAULTS.date ||
    filters.space !== DEFAULTS.space ||
    filters.status !== DEFAULTS.status

  function patchFilters(patch: Partial<Filters>) {
    setFilters((f) => ({ ...f, ...patch }))
    setPage(1)
  }

  function confirmCheckIn() {
    if (!checkInTarget) return
    checkIn(checkInTarget.id)
    const name = checkInTarget.member.name
    setCheckInTarget(null)
    setResult({ kind: 'checkedIn', message: `${name} has been checked in Successfully` })
  }

  function confirmCancel() {
    if (!cancelTarget) return
    cancel(cancelTarget.id)
    const id = cancelTarget.id
    setCancelTarget(null)
    setResult({ kind: 'cancelled', message: `Booking #${id} has been cancelled.` })
  }

  return (
    <>
      <PageHeader
        title="Bookings"
        subtitle="Manage and track all coworking reservations."
        right={
          <>
            <Button variant="secondary" onClick={() => window.print()}>
              Export
              <Download className="size-5" strokeWidth={2} />
            </Button>
            <Button variant="primary" onClick={() => navigate({ name: 'create' })}>
              New Booking
              <Plus className="size-5" strokeWidth={2} />
            </Button>
          </>
        }
      />

      <div className="flex flex-col gap-5">
        <BookingsToolbar
          filters={filters}
          dateOptions={dateOptions}
          spaceOptions={spaceOptions}
          statusOptions={statusOptions}
          onChange={patchFilters}
          onClear={() => {
            setFilters(DEFAULTS)
            setPage(1)
          }}
          hasActiveFilters={hasActiveFilters}
        />

        <div className="overflow-hidden rounded-card border border-line-card bg-white shadow-card">
          <BookingsTable
            bookings={pageRows}
            onView={(b) => navigate({ name: 'detail', bookingId: b.id })}
            onEdit={(b) => navigate({ name: 'edit', bookingId: b.id })}
            onCheckIn={(b) => setCheckInTarget(b)}
            onCancel={(b) => setCancelTarget(b)}
          />
          <Pagination
            page={safePage}
            pageCount={pageCount}
            rangeStart={rangeStart}
            rangeEnd={rangeEnd}
            total={filtered.length}
            onPageChange={setPage}
          />
        </div>
      </div>

      <CheckInModal
        booking={checkInTarget}
        onClose={() => setCheckInTarget(null)}
        onConfirm={confirmCheckIn}
      />
      <CancelModal
        booking={cancelTarget}
        onClose={() => setCancelTarget(null)}
        onConfirm={confirmCancel}
      />
      <ResultModal result={result} onClose={() => setResult(null)} />
    </>
  )
}
