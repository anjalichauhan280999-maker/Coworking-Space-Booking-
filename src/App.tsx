import { AppShell } from '@/components/layout/AppShell'
import { NavigationProvider, useNavigation } from '@/app/navigation'
import { BookingsProvider } from '@/app/bookings-store'
import { BookingsListPage } from '@/pages/BookingsListPage'
import { BookingDetailPage } from '@/pages/BookingDetailPage'
import { BookingFormPage } from '@/pages/BookingFormPage'
import { SpaceAvailabilityPage } from '@/pages/SpaceAvailabilityPage'

function CurrentView() {
  const { view } = useNavigation()
  switch (view.name) {
    case 'list':
      return <BookingsListPage />
    case 'detail':
      return <BookingDetailPage bookingId={view.bookingId} />
    case 'create':
      return <BookingFormPage mode="create" />
    case 'edit':
      return <BookingFormPage mode="edit" bookingId={view.bookingId} />
    case 'availability':
      return <SpaceAvailabilityPage />
    default:
      return <BookingsListPage />
  }
}

export default function App() {
  return (
    <BookingsProvider>
      <NavigationProvider>
        <AppShell>
          <CurrentView />
        </AppShell>
      </NavigationProvider>
    </BookingsProvider>
  )
}
