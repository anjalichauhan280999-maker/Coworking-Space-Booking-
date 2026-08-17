import { useRef } from 'react'
import { Calendar } from 'lucide-react'
import { controlClass } from '@/components/ui/Field'
import { formatDateCompact } from '@/lib/format'
import { cn } from '@/lib/cn'

interface DateFieldProps {
  /** ISO yyyy-mm-dd */
  value: string
  onChange: (iso: string) => void
  error?: boolean
  onBlur?: () => void
}

/**
 * A field that shows the date as "14 Aug 2026" (matching the design) while a
 * transparent native date input on top provides real date-picking.
 */
export function DateField({ value, onChange, error, onBlur }: DateFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <div
      className={cn(controlClass(error), 'relative flex h-11 cursor-pointer items-center')}
      onClick={() => inputRef.current?.showPicker?.()}
    >
      <span className={value ? 'text-ink' : 'text-faint'}>
        {value ? formatDateCompact(value) : 'Select a date'}
      </span>
      <Calendar className="pointer-events-none absolute right-3 size-4 text-muted" strokeWidth={2} />
      <input
        ref={inputRef}
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className="absolute inset-0 cursor-pointer opacity-0"
        aria-label="Date"
      />
    </div>
  )
}
