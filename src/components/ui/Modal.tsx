import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface ModalProps {
  open: boolean
  onClose: () => void
  children: ReactNode
  className?: string
  /** disable backdrop-click / escape close (e.g. transient success toasts) */
  dismissible?: boolean
}

export function Modal({
  open,
  onClose,
  children,
  className,
  dismissible = true,
}: ModalProps) {
  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && dismissible) onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose, dismissible])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px] animate-[fadeIn_.15s_ease-out]"
        onClick={dismissible ? onClose : undefined}
      />
      <div
        className={cn(
          'relative z-10 w-full max-w-md rounded-[20px] bg-white p-8 shadow-modal animate-[popIn_.16s_ease-out]',
          className,
        )}
      >
        {children}
      </div>
    </div>
  )
}
