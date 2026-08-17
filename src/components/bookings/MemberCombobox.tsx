import { useCallback, useMemo, useState } from 'react'
import { ChevronDown, X } from 'lucide-react'
import { Avatar } from '@/components/ui/Avatar'
import { controlClass } from '@/components/ui/Field'
import { useClickOutside } from '@/lib/useClickOutside'
import { MEMBERS } from '@/data/bookings'
import type { Member } from '@/lib/types'
import { cn } from '@/lib/cn'

interface MemberComboboxProps {
  value: Member | null
  onChange: (member: Member | null) => void
  error?: boolean
  onBlur?: () => void
}

export function MemberCombobox({ value, onChange, error, onBlur }: MemberComboboxProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const close = useCallback(() => {
    setOpen(false)
    onBlur?.()
  }, [onBlur])
  const ref = useClickOutside<HTMLDivElement>(close)

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return MEMBERS
    return MEMBERS.filter(
      (m) =>
        m.name.toLowerCase().includes(q) || m.company.toLowerCase().includes(q),
    )
  }, [query])

  return (
    <div className="flex flex-col gap-2.5" ref={ref}>
      <div className="relative">
        <input
          className={cn(controlClass(error), 'h-11 cursor-text pr-10')}
          placeholder="Search by name or company..."
          value={open ? query : value?.name ?? ''}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setOpen(true)
            setQuery(e.target.value)
          }}
        />
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted"
          strokeWidth={2}
        />
        {open && (
          <div className="absolute z-30 mt-2 max-h-64 w-full overflow-auto rounded-xl border border-line-card bg-white p-1.5 shadow-soft">
            {results.length === 0 && (
              <p className="px-3 py-2 text-sm text-faint">No members found.</p>
            )}
            {results.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  onChange(m)
                  setQuery('')
                  setOpen(false)
                  onBlur?.()
                }}
                className="flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-canvas"
              >
                <Avatar name={m.name} size={32} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-ink">{m.name}</p>
                  <p className="truncate text-xs text-faint">{m.company}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {value && (
        <div className="flex items-center gap-3 rounded-lg border border-line bg-canvas px-3 py-2.5">
          <Avatar name={value.name} size={36} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-ink">{value.name}</p>
            <p className="truncate text-xs text-faint">{value.company}</p>
          </div>
          <button
            type="button"
            onClick={() => onChange(null)}
            className="grid size-6 place-items-center rounded-md text-muted transition-colors hover:bg-black/5"
            aria-label="Remove member"
          >
            <X className="size-4" strokeWidth={2} />
          </button>
        </div>
      )}
    </div>
  )
}
