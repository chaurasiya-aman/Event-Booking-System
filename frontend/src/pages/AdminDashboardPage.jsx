import { Link } from 'react-router-dom'
import { ArrowRight, CalendarPlus, Ticket } from 'lucide-react'
import DashboardStats from '../components/admin/DashboardStats'
import PageHeader from '../components/common/PageHeader'
import Button from '../components/common/Button'
import Badge from '../components/common/Badge'
import { useEventStore } from '../context/EventContext'
import { mockBookings } from '../data/mockBookings'
import { formatCurrency } from '../utils/formatCurrency'
import { formatDate } from '../utils/formatDate'

function AdminDashboardPage() {
  const { events } = useEventStore()
  const availableSeats = events.reduce((sum, event) => sum + event.availableSeats, 0)
  const upcomingEvents = events.filter((event) => new Date(`${event.date}T${event.time}`) > new Date()).length

  return (
    <div>
      <PageHeader
        eyebrow="Workspace"
        title="Dashboard"
        description="Monitor event performance and recent booking activity."
        actions={
          <>
            <Link to="/admin/events/create"><Button><CalendarPlus className="h-4 w-4" />Create event</Button></Link>
          </>
        }
      />
      <DashboardStats totalEvents={events.length} upcomingEvents={upcomingEvents} totalBookings={mockBookings.length} availableSeats={availableSeats} />

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_.6fr]">
        <section className="rounded-2xl border border-border bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div><p className="text-xs font-bold uppercase tracking-wide text-primary">Catalogue</p><h2 className="mt-1 text-lg font-bold text-main-text">Recent events</h2></div>
            <Link to="/admin/events" className="flex items-center gap-1 text-sm font-bold text-primary">View all <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-5 space-y-3">
            {events.slice(0, 4).map((event) => (
              <Link key={event.id} to={`/admin/events/${event.id}/edit`} className="flex items-center gap-3 rounded-xl border border-border p-3 hover:border-primary/50">
                <img src={event.image} alt="" className="h-12 w-12 rounded-lg object-cover" />
                <div className="min-w-0 flex-1"><p className="truncate text-sm font-bold text-main-text">{event.name}</p><p className="mt-1 text-xs text-muted-text">{formatDate(event.date)} · {event.venue}</p></div>
                <Badge tone={event.availableSeats ? 'success' : 'danger'}>{event.availableSeats} seats</Badge>
              </Link>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-white p-5 sm:p-6">
          <p className="text-xs font-bold uppercase tracking-wide text-primary">Activity</p>
          <h2 className="mt-1 text-lg font-bold text-main-text">Recent bookings</h2>
          <div className="mt-5 space-y-4">
            {mockBookings.map((booking) => (
              <div key={booking.id} className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-primary"><Ticket className="h-4 w-4" /></span>
                <div className="min-w-0 flex-1"><p className="truncate text-sm font-bold text-main-text">{booking.eventName}</p><p className="mt-1 text-xs text-muted-text">{booking.tickets} tickets · {formatCurrency(booking.totalAmount)}</p></div>
                <Badge tone={booking.status === 'confirmed' ? 'success' : 'neutral'}>{booking.status}</Badge>
              </div>
            ))}
          </div>
          <Link to="/admin/bookings"><Button variant="secondary" className="mt-6 w-full">View all activity</Button></Link>
        </section>
      </div>
    </div>
  )
}

export default AdminDashboardPage
