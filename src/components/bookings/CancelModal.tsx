import { Trash2 } from 'lucide-react'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import type { Booking } from '@/lib/types'

interface CancelModalProps {
  booking: Booking | null
  onClose: () => void
  onConfirm: () => void
}

export function CancelModal({ booking, onClose, onConfirm }: CancelModalProps) {
  return (
    <Modal open={Boolean(booking)} onClose={onClose} className="max-w-[480px]">
      {booking && (
        <div className="flex flex-col items-center text-center">
          <span className="grid size-12 place-items-center rounded-full bg-status-red/10 text-status-red">
            <Trash2 className="size-6" strokeWidth={2} />
          </span>
          <h3 className="mt-4 text-xl font-semibold text-ink">Cancel this booking.</h3>
          <p className="mt-1.5 max-w-[320px] text-sm text-muted">
            Are you sure you want to cancel booking #{booking.id}? This action cannot be
            undone.
          </p>
          <div className="mt-6 grid w-full grid-cols-2 gap-3">
            <Button variant="secondary" onClick={onClose} className="text-ink">
              Keep Booking
            </Button>
            <Button variant="dangerSolid" onClick={onConfirm}>
              Cancel Booking
            </Button>
          </div>
        </div>
      )}
    </Modal>
  )
}
