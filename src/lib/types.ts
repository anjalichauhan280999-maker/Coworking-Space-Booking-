export type BookingStatus =
  | 'Confirmed'
  | 'Checked-in'
  | 'Pending'
  | 'Completed'
  | 'Cancelled'

export type SpaceType = 'Meeting Room' | 'Private Cabin' | 'Hot Desk' | 'Dedicated Desk'

export type SpaceAvailabilityStatus = 'Available' | 'Occupied' | 'Maintenance'

export interface Member {
  id: string
  name: string
  email: string
  company: string
  phone: string
}

export interface Space {
  id: string
  name: string
  /** Human label of the type, e.g. "Meeting room · 6 seats" */
  detail: string
  type: SpaceType
  capacity: number
}

export interface Booking {
  id: string
  member: Member
  space: Space
  /** ISO date string (yyyy-mm-dd) */
  date: string
  startTime: string
  endTime: string
  durationHours: number
  status: BookingStatus
  attendees: number
  note: string
  amount: number
  tax: number
  createdAt: string
  confirmedAt?: string
}

export interface AvailabilitySpace {
  id: string
  name: string
  capacityLabel: string
  status: SpaceAvailabilityStatus
  /** Shown when occupied/maintenance, e.g. "Until 10:00 AM" */
  until?: string
}
