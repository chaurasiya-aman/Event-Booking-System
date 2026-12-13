
import { useEffect, useState } from 'react'
import { Ticket } from 'lucide-react'
import PageHeader from '../components/common/PageHeader'
import Badge from '../components/common/Badge'
import { formatCurrency } from '../utils/formatCurrency'
import { formatDate } from '../utils/formatDate'
import { getAllBookings } from '../services/bookingService'

function AdminBookingsPage() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await getAllBookings()
        setBookings(response.bookings || [])
      } catch (err) {
        setError(
          err.response?.data?.message || 'Unable to load bookings.',
        )
      } finally {
        setLoading(false)
      }
    }

    fetchBookings()
  }, [])

  return (
    <div>
      <PageHeader
        eyebrow="Activity"
        title="Bookings"
        description="Review booking activity across the event catalogue."
      />

      <div className="overflow-hidden rounded-2xl border border-border bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-[1000px] w-full text-left">
            <thead className="border-b border-border bg-slate-50 text-xs font-bold uppercase tracking-wide text-muted-text">
              <tr>
                <th className="px-5 py-4">Booking</th>
                <th className="px-5 py-4">Customer</th>
                <th className="px-5 py-4">Event</th>
                <th className="px-5 py-4">Tickets</th>
                <th className="px-5 py-4">Booked on</th>
                <th className="px-5 py-4">Amount</th>
                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border">
              {loading ? (
                <tr>
                  <td colSpan="7" className="px-5 py-10 text-center text-sm text-muted-text">
                    Loading bookings...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan="7" className="px-5 py-10 text-center text-sm text-red-500">
                    {error}
                  </td>
                </tr>
              ) : bookings.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-5 py-10 text-center text-sm text-muted-text">
                    No bookings found.
                  </td>
                </tr>
              ) : (
                bookings.map((booking) => (
                  <tr key={booking.id} className="text-sm">
                    <td className="px-5 py-4">
                      <p className="flex items-center gap-2 font-bold text-main-text">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-primary">
                          <Ticket className="h-4 w-4" />
                        </span>
                        {booking.id}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-bold text-main-text">
                        {booking.customerName}
                      </p>
                      <p className="mt-1 text-xs text-muted-text">
                        {booking.customerEmail}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-bold text-main-text">
                        {booking.eventName}
                      </p>
                      <p className="mt-1 text-xs text-muted-text">
                        {booking.venue}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-muted-text">
                      {booking.tickets}
                    </td>

                    <td className="px-5 py-4 text-muted-text">
                      {formatDate(booking.bookingDate)}
                    </td>

                    <td className="px-5 py-4 font-bold text-main-text">
                      {formatCurrency(booking.totalAmount)}
                    </td>

                    <td className="px-5 py-4">
                      <Badge
                        tone={
                          booking.status === 'confirmed'
                            ? 'success'
                            : 'neutral'
                        }
                      >
                        {booking.status}
                      </Badge>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default AdminBookingsPage
