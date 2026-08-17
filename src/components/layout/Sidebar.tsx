import type { LucideIcon } from 'lucide-react'
import {
  Armchair,
  CalendarCheck,
  ChevronDown,
  ClipboardList,
  CreditCard,
  HelpCircle,
  LayoutGrid,
  Map,
  PanelLeft,
  Settings,
  Users,
  Video,
} from 'lucide-react'
import { Logo } from '@/components/layout/Logo'
import { Avatar } from '@/components/ui/Avatar'
import { useNavigation } from '@/app/navigation'
import type { View } from '@/app/navigation'
import { cn } from '@/lib/cn'

interface NavItem {
  label: string
  icon: LucideIcon
  target?: View['name']
}

interface NavGroup {
  heading?: string
  items: NavItem[]
}

const GROUPS: NavGroup[] = [
  {
    items: [
      { label: 'Dashboard', icon: LayoutGrid },
      { label: 'Bookings', icon: CalendarCheck, target: 'list' },
    ],
  },
  {
    heading: 'SPACES',
    items: [
      { label: 'Meeting Rooms', icon: Video, target: 'availability' },
      { label: 'Desks', icon: Armchair },
      { label: 'Floor Map', icon: Map },
    ],
  },
  {
    heading: 'MANAGE',
    items: [
      { label: 'Payment', icon: CreditCard },
      { label: 'Members', icon: Users },
      { label: 'Report', icon: ClipboardList },
      { label: 'Settings', icon: Settings },
    ],
  },
]

interface SidebarProps {
  onNavigate?: () => void
}

export function Sidebar({ onNavigate }: SidebarProps) {
  const { view, navigate } = useNavigation()

  const activeTarget: View['name'] =
    view.name === 'availability' ? 'availability' : 'list'

  function go(item: NavItem) {
    if (!item.target) return
    if (item.target === 'list') navigate({ name: 'list' })
    if (item.target === 'availability') navigate({ name: 'availability' })
    onNavigate?.()
  }

  return (
    <div className="flex h-full flex-col gap-3.5 bg-ink p-3.5">
      {/* Brand */}
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center gap-2.5">
          <Logo size={32} />
          <span className="text-2xl font-semibold text-white">Hive</span>
        </div>
        <button
          type="button"
          onClick={onNavigate}
          className="grid size-8 place-items-center rounded-md text-white/70 transition-colors hover:bg-white/10"
          aria-label="Toggle sidebar"
        >
          <PanelLeft className="size-5" strokeWidth={2} />
        </button>
      </div>

      {/* Nav */}
      <nav className="sidebar-scroll flex flex-1 flex-col gap-5 overflow-y-auto">
        {GROUPS.map((group, gi) => (
          <div key={gi} className="flex flex-col gap-1.5">
            {group.heading && (
              <p className="px-3 py-0 text-xs tracking-wide5 text-muted/90">
                {group.heading}
              </p>
            )}
            {group.items.map((item) => {
              const active = Boolean(item.target) && item.target === activeTarget
              const Icon = item.icon
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => go(item)}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-lg p-3 text-left text-sm tracking-wide5 transition-colors',
                    active
                      ? 'bg-white/10 font-semibold text-white'
                      : 'text-faint hover:bg-white/[0.06] hover:text-white/90',
                  )}
                >
                  <Icon className="size-5 shrink-0" strokeWidth={2} />
                  <span className="truncate">{item.label}</span>
                </button>
              )
            })}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="flex flex-col gap-2">
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-lg p-3 text-left text-sm tracking-wide5 text-faint transition-colors hover:bg-white/[0.06] hover:text-white/90"
        >
          <HelpCircle className="size-5 shrink-0" strokeWidth={2} />
          Help Center
        </button>
        <button
          type="button"
          className="flex w-full items-center gap-2.5 rounded-xl bg-white/10 p-3 text-left transition-colors hover:bg-white/[0.14]"
        >
          <Avatar name="Alex Rivera" size={32} className="rounded-lg" />
          <span className="flex-1 truncate text-base font-semibold text-white">
            Alex Rivera
          </span>
          <ChevronDown className="size-3.5 shrink-0 text-white/70" strokeWidth={2.5} />
        </button>
      </div>
    </div>
  )
}
