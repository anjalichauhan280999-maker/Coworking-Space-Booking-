import { initials } from '@/lib/format'
import { cn } from '@/lib/cn'

interface AvatarProps {
  name: string
  size?: number
  className?: string
}

// Muted, tasteful palette echoing the Figma "animoji" mauve family.
const PALETTE = [
  '#b190b6',
  '#7c8bd6',
  '#e0955f',
  '#5ba897',
  '#c77d9b',
  '#8a7cd6',
  '#5f9bd6',
  '#c9a05a',
]

function colorFor(name: string): string {
  let hash = 0
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) >>> 0
  return PALETTE[hash % PALETTE.length]
}

export function Avatar({ name, size = 36, className }: AvatarProps) {
  return (
    <div
      className={cn(
        'flex shrink-0 items-center justify-center overflow-hidden rounded-full font-semibold text-white',
        className,
      )}
      style={{
        width: size,
        height: size,
        backgroundColor: colorFor(name),
        fontSize: Math.round(size * 0.38),
      }}
      aria-hidden
    >
      {initials(name)}
    </div>
  )
}
