import { useMemo, useState } from 'react'
import { Check, CheckCircle2, Plus } from 'lucide-react'
import { PageHeader } from '@/components/layout/PageHeader'
import { SectionCard } from '@/components/ui/SectionCard'
import { Field } from '@/components/ui/Field'
import { Select } from '@/components/ui/Select'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Button } from '@/components/ui/Button'
import { DateField } from '@/components/ui/DateField'
import { MemberCombobox } from '@/components/bookings/MemberCombobox'
import { ResultModal } from '@/components/bookings/ResultModal'
import type { ResultState } from '@/components/bookings/ResultModal'
import { useBookings } from '@/app/bookings-store'
import { useNavigation } from '@/app/navigation'
import { SPACES, SPACE_TYPES, START_TIMES, END_TIMES } from '@/data/bookings'
import type { Member, Space } from '@/lib/types'
import { formatDateCompact } from '@/lib/format'
import { cn } from '@/lib/cn'

const NOTE_LIMIT = 500

function toMinutes(t: string): number {
  const m = /(\d+):(\d+)\s*(AM|PM)/i.exec(t)
  if (!m) return 0
  let h = parseInt(m[1], 10)
  const min = parseInt(m[2], 10)
  const ap = m[3].toUpperCase()
  if (ap === 'PM' && h !== 12) h += 12
  if (ap === 'AM' && h === 12) h = 0
  return h * 60 + min
}

interface BookingFormPageProps {
  mode: 'create' | 'edit'
  bookingId?: string
}

