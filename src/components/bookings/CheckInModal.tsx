import { LogIn } from 'lucide-react'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Avatar } from '@/components/ui/Avatar'
import type { Booking } from '@/lib/types'

interface CheckInModalProps {
  booking: Booking | null
  onClose: () => void
  onConfirm: () => void
}

export function CheckInModal({ booking, onClose, onConfirm }: CheckInModalProps) {
  return (
    <Modal open={Boolean(booking)} onClose={onClose} className="max-w-[480px]">
      {booking && (
        <div className="flex flex-col items-center text-center">
          <Avatar name={booking.member.name} size={56} />
          <h3 className="mt-4 text-xl font-semibold text-ink">
            Check in {booking.member.name}
          </h3>
          <p className="mt-1.5 text-sm text-muted">
            This will mark booking #{booking.id} as checked-in.
          </p>
          <div className="mt-6 grid w-full grid-cols-2 gap-3">
            <Button variant="secondary" onClick={onClose} className="text-ink">
              Cancel
            </Button>
            <Button variant="primary" onClick={onConfirm}>
              Confirm Check-in
              <LogIn className="size-[18px]" strokeWidth={2} />
            </Button>
          </div>
        </div>
      )}
    </Modal>
  )
}
