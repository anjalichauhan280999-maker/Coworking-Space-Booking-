import { useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import {
  ArrowUpRight,
  Armchair,
  Check,
  DoorClosed,
  Info,
  Plus,
  Video,
} from 'lucide-react'
import { PageHeader } from '@/components/layout/PageHeader'
import { Field } from '@/components/ui/Field'
import { Select } from '@/components/ui/Select'
import { DateField } from '@/components/ui/DateField'
import { Button } from '@/components/ui/Button'
import { AvailabilityBadge } from '@/components/ui/StatusBadge'
import { useNavigation } from '@/app/navigation'
import { AVAILABILITY, SPACE_TYPES, START_TIMES, END_TIMES } from '@/data/bookings'
import type { AvailabilitySpace } from '@/lib/types'

const SECTION_ICONS: Record<string, LucideIcon> = {
  'Meeting Rooms': Video,
  'Private Cabins': DoorClosed,
  Desk: Armchair,
}

export function SpaceAvailabilityPage() {
  const { navigate } = useNavigation()
  const [date, setDate] = useState('2026-08-14')
  const [spaceType, setSpaceType] = useState('Meeting Room')
  const [startTime, setStartTime] = useState('10:00 AM')
  const [endTime, setEndTime] = useState('2:00 PM')

  return (
    <>
      <PageHeader
        title="Space Availability"
        subtitle="Check room and desk availability before creating a booking."
      />

      <div className="flex flex-col gap-6">
        {/* Check availability */}
        <section className="rounded-panel border border-line-card bg-white p-5 shadow-card sm:p-6">
          <div className="mb-5 flex items-center gap-2.5">
            <span className="h-4 w-[3px] shrink-0 rounded-full bg-brand" />
            <h2 className="text-sm font-bold text-ink">Check Availability</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_auto] lg:items-end">
            <Field label="Date">
              <DateField value={date} onChange={setDate} />
            </Field>
            <Field label="Space Type" required>
              <Select options={SPACE_TYPES} value={spaceType} onChange={(e) => setSpaceType(e.target.value)} />
            </Field>
            <Field label="Start Time" required>
              <Select options={START_TIMES} value={startTime} onChange={(e) => setStartTime(e.target.value)} />
            </Field>
            <Field label="End Time" required>
              <Select options={END_TIMES} value={endTime} onChange={(e) => setEndTime(e.target.value)} />
            </Field>
            <Button variant="primary" className="h-11">
              Check Availability
              <Check className="size-5" strokeWidth={2} />
            </Button>
          </div>
        </section>

        {Object.entries(AVAILABILITY).map(([section, spaces]) => (
          <SpaceSection
            key={section}
            title={section}
            icon={SECTION_ICONS[section]}
            spaces={spaces}
            showViewAll={section === 'Desk'}
            onBook={() => navigate({ name: 'create' })}
          />
        ))}
      </div>
    </>
  )
}

function SpaceSection({
  title,
  icon: Icon,
  spaces,
  showViewAll,
  onBook,
}: {
  title: string
  icon: LucideIcon
  spaces: AvailabilitySpace[]
  showViewAll?: boolean
  onBook: () => void
}) {
  return (
    <section className="rounded-panel border border-line-card bg-white p-5 shadow-card sm:p-6">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="h-4 w-[3px] shrink-0 rounded-full bg-brand" />
          <Icon className="size-[18px] text-ink" strokeWidth={2} />
          <h2 className="text-sm font-bold tracking-wide5 text-ink">{title.toUpperCase()}</h2>
          <span className="text-sm text-faint">({spaces.length})</span>
        </div>
        {showViewAll && (
          <button
            type="button"
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand transition-opacity hover:opacity-80"
          >
            View All
            <ArrowUpRight className="size-4" strokeWidth={2} />
          </button>
        )}
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {spaces.map((s) => (
          <AvailabilityCard key={s.id} space={s} onBook={onBook} />
        ))}
      </div>
    </section>
  )
}

function AvailabilityCard({
  space,
  onBook,
}: {
  space: AvailabilitySpace
  onBook: () => void
}) {
  const available = space.status === 'Available'
  return (
    <div className="flex flex-col justify-between gap-4 rounded-card border border-line-card bg-white p-4">
      <div>
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-bold text-ink">{space.name}</p>
          <AvailabilityBadge status={space.status} />
        </div>
        <p className="mt-1 text-xs text-faint">{space.capacityLabel}</p>
      </div>
      {available ? (
        <button
          type="button"
          onClick={onBook}
          className="flex items-center justify-center gap-2 rounded-lg border border-brand/40 bg-white px-4 py-2.5 text-sm font-semibold text-brand transition-colors hover:bg-brand/5"
        >
          Book this space
          <Plus className="size-4" strokeWidth={2} />
        </button>
      ) : (
        <div className="flex items-center gap-1.5 text-xs text-faint">
          <Info className="size-3.5" strokeWidth={2} />
          {space.until ?? space.capacityLabel}
        </div>
      )}
    </div>
  )
}
