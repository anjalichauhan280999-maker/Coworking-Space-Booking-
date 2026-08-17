import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface SectionCardProps {
  title: string
  icon?: LucideIcon
  children: ReactNode
  className?: string
  bodyClassName?: string
}

/** White card with an accent-bar section header (purple bar + optional icon + title). */
export function SectionCard({
  title,
  icon: Icon,
  children,
  className,
  bodyClassName,
}: SectionCardProps) {
  return (
    <section
      className={cn(
        'rounded-panel border border-line-card bg-white p-5 shadow-card sm:p-6',
        className,
      )}
    >
      <div className="mb-5 flex items-center gap-2.5">
        <span className="h-4 w-[3px] shrink-0 rounded-full bg-brand" />
        {Icon && <Icon className="size-[18px] text-ink" strokeWidth={2} />}
        <h2 className="text-xs font-bold tracking-wide5 text-ink">{title}</h2>
      </div>
      <div className={bodyClassName}>{children}</div>
    </section>
  )
}
