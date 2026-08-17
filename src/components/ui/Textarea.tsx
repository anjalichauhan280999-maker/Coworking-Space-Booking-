import type { TextareaHTMLAttributes } from 'react'
import { controlClass } from '@/components/ui/Field'
import { cn } from '@/lib/cn'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean
}

export function Textarea({ error, className, ...rest }: TextareaProps) {
  return (
    <textarea
      className={cn(controlClass(error), 'min-h-[120px] resize-y py-3 leading-5', className)}
      {...rest}
    />
  )
}
