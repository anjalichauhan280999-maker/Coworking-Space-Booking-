import type {
  AvailabilitySpace,
  Booking,
  Member,
  Space,
  SpaceType,
} from '@/lib/types'

export const SPACE_TYPES: SpaceType[] = [
  'Meeting Room',
  'Private Cabin',
  'Hot Desk',
  'Dedicated Desk',
]

export const SPACES: Space[] = [
  { id: 'oak', name: 'Oak Room', detail: 'Meeting room · 6 seats', type: 'Meeting Room', capacity: 6 },
  { id: 'birch', name: 'Birch Room', detail: 'Meeting room · 4 seats', type: 'Meeting Room', capacity: 4 },
  { id: 'cedar', name: 'Cedar Boardroom', detail: 'Meeting room · 12 seats', type: 'Meeting Room', capacity: 12 },
  { id: 'maple', name: 'Maple Room', detail: 'Meeting room · 8 seats', type: 'Meeting Room', capacity: 8 },
  { id: 'mroomA', name: 'Meeting Room A', detail: 'Meeting room · 12 seats', type: 'Meeting Room', capacity: 12 },
  { id: 'mroomB', name: 'Meeting Room B', detail: 'Meeting room · 6 seats', type: 'Meeting Room', capacity: 6 },
  { id: 'hd12', name: 'Hot Desk D-12', detail: 'Open desk · West wing', type: 'Hot Desk', capacity: 1 },
  { id: 'hd03', name: 'Hot Desk D-03', detail: 'Open desk · Atrium', type: 'Hot Desk', capacity: 1 },
  { id: 'dd04', name: 'Dedicated Desk A-04', detail: 'Fixed desk · Quiet zone', type: 'Dedicated Desk', capacity: 1 },
  { id: 'dd09', name: 'Dedicated Desk A-09', detail: 'Fixed desk · Quiet zone', type: 'Dedicated Desk', capacity: 1 },
  { id: 'cabin01', name: 'Private Cabin 01', detail: 'Private cabin · 2 seats', type: 'Private Cabin', capacity: 2 },
  { id: 'cabin02', name: 'Private Cabin 02', detail: 'Private cabin · 2 seats', type: 'Private Cabin', capacity: 2 },
]

export const MEMBERS: Member[] = [
  { id: 'm1', name: 'Maya Chen', email: 'maya.chen@northloop.co', company: 'Acme Technologies', phone: '+91 98765 43210' },
  { id: 'm2', name: 'Daniel Kaur', email: 'd.kaur@freelance.io', company: 'Freelance', phone: '+44 7700 900123' },
  { id: 'm3', name: 'Tomás Oliveira', email: 'tomas@studioform.com', company: 'Studio Form', phone: '+351 912 345 678' },
  { id: 'm4', name: 'Sophie Weber', email: 'sophie.w@brightlabs.de', company: 'Bright Labs', phone: '+49 151 23456789' },
  { id: 'm5', name: 'Jordan Park', email: 'jordan@northloop.co', company: 'Northloop', phone: '+1 415 555 0132' },
  { id: 'm6', name: 'Riya Anand', email: 'riya.anand@pixel.studio', company: 'Pixel Studio', phone: '+91 90000 12345' },
  { id: 'm7', name: 'Liam Murphy', email: 'liam@offgrid.co', company: 'Offgrid', phone: '+353 85 123 4567' },
  { id: 'm8', name: 'Elena Novak', email: 'elena.novak@vellum.app', company: 'Vellum', phone: '+420 601 234 567' },
  { id: 'm9', name: 'Noah Bennett', email: 'noah@driftmail.com', company: 'Drift', phone: '+1 212 555 0178' },
  { id: 'm10', name: 'Aisha Rahman', email: 'aisha.r@lumenworks.io', company: 'Lumen Works', phone: '+971 50 123 4567' },
  { id: 'm11', name: 'Marco Rossi', email: 'marco@rossi.design', company: 'Rossi Design', phone: '+39 340 123 4567' },
  { id: 'm12', name: 'Hana Suzuki', email: 'hana.suzuki@kaido.jp', company: 'Kaido', phone: '+81 90 1234 5678' },
]

