import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface FieldProps {
  label: string
  required?: boolean
  error?: string
  /** right-aligned hint next to the label, e.g. "Max capacity: 12 people" */
  hint?: ReactNode
  htmlFor?: string
  children: ReactNode
  className?: string
}

export function Field({
  label,
  required,
  error,
  hint,
  htmlFor,
  children,
  className,
}: FieldProps) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <div className="flex items-baseline gap-2">
        <label htmlFor={htmlFor} className="text-sm font-medium text-ink">
          {label}
          {required && <span className="ml-0.5 text-status-red">*</span>}
        </label>
        {hint && <span className="text-xs italic text-faint">{hint}</span>}
      </div>
      {children}
      {error && <p className="text-xs font-medium text-status-red">{error}</p>}
    </div>
  )
}

/** Shared control chrome so inputs/selects/textareas look identical. */
export function controlClass(error?: boolean): string {
  return cn(
    'w-full rounded-lg border bg-white px-3 text-sm text-ink placeholder:text-faint',
    'focus:outline-none focus:ring-2 focus:ring-brand/30',
    error ? 'border-status-red focus:ring-status-red/20' : 'border-line-input',
  )
}
