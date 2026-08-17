import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { Booking } from '@/lib/types'
import { INITIAL_BOOKINGS } from '@/data/bookings'

export interface BookingDraft {
  member: Booking['member']
  space: Booking['space']
  date: string
  startTime: string
  endTime: string
  durationHours: number
  attendees: number
  note: string
}

interface StoreValue {
  bookings: Booking[]
  getBooking: (id: string) => Booking | undefined
  checkIn: (id: string) => void
  cancel: (id: string) => void
  createBooking: (draft: BookingDraft) => Booking
  updateBooking: (id: string, draft: BookingDraft) => void
}

const StoreContext = createContext<StoreValue | null>(null)

let counter = 10269

export function BookingsProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS)

  const getBooking = useCallback(
    (id: string) => bookings.find((b) => b.id === id),
    [bookings],
  )

  const checkIn = useCallback((id: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'Checked-in' } : b)),
    )
  }, [])

  const cancel = useCallback((id: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'Cancelled' } : b)),
    )
  }, [])

  const createBooking = useCallback((draft: BookingDraft) => {
    const booking: Booking = {
      id: `BK-${counter++}`,
      ...draft,
      status: 'Pending',
      amount: draft.durationHours * 60,
      tax: Math.round(draft.durationHours * 60 * 0.18),
      createdAt: 'Just now',
    }
    setBookings((prev) => [booking, ...prev])
    return booking
  }, [])

  const updateBooking = useCallback((id: string, draft: BookingDraft) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, ...draft } : b)),
    )
  }, [])

  const value = useMemo<StoreValue>(
    () => ({ bookings, getBooking, checkIn, cancel, createBooking, updateBooking }),
    [bookings, getBooking, checkIn, cancel, createBooking, updateBooking],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useBookings() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useBookings must be used within BookingsProvider')
  return ctx
}
