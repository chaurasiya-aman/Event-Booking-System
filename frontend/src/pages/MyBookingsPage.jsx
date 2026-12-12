
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PageHeader from '../components/common/PageHeader'
import EmptyState from '../components/common/EmptyState'
import BookingList from '../components/bookings/BookingList'
import CancelBookingModal from '../components/bookings/CancelBookingModal'
import { getMyBookings, cancelBooking as cancelBookingApi } from '../services/bookingService'
import { formatCurrency } from '../utils/formatCurrency'

function MyBookingsPage() {
  const navigate = useNavigate()

  const [bookings, setBookings] = useState([])
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(false)
  const [fetchLoading, setFetchLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadBookings = async () => {
      try {
        setFetchLoading(true)
        setError('')

        const response = await getMyBookings()
        setBookings(response.bookings || [])
      } catch (err) {
        setError(
          err.response?.data?.message || 'Unable to load your bookings.',
        )
      } finally {
        setFetchLoading(false)
      }
    }

    loadBookings()
  }, [])

  const confirmed = bookings.filter(
    (booking) => booking.status === 'confirmed',
  )

  const totalSpent = confirmed.reduce(
    (sum, booking) => sum + booking.totalAmount,
    0,
  )

  const handleCancelBooking = async () => {
    if (!selected) return

    try {
      setLoading(true)
      setError('')

      await cancelBookingApi(selected.id)

      const response = await getMyBookings()
      setBookings(response.bookings || [])

      setSelected(null)
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to cancel booking.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Your activity"
        title="My Bookings"
        description="View upcoming experiences and manage ticket cancellations."
      />

      {error && (
        <p className="mb-6 rounded-lg bg-red-50 p-3 text-sm font-semibold text-red-600">
          {error}
        </p>
      )}

      {fetchLoading ? (
        <p className="py-12 text-center text-muted-text">
          Loading your bookings...
        </p>
      ) : (
        <>
          {bookings.length > 0 && (
            <div className="mb-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-border bg-white p-5">
                <p className="text-sm text-muted-text">Total bookings</p>
                <p className="mt-1 text-2xl font-bold text-main-text">
                  {bookings.length}
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-white p-5">
                <p className="text-sm text-muted-text">Confirmed</p>
                <p className="mt-1 text-2xl font-bold text-success">
                  {confirmed.length}
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-white p-5">
                <p className="text-sm text-muted-text">Confirmed spend</p>
                <p className="mt-1 text-2xl font-bold text-main-text">
                  {formatCurrency(totalSpent)}
                </p>
              </div>
            </div>
          )}

          {bookings.length > 0 ? (
            <BookingList
              bookings={bookings}
              onCancel={setSelected}
            />
          ) : (
            <EmptyState
              title="No bookings yet"
              description="Explore events and book tickets to see them here."
              actionLabel="Explore events"
              onAction={() => navigate('/explore')}
            />
          )}
        </>
      )}

      <CancelBookingModal
        open={Boolean(selected)}
        booking={selected}
        onClose={() => setSelected(null)}
        onConfirm={handleCancelBooking}
        loading={loading}
      />
    </div>
  )
}

export default MyBookingsPage
