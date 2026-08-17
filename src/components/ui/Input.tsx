import type { InputHTMLAttributes, ReactNode } from 'react'
import { controlClass } from '@/components/ui/Field'
import { cn } from '@/lib/cn'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean
  /** icon rendered on the right (e.g. calendar) */
  rightIcon?: ReactNode
}

export function Input({ error, rightIcon, className, ...rest }: InputProps) {
  if (rightIcon) {
    return (
      <div className="relative">
        <input className={cn(controlClass(error), 'h-11 pr-10', className)} {...rest} />
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-faint">
          {rightIcon}
        </span>
      </div>
    )
  }
  return <input className={cn(controlClass(error), 'h-11', className)} {...rest} />
}