const memberById = (id: string) => MEMBERS.find((m) => m.id === id)!
const spaceById = (id: string) => SPACES.find((s) => s.id === id)!

interface Seed {
  id: string
  memberId: string
  spaceId: string
  date: string
  startTime: string
  endTime: string
  durationHours: number
  status: Booking['status']
  attendees: number
  note: string
  amount: number
  tax: number
  createdAt: string
  confirmedAt?: string
}

const SEEDS: Seed[] = [
  { id: 'BK-10245', memberId: 'm1', spaceId: 'oak', date: '2026-08-13', startTime: '10:00 AM', endTime: '12:00 PM', durationHours: 2, status: 'Confirmed', attendees: 5, note: 'Client meeting with External Clients', amount: 120, tax: 30, createdAt: 'Today, 8:42 AM', confirmedAt: 'Today, 8:45 AM' },
  { id: 'BK-10246', memberId: 'm2', spaceId: 'hd12', date: '2026-08-13', startTime: '9:00 AM', endTime: '5:00 PM', durationHours: 4, status: 'Checked-in', attendees: 1, note: 'Focused work day.', amount: 80, tax: 20, createdAt: 'Today, 7:10 AM', confirmedAt: 'Today, 7:12 AM' },
  { id: 'BK-10247', memberId: 'm3', spaceId: 'birch', date: '2026-08-13', startTime: '9:00 AM', endTime: '5:00 PM', durationHours: 1, status: 'Pending', attendees: 3, note: 'Design review.', amount: 60, tax: 15, createdAt: 'Today, 6:30 AM' },
  { id: 'BK-10248', memberId: 'm4', spaceId: 'dd04', date: '2026-08-13', startTime: '9:00 AM', endTime: '5:00 PM', durationHours: 3, status: 'Confirmed', attendees: 1, note: 'Quiet focus.', amount: 90, tax: 22, createdAt: 'Yesterday, 4:12 PM', confirmedAt: 'Yesterday, 4:15 PM' },
  { id: 'BK-10249', memberId: 'm5', spaceId: 'cedar', date: '2026-08-13', startTime: '9:00 AM', endTime: '5:00 PM', durationHours: 6, status: 'Confirmed', attendees: 10, note: 'Quarterly board meeting.', amount: 300, tax: 75, createdAt: 'Yesterday, 2:02 PM', confirmedAt: 'Yesterday, 2:05 PM' },
  { id: 'BK-10250', memberId: 'm6', spaceId: 'hd03', date: '2026-08-13', startTime: '9:00 AM', endTime: '5:00 PM', durationHours: 2, status: 'Checked-in', attendees: 1, note: '', amount: 40, tax: 10, createdAt: 'Today, 8:00 AM', confirmedAt: 'Today, 8:01 AM' },
  { id: 'BK-10251', memberId: 'm7', spaceId: 'maple', date: '2026-08-13', startTime: '9:00 AM', endTime: '5:00 PM', durationHours: 4, status: 'Completed', attendees: 6, note: 'Team workshop.', amount: 200, tax: 50, createdAt: 'Aug 10, 9:20 AM', confirmedAt: 'Aug 10, 9:22 AM' },
  { id: 'BK-10252', memberId: 'm8', spaceId: 'dd09', date: '2026-08-13', startTime: '9:00 AM', endTime: '5:00 PM', durationHours: 2, status: 'Cancelled', attendees: 1, note: 'Member cancelled.', amount: 40, tax: 10, createdAt: 'Aug 09, 11:00 AM' },

  { id: 'BK-10253', memberId: 'm9', spaceId: 'mroomA', date: '2026-08-14', startTime: '10:00 AM', endTime: '12:00 PM', durationHours: 2, status: 'Confirmed', attendees: 4, note: 'Sprint planning.', amount: 120, tax: 30, createdAt: 'Today, 9:05 AM', confirmedAt: 'Today, 9:06 AM' },
  { id: 'BK-10254', memberId: 'm10', spaceId: 'cabin01', date: '2026-08-14', startTime: '1:00 PM', endTime: '3:00 PM', durationHours: 2, status: 'Pending', attendees: 2, note: 'Interview.', amount: 70, tax: 18, createdAt: 'Today, 9:40 AM' },
  { id: 'BK-10255', memberId: 'm11', spaceId: 'birch', date: '2026-08-14', startTime: '3:00 PM', endTime: '4:00 PM', durationHours: 1, status: 'Confirmed', attendees: 4, note: '', amount: 60, tax: 15, createdAt: 'Today, 10:15 AM', confirmedAt: 'Today, 10:16 AM' },
  { id: 'BK-10256', memberId: 'm12', spaceId: 'hd12', date: '2026-08-14', startTime: '9:00 AM', endTime: '1:00 PM', durationHours: 4, status: 'Checked-in', attendees: 1, note: '', amount: 80, tax: 20, createdAt: 'Today, 8:50 AM', confirmedAt: 'Today, 8:51 AM' },
  { id: 'BK-10257', memberId: 'm1', spaceId: 'maple', date: '2026-08-15', startTime: '11:00 AM', endTime: '1:00 PM', durationHours: 2, status: 'Confirmed', attendees: 8, note: 'All-hands.', amount: 140, tax: 35, createdAt: 'Aug 12, 3:00 PM', confirmedAt: 'Aug 12, 3:02 PM' },
  { id: 'BK-10258', memberId: 'm5', spaceId: 'dd04', date: '2026-08-15', startTime: '9:00 AM', endTime: '5:00 PM', durationHours: 8, status: 'Completed', attendees: 1, note: '', amount: 160, tax: 40, createdAt: 'Aug 11, 5:00 PM', confirmedAt: 'Aug 11, 5:01 PM' },
  { id: 'BK-10259', memberId: 'm3', spaceId: 'cabin02', date: '2026-08-15', startTime: '2:00 PM', endTime: '5:00 PM', durationHours: 3, status: 'Cancelled', attendees: 2, note: 'Rescheduled.', amount: 90, tax: 22, createdAt: 'Aug 11, 1:00 PM' },
  { id: 'BK-10260', memberId: 'm7', spaceId: 'cedar', date: '2026-08-16', startTime: '10:00 AM', endTime: '4:00 PM', durationHours: 6, status: 'Confirmed', attendees: 12, note: 'Investor day.', amount: 300, tax: 75, createdAt: 'Aug 13, 9:00 AM', confirmedAt: 'Aug 13, 9:05 AM' },
  { id: 'BK-10261', memberId: 'm2', spaceId: 'hd03', date: '2026-08-16', startTime: '9:00 AM', endTime: '12:00 PM', durationHours: 3, status: 'Pending', attendees: 1, note: '', amount: 60, tax: 15, createdAt: 'Today, 11:00 AM' },
  { id: 'BK-10262', memberId: 'm10', spaceId: 'oak', date: '2026-08-16', startTime: '1:00 PM', endTime: '2:30 PM', durationHours: 2, status: 'Confirmed', attendees: 5, note: '', amount: 120, tax: 30, createdAt: 'Aug 13, 2:00 PM', confirmedAt: 'Aug 13, 2:01 PM' },
  { id: 'BK-10263', memberId: 'm4', spaceId: 'mroomB', date: '2026-08-17', startTime: '10:00 AM', endTime: '11:00 AM', durationHours: 1, status: 'Checked-in', attendees: 3, note: '', amount: 60, tax: 15, createdAt: 'Today, 9:59 AM', confirmedAt: 'Today, 10:00 AM' },
  { id: 'BK-10264', memberId: 'm11', spaceId: 'maple', date: '2026-08-17', startTime: '3:00 PM', endTime: '6:00 PM', durationHours: 3, status: 'Confirmed', attendees: 7, note: '', amount: 180, tax: 45, createdAt: 'Aug 14, 4:30 PM', confirmedAt: 'Aug 14, 4:31 PM' },
  { id: 'BK-10265', memberId: 'm6', spaceId: 'dd09', date: '2026-08-17', startTime: '9:00 AM', endTime: '5:00 PM', durationHours: 8, status: 'Completed', attendees: 1, note: '', amount: 160, tax: 40, createdAt: 'Aug 13, 8:00 AM', confirmedAt: 'Aug 13, 8:02 AM' },
  { id: 'BK-10266', memberId: 'm12', spaceId: 'cabin01', date: '2026-08-18', startTime: '11:00 AM', endTime: '1:00 PM', durationHours: 2, status: 'Confirmed', attendees: 2, note: '', amount: 70, tax: 18, createdAt: 'Today, 12:10 PM', confirmedAt: 'Today, 12:11 PM' },
  { id: 'BK-10267', memberId: 'm8', spaceId: 'birch', date: '2026-08-18', startTime: '2:00 PM', endTime: '3:00 PM', durationHours: 1, status: 'Pending', attendees: 4, note: '', amount: 60, tax: 15, createdAt: 'Today, 12:40 PM' },
  { id: 'BK-10268', memberId: 'm9', spaceId: 'hd12', date: '2026-08-18', startTime: '9:00 AM', endTime: '5:00 PM', durationHours: 4, status: 'Confirmed', attendees: 1, note: '', amount: 80, tax: 20, createdAt: 'Aug 14, 9:00 AM', confirmedAt: 'Aug 14, 9:01 AM' },
]

