import { CalendarDays, CalendarPlus, Ticket, Users } from 'lucide-react'

function DashboardStats({ totalEvents, upcomingEvents, totalBookings, availableSeats }) {
  const stats = [
    { label: 'Total Events', value: totalEvents, icon: CalendarDays, tone: 'bg-indigo-50 text-primary' },
    { label: 'Upcoming Events', value: upcomingEvents, icon: CalendarPlus, tone: 'bg-violet-50 text-secondary' },
    { label: 'Total Bookings', value: totalBookings, icon: Ticket, tone: 'bg-green-50 text-success' },
    { label: 'Available Seats', value: availableSeats, icon: Users, tone: 'bg-amber-50 text-amber-700' },
  ]
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <article key={stat.label} className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.tone}`}>
              <Icon className="h-5 w-5" />
            </div>
            <p className="mt-5 text-sm text-muted-text">{stat.label}</p>
            <p className="mt-1 text-3xl font-bold text-main-text">{stat.value}</p>
          </article>
        )
      })}
    </div>
  )
}

export default DashboardStats