export function BookingFormPage({ mode, bookingId }: BookingFormPageProps) {
  const { bookings, getBooking, createBooking, updateBooking } = useBookings()
  const { navigate } = useNavigation()
  const existing = bookingId ? getBooking(bookingId) : undefined

  const [member, setMember] = useState<Member | null>(existing?.member ?? null)
  const [spaceType, setSpaceType] = useState<string>(
    existing?.space.type ?? 'Meeting Room',
  )
  const [spaceId, setSpaceId] = useState<string>(existing?.space.id ?? 'mroomA')
  const [date, setDate] = useState<string>(existing?.date ?? '2026-08-20')
  const [startTime, setStartTime] = useState<string>(existing?.startTime ?? '10:00 AM')
  const [endTime, setEndTime] = useState<string>(existing?.endTime ?? '2:00 PM')
  const [attendees, setAttendees] = useState<string>(String(existing?.attendees ?? 10))
  const [note, setNote] = useState<string>(existing?.note ?? '')

  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [submitted, setSubmitted] = useState(false)
  const [result, setResult] = useState<ResultState | null>(null)

  const spacesForType = useMemo(
    () => SPACES.filter((s) => s.type === spaceType),
    [spaceType],
  )
  const selectedSpace: Space | undefined = SPACES.find((s) => s.id === spaceId)

  const isBooked = useMemo(() => {
    if (!selectedSpace || !date) return false
    return bookings.some(
      (b) =>
        b.id !== bookingId &&
        b.status !== 'Cancelled' &&
        b.space.id === selectedSpace.id &&
        b.date === date &&
        b.startTime === startTime,
    )
  }, [bookings, bookingId, selectedSpace, date, startTime])

  const attendeeCount = Number(attendees)
  const timeInvalid = toMinutes(endTime) <= toMinutes(startTime)

  const errors: Record<string, string | undefined> = {
    member: !member ? 'Please select a member.' : undefined,
    spaceType: !spaceType ? 'Please select a space type.' : undefined,
    space: !spaceId
      ? 'Please select a space.'
      : isBooked
        ? 'This space is already booked for the selected time.'
        : undefined,
    date: !date ? 'Please select a date.' : undefined,
    time: timeInvalid ? 'End time must be after the start time.' : undefined,
    attendees:
      !attendees || attendeeCount < 1
        ? 'Please enter the number of attendees.'
        : selectedSpace && attendeeCount > selectedSpace.capacity
          ? `This space can accommodate up to ${selectedSpace.capacity} people.`
          : undefined,
    note: note.length > NOTE_LIMIT ? 'Notes must be 500 characters or fewer.' : undefined,
  }

  const isValid = Object.values(errors).every((e) => !e)
  const showError = (field: string) =>
    (submitted || touched[field]) && errors[field] ? errors[field] : undefined

  const spaceAvailable =
    member && selectedSpace && date && !timeInvalid && !isBooked

  function markTouched(field: string) {
    setTouched((t) => ({ ...t, [field]: true }))
  }

  function handleSubmit() {
    setSubmitted(true)
    if (!isValid || !member || !selectedSpace) return

    const draft = {
      member,
      space: selectedSpace,
      date,
      startTime,
      endTime,
      durationHours: Math.max(1, Math.round((toMinutes(endTime) - toMinutes(startTime)) / 60)),
      attendees: attendeeCount,
      note,
    }

    if (mode === 'create') {
      const created = createBooking(draft)
      setResult({
        kind: 'created',
        message: 'Booking created successfully.',
        detail: `Your booking has been confirmed for ${selectedSpace.name} on ${formatDateCompact(date)}.`,
        onAction: () => navigate({ name: 'detail', bookingId: created.id }),
      })
    } else if (bookingId) {
      updateBooking(bookingId, draft)
      navigate({ name: 'detail', bookingId })
    }
  }

  const goBack = () =>
    mode === 'edit' && bookingId
      ? navigate({ name: 'detail', bookingId })
      : navigate({ name: 'list' })

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        onBack={() => navigate({ name: 'list' })}
        title={mode === 'create' ? 'Create New Booking' : 'Edit Booking'}
        subtitle={
          mode === 'create'
            ? 'Add a reservation for a member.'
            : `Update reservation details for #${bookingId}.`
        }
      />

      <div className="flex flex-col gap-6">
        <SectionCard title="MEMBER">
          <Field label="Member" required error={showError('member')}>
            <MemberCombobox
              value={member}
              onChange={(m) => {
                setMember(m)
                markTouched('member')
              }}
              error={Boolean(showError('member'))}
              onBlur={() => markTouched('member')}
            />
          </Field>
        </SectionCard>

        <SectionCard title="SPACE & TIME">
          <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
            <Field label="Space Type" required error={showError('spaceType')}>
              <Select
                placeholder="Select a space type"
                options={SPACE_TYPES}
                value={spaceType}
                error={Boolean(showError('spaceType'))}
                onChange={(e) => {
                  setSpaceType(e.target.value)
                  setSpaceId('')
                  markTouched('spaceType')
                }}
                onBlur={() => markTouched('spaceType')}
              />
            </Field>
            <Field label="Space" required error={showError('space')}>
              <Select
                placeholder="Select a space"
                options={spacesForType.map((s) => s.name)}
                value={selectedSpace?.name ?? ''}
                error={Boolean(showError('space'))}
                onChange={(e) => {
                  const s = spacesForType.find((sp) => sp.name === e.target.value)
                  setSpaceId(s?.id ?? '')
                  markTouched('space')
                }}
                onBlur={() => markTouched('space')}
              />
            </Field>

            <Field label="Date" required error={showError('date')}>
              <DateField
                value={date}
                onChange={(v) => {
                  setDate(v)
                  markTouched('date')
                }}
                error={Boolean(showError('date'))}
                onBlur={() => markTouched('date')}
              />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Start Time" required error={showError('time') ? ' ' : undefined}>
                <Select
                  options={START_TIMES}
                  value={startTime}
                  error={Boolean(showError('time'))}
                  onChange={(e) => {
                    setStartTime(e.target.value)
                    markTouched('time')
                  }}
                />
              </Field>
              <Field label="End Time" required error={showError('time')}>
                <Select
                  options={END_TIMES}
                  value={endTime}
                  error={Boolean(showError('time'))}
                  onChange={(e) => {
                    setEndTime(e.target.value)
                    markTouched('time')
                  }}
                />
              </Field>
            </div>
          </div>

          {/* Availability banner */}
          {spaceAvailable && !showError('space') && (
            <div className="mt-5 flex items-center gap-2 rounded-lg border border-status-green/30 bg-status-green/[0.07] px-3.5 py-3 text-sm font-medium text-status-green">
              <CheckCircle2 className="size-4 shrink-0" strokeWidth={2} />
              {selectedSpace!.name} is available for the selected time
            </div>
          )}
          {showError('space') && isBooked && (
            <div className="mt-5 flex items-center gap-2 rounded-lg border border-status-red/30 bg-status-red/[0.06] px-3.5 py-3 text-sm font-medium text-status-red">
              This space is already booked for the selected time.
            </div>
          )}
        </SectionCard>

        <SectionCard title="ADDITIONAL DETAILS">
          <div className="flex flex-col gap-5">
            <Field
              label="Number of Attendees"
              required
              error={showError('attendees')}
              hint={selectedSpace ? `Max capacity: ${selectedSpace.capacity} people` : undefined}
            >
              <Input
                type="number"
                min={1}
                value={attendees}
                error={Boolean(showError('attendees'))}
                onChange={(e) => {
                  setAttendees(e.target.value)
                  markTouched('attendees')
                }}
                onBlur={() => markTouched('attendees')}
              />
            </Field>
            <Field
              label="Note"
              error={showError('note')}
              hint={
                <span className={cn(note.length > NOTE_LIMIT && 'font-semibold text-status-red')}>
                  {note.length}/{NOTE_LIMIT}
                </span>
              }
            >
              <Textarea
                placeholder="Add any special requirements or setup notes..."
                value={note}
                error={Boolean(showError('note'))}
                onChange={(e) => {
                  setNote(e.target.value)
                  markTouched('note')
                }}
              />
            </Field>
          </div>
        </SectionCard>

        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={goBack} className="text-ink">
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit} disabled={submitted && !isValid}>
            {mode === 'create' ? (
              <>
                Create Booking
                <Plus className="size-5" strokeWidth={2} />
              </>
            ) : (
              <>
                Save Changes
                <Check className="size-5" strokeWidth={2} />
              </>
            )}
          </Button>
        </div>
      </div>

      <ResultModal result={result} onClose={() => setResult(null)} />
    </div>
  )
}
