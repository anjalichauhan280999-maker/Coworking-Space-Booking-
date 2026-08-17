import { useEffect } from 'react'
import { BadgeCheck, ArrowUpRight, Trash2 } from 'lucide-react'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'

export type ResultKind = 'checkedIn' | 'cancelled' | 'created'

export interface ResultState {
  kind: ResultKind
  message: string
  /** shown as a secondary line for the "created" success */
  detail?: string
  /** action for the "created" success ("View Booking") */
  onAction?: () => void
}

interface ResultModalProps {
  result: ResultState | null
  onClose: () => void
}

export function ResultModal({ result, onClose }: ResultModalProps) {
  const autoDismiss = result?.kind !== 'created'

  useEffect(() => {
    if (!result || !autoDismiss) return
    const t = setTimeout(onClose, 1600)
    return () => clearTimeout(t)
  }, [result, autoDismiss, onClose])

  return (
    <Modal
      open={Boolean(result)}
      onClose={onClose}
      dismissible={!autoDismiss}
      className="max-w-[420px]"
    >
      {result && (
        <div className="flex flex-col items-center text-center">
          {result.kind === 'cancelled' ? (
            <Trash2 className="size-9 text-status-red" strokeWidth={2} />
          ) : (
            <BadgeCheck className="size-10 text-status-green" strokeWidth={2} />
          )}
          <h3 className="mt-3 text-lg font-semibold text-ink">{result.message}</h3>
          {result.detail && (
            <p className="mt-1.5 max-w-[300px] text-sm text-muted">{result.detail}</p>
          )}
          {result.onAction && (
            <Button
              variant="secondary"
              onClick={result.onAction}
              className="mt-6 w-full text-ink"
            >
              View Booking
              <ArrowUpRight className="size-[18px]" strokeWidth={2} />
            </Button>
          )}
        </div>
      )}
    </Modal>
  )
}
