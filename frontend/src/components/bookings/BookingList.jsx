import BookingCard from './BookingCard'

function BookingList({ bookings, onCancel }) {
  return (
    <div className="space-y-4">
      {bookings.map((booking) => (
        <BookingCard key={booking.id} booking={booking} onCancel={onCancel} />
      ))}
    </div>
  )
}

export default BookingList
