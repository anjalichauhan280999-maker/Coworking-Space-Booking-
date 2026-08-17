import type { SelectHTMLAttributes } from 'react'
import { ChevronDown } from 'lucide-react'
import { controlClass } from '@/components/ui/Field'
import { cn } from '@/lib/cn'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean
  placeholder?: string
  options: string[]
}

export function Select({
  error,
  placeholder,
  options,
  className,
  value,
  ...rest
}: SelectProps) {
  return (
    <div className="relative">
      <select
        value={value}
        className={cn(
          controlClass(error),
          'h-11 cursor-pointer appearance-none pr-10',
          !value && placeholder ? 'text-faint' : 'text-ink',
          className,
        )}
        {...rest}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt} value={opt} className="text-ink">
            {opt}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted"
        strokeWidth={2}
      />
    </div>
  )
}
