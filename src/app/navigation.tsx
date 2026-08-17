import { createContext, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

export type View =
  | { name: 'list' }
  | { name: 'detail'; bookingId: string }
  | { name: 'create' }
  | { name: 'edit'; bookingId: string }
  | { name: 'availability' }

interface NavContextValue {
  view: View
  navigate: (view: View) => void
}

const NavContext = createContext<NavContextValue | null>(null)

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<View>({ name: 'list' })

  const value = useMemo<NavContextValue>(
    () => ({
      view,
      navigate: (next) => {
        setView(next)
        window.scrollTo({ top: 0 })
      },
    }),
    [view],
  )

  return <NavContext.Provider value={value}>{children}</NavContext.Provider>
}

export function useNavigation() {
  const ctx = useContext(NavContext)
  if (!ctx) throw new Error('useNavigation must be used within NavigationProvider')
  return ctx
}