export const INITIAL_BOOKINGS: Booking[] = SEEDS.map((s) => ({
  id: s.id,
  member: memberById(s.memberId),
  space: spaceById(s.spaceId),
  date: s.date,
  startTime: s.startTime,
  endTime: s.endTime,
  durationHours: s.durationHours,
  status: s.status,
  attendees: s.attendees,
  note: s.note,
  amount: s.amount,
  tax: s.tax,
  createdAt: s.createdAt,
  confirmedAt: s.confirmedAt,
}))

/** Space Availability page mock data. */
export const AVAILABILITY: Record<string, AvailabilitySpace[]> = {
  'Meeting Rooms': [
    { id: 'mra', name: 'Meeting Room A', capacityLabel: 'Up to 6 people', status: 'Occupied', until: 'Until 10:00 AM' },
    { id: 'mrb', name: 'Meeting Room B', capacityLabel: 'Up to 6 people', status: 'Maintenance', until: 'Until 01:00 PM' },
    { id: 'mrc', name: 'Meeting Room C', capacityLabel: 'Up to 6 people', status: 'Available' },
  ],
  'Private Cabins': [
    { id: 'pc1', name: 'Private Cabin 01', capacityLabel: 'Up to 2 people', status: 'Occupied', until: 'Until 10:00 AM' },
    { id: 'pc2', name: 'Private Cabin 02', capacityLabel: 'Up to 2 people', status: 'Available' },
    { id: 'pc3', name: 'Private Cabin 03', capacityLabel: 'Up to 4 people', status: 'Maintenance', until: 'Until 01:00 PM' },
  ],
  Desk: [
    { id: 'd08', name: 'Desk 08', capacityLabel: 'Up to 1 person', status: 'Available' },
    { id: 'd12', name: 'Desk 12', capacityLabel: 'Up to 1 person', status: 'Occupied', until: 'Until 11:00 AM' },
    { id: 'd15', name: 'Desk 15', capacityLabel: 'Up to 1 person', status: 'Available' },
    { id: 'd15b', name: 'Desk 16', capacityLabel: 'Up to 4 people', status: 'Maintenance', until: 'Until 01:00 PM' },
    { id: 'd17', name: 'Desk 17', capacityLabel: 'Up to 1 person', status: 'Available' },
    { id: 'd18', name: 'Desk 18', capacityLabel: 'Up to 1 person', status: 'Occupied', until: 'Until 11:00 AM' },
  ],
}

export const START_TIMES = [
  '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM',
]
export const END_TIMES = [
  '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM',
  '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM',
]
