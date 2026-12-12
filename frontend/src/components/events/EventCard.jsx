import { Link } from 'react-router-dom'
import { CalendarDays, MapPin, Users } from 'lucide-react'
import Badge from '../common/Badge'
import Button from '../common/Button'
import { formatCurrency } from '../../utils/formatCurrency'
import { formatDate, getEventTimingStatus } from '../../utils/formatDate'

function EventCard({ event }) {
  const eventStatus = getEventTimingStatus(event.date, event.time)
  const eventPast = eventStatus === 'past'
  const soldOut = event.availableSeats <= 0
  return (
    <article className="group cursor-pointer overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <Link to={`/events/${event.id}`} className="relative block aspect-[16/10] overflow-hidden bg-slate-100">
        <img src={event.image} alt="" className={`h-full w-full object-cover transition duration-300 group-hover:scale-[1.03] ${eventPast ? 'opacity-60 grayscale-[15%]' : ''}`} />
        <Badge tone="primary" className="absolute left-4 top-4 bg-white/95 shadow-sm">
          {event.category}
        </Badge>
        <div className="absolute right-4 top-4 flex flex-col items-end gap-2">
          <Badge
            tone={eventPast ? 'neutral' : eventStatus === 'today' ? 'warning' : 'success'}
            className="bg-white/95 shadow-sm"
          >
            {eventPast ? 'Event passed' : eventStatus === 'today' ? 'Today' : 'Upcoming'}
          </Badge>
          {!eventPast && soldOut && <Badge tone="danger" className="bg-white/95">Sold out</Badge>}
        </div>
      </Link>
      <div className={`p-5 ${eventPast ? 'opacity-65' : ''}`}>
        <h3 className="line-clamp-2 text-lg font-bold leading-snug text-main-text">
          <Link to={`/events/${event.id}`} className="hover:text-primary">{event.name}</Link>
        </h3>
        <div className="mt-4 space-y-2 text-sm text-muted-text">
          <p className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-primary" />{formatDate(event.date)} · {event.time}</p>
          <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /><span className="truncate">{event.venue}, {event.location}</span></p>
          <p className="flex items-center gap-2"><Users className="h-4 w-4 text-primary" />{eventPast ? 'Ticket sales closed' : soldOut ? 'No seats remaining' : `${event.availableSeats} seats available`}</p>
        </div>
        <div className="mt-5 flex items-end justify-between gap-3 border-t border-border pt-4">
          <div>
            <p className="text-xs text-muted-text">From</p>
            <p className="text-lg font-bold text-main-text">{formatCurrency(event.price)}</p>
          </div>
          <Link to={`/events/${event.id}`}>
            <Button size="sm" variant="secondary">{eventPast ? 'View event' : 'View details'}</Button>
          </Link>
        </div>
      </div>
    </article>
  )
}

export default EventCard
