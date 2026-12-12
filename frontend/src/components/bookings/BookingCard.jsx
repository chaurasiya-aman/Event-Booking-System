import { CalendarDays, MapPin, Ticket } from 'lucide-react'
import Button from '../common/Button'
import BookingStatus from './BookingStatus'
import { formatCurrency } from '../../utils/formatCurrency'
import { formatDate } from '../../utils/formatDate'

function BookingCard({ booking, onCancel }) {
  const isPast = new Date(`${booking.eventDate}T${booking.eventTime}`) <= new Date()
  const canCancel = booking.status === 'confirmed' && !isPast
  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
      <div className="grid sm:grid-cols-[180px_1fr]">
        <div className="h-44 bg-slate-100 sm:h-full">
          <img src={booking.eventImage} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-muted-text">Booking #{booking.id}</p>
              <h2 className="mt-1 text-xl font-bold text-main-text">{booking.eventName}</h2>
            </div>
            <BookingStatus status={booking.status} />
          </div>
          <div className="mt-4 grid gap-2 text-sm text-muted-text sm:grid-cols-2">
            <p className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-primary" />{formatDate(booking.eventDate)} · {booking.eventTime}</p>
            <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" />{booking.venue}</p>
            <p className="flex items-center gap-2"><Ticket className="h-4 w-4 text-primary" />{booking.tickets} ticket{booking.tickets > 1 ? 's' : ''}</p>
            <p>Booked on {formatDate(booking.bookingDate)}</p>
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
            <div>
              <p className="text-xs text-muted-text">Total amount</p>
              <p className="text-lg font-bold text-main-text">{formatCurrency(booking.totalAmount)}</p>
            </div>
            {booking.status === 'confirmed' && (
              <Button variant="secondary" size="sm" disabled={!canCancel} onClick={() => onCancel(booking)}>
                {canCancel ? 'Cancel booking' : 'Event started'}
              </Button>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

export default BookingCard
