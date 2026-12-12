import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { CalendarDays, MapPin, ShieldCheck, Ticket } from 'lucide-react'
import Badge from '../components/common/Badge'
import Button from '../components/common/Button'
import EmptyState from '../components/common/EmptyState'
import TicketSelector from '../components/events/TicketSelector'
import EventGrid from '../components/events/EventGrid'
import { useEventStore } from '../context/EventContext'
import { useAuth } from '../hooks/useAuth'
import { formatCurrency } from '../utils/formatCurrency'
import { formatDate, formatTime, getEventTimingStatus } from '../utils/formatDate'

function EventDetailsPage() {
  const { eventId } = useParams()
  const navigate = useNavigate()
  const { events, updateEvent } = useEventStore()
  const { isAuthenticated } = useAuth()
  const event = events.find((item) => item.id === eventId)
  const [quantity, setQuantity] = useState(1)
  const [notice, setNotice] = useState('')

  if (!event) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <EmptyState title="Event not found" description="This event may have been removed or the link is incorrect." actionLabel="Explore events" onAction={() => navigate('/explore')} />
      </div>
    )
  }

  const eventStatus = getEventTimingStatus(event.date, event.time)
  const eventPast = eventStatus === 'past'
  const soldOut = event.availableSeats <= 0
  const bookingDisabled = soldOut || eventPast

  const handleBooking = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/events/${event.id}` } })
      return
    }
    if (bookingDisabled) return
    updateEvent(event.id, { availableSeats: event.availableSeats - quantity })
    setNotice(`${quantity} ticket${quantity > 1 ? 's' : ''} added to your mock booking`)
  }

  const related = events.filter((item) => item.id !== event.id && item.category === event.category).slice(0, 3)

  return (
    <div>
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-slate-100">
            <img src={event.image} alt="" className={`h-[260px] w-full object-cover sm:h-[380px] lg:h-[440px] ${eventPast ? 'opacity-60 grayscale-[15%]' : ''}`} />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/50 to-transparent" />
            <Badge tone="primary" className="absolute left-5 top-5 bg-white/95">{event.category}</Badge>
            <Badge
              tone={eventPast ? 'neutral' : eventStatus === 'today' ? 'warning' : 'success'}
              className="absolute right-5 top-5 bg-white/95"
            >
              {eventPast ? 'Event passed' : eventStatus === 'today' ? 'Today' : 'Upcoming'}
            </Badge>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="pt-2">
            <h1 className="text-3xl font-bold tracking-tight text-main-text sm:text-4xl">{event.name}</h1>
            <div className="mt-5 grid gap-3 text-sm text-muted-text sm:grid-cols-2">
              <p className="flex items-center gap-2"><CalendarDays className="h-5 w-5 text-primary" /><span><strong className="text-main-text">{formatDate(event.date)}</strong><br />{formatTime(event.time)}</span></p>
              <p className="flex items-center gap-2"><MapPin className="h-5 w-5 text-primary" /><span><strong className="text-main-text">{event.venue}</strong><br />{event.location}</span></p>
            </div>
            <div className="mt-8 border-t border-border pt-7">
              <h2 className="text-xl font-bold text-main-text">About this event</h2>
              <p className="mt-3 leading-7 text-muted-text">{event.description}</p>
            </div>
          </div>

          <aside className="lg:-mt-24">
            <div className="sticky top-24 rounded-2xl border border-border bg-white p-5 shadow-xl shadow-slate-200/60">
              <p className="text-sm text-muted-text">Ticket price</p>
              <p className="mt-1 text-3xl font-bold text-main-text">{formatCurrency(event.price)}</p>
              <p className="mt-2 text-sm text-muted-text">
                {eventPast ? 'Ticket sales closed' : soldOut ? 'Sold out' : `${event.availableSeats} seats available`}
              </p>
              <div className="mt-5 border-t border-border pt-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-main-text">Tickets</p>
                    <p className="mt-1 text-xs text-muted-text">Maximum 10 per booking</p>
                  </div>
                  <TicketSelector quantity={quantity} onChange={setQuantity} max={event.availableSeats} disabled={bookingDisabled} />
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-border pt-5">
                  <span className="text-sm font-semibold text-muted-text">Total</span>
                  <span className="text-xl font-bold text-main-text">{formatCurrency(event.price * quantity)}</span>
                </div>
                {notice && <p className="mt-4 rounded-lg bg-green-50 p-3 text-sm font-semibold text-success">{notice}</p>}
                <Button
                  className="mt-5 w-full"
                  size="lg"
                  disabled={bookingDisabled}
                  onClick={handleBooking}
                >
                  {eventPast ? 'Event passed' : soldOut ? 'Sold out' : 'Book tickets'}
                </Button>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-text">
                  <ShieldCheck className="h-4 w-4" /> Secure checkout with the Evently backend
                </p>
              </div>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <div className="mt-12">
            <h2 className="mb-6 text-2xl font-bold text-main-text">You may also like</h2>
            <EventGrid events={related} />
          </div>
        )}
      </section>
    </div>
  )
}

export default EventDetailsPage
