import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PageHeader from '../components/common/PageHeader'
import EmptyState from '../components/common/EmptyState'
import BookingList from '../components/bookings/BookingList'
import CancelBookingModal from '../components/bookings/CancelBookingModal'
import { mockBookings } from '../data/mockBookings'
import { useEventStore } from '../context/EventContext'
import { formatCurrency } from '../utils/formatCurrency'

function MyBookingsPage() {
  const navigate = useNavigate()
  const [bookings, setBookings] = useState(mockBookings)
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(false)
  const { addSeats } = useEventStore()

  const confirmed = bookings.filter((booking) => booking.status === 'confirmed')
  const totalSpent = confirmed.reduce((sum, booking) => sum + booking.totalAmount, 0)

  const cancelBooking = () => {
    setLoading(true)
    window.setTimeout(() => {
      setBookings((current) =>
        current.map((booking) =>
          booking.id === selected.id ? { ...booking, status: 'cancelled' } : booking,
        ),
      )
      addSeats(selected.eventId, selected.tickets)
      setLoading(false)
      setSelected(null)
    }, 400)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader eyebrow="Your activity" title="My Bookings" description="View upcoming experiences and manage ticket cancellations." />
      {bookings.length > 0 && (
        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-white p-5"><p className="text-sm text-muted-text">Total bookings</p><p className="mt-1 text-2xl font-bold text-main-text">{bookings.length}</p></div>
          <div className="rounded-2xl border border-border bg-white p-5"><p className="text-sm text-muted-text">Confirmed</p><p className="mt-1 text-2xl font-bold text-success">{confirmed.length}</p></div>
          <div className="rounded-2xl border border-border bg-white p-5"><p className="text-sm text-muted-text">Confirmed spend</p><p className="mt-1 text-2xl font-bold text-main-text">{formatCurrency(totalSpent)}</p></div>
        </div>
      )}
      {bookings.length ? (
        <BookingList bookings={bookings} onCancel={setSelected} />
      ) : (
        <EmptyState title="No bookings yet" description="Explore events and book tickets to see them here." actionLabel="Explore events" onAction={() => navigate('/explore')} />
      )}
      <CancelBookingModal
        open={Boolean(selected)}
        booking={selected}
        onClose={() => setSelected(null)}
        onConfirm={cancelBooking}
        loading={loading}
      />
    </div>
  )
}

export default MyBookingsPage
