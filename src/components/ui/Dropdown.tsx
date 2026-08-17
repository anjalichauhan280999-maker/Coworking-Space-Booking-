import { useCallback, useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Check, ChevronDown } from 'lucide-react'
import { useClickOutside } from '@/lib/useClickOutside'
import { cn } from '@/lib/cn'

interface DropdownProps {
  icon?: LucideIcon
  value: string
  options: string[]
  onChange: (value: string) => void
  align?: 'left' | 'right'
}

/** Bordered pill trigger + popover menu, used by the filter toolbar. */
export function Dropdown({
  icon: Icon,
  value,
  options,
  onChange,
  align = 'left',
}: DropdownProps) {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const ref = useClickOutside<HTMLDivElement>(close)

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex h-10 items-center gap-2 rounded-lg border border-line bg-white px-3 text-sm text-ink transition-colors hover:bg-canvas"
      >
        {Icon && <Icon className="size-4 text-muted" strokeWidth={2} />}
        <span className="whitespace-nowrap">{value}</span>
        <ChevronDown
          className={cn('size-4 text-muted transition-transform', open && 'rotate-180')}
          strokeWidth={2}
        />
      </button>
      {open && (
        <div
          className={cn(
            'absolute z-30 mt-2 max-h-72 min-w-[200px] overflow-auto rounded-xl border border-line-card bg-white p-1.5 shadow-soft',
            align === 'right' ? 'right-0' : 'left-0',
          )}
        >
          {options.map((opt) => {
            const active = opt === value
            return (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  onChange(opt)
                  setOpen(false)
                }}
                className={cn(
                  'flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors',
                  active ? 'bg-brand/5 font-semibold text-brand' : 'text-ink hover:bg-canvas',
                )}
              >
                <span className="whitespace-nowrap">{opt}</span>
                {active && <Check className="size-4 shrink-0" strokeWidth={2.5} />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
