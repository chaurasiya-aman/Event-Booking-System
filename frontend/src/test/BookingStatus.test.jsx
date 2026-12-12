import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import BookingStatus from '../components/bookings/BookingStatus'
import CancelBookingModal from '../components/bookings/CancelBookingModal'

describe('Booking status and cancellation', () => {
  it('displays confirmed and cancelled status labels', () => {
    const { rerender } = render(<BookingStatus status="confirmed" />)
    expect(screen.getByText('Confirmed')).toBeInTheDocument()
    rerender(<BookingStatus status="cancelled" />)
    expect(screen.getByText('Cancelled')).toBeInTheDocument()
  })

  it('renders cancellation confirmation with booking details', () => {
    render(
      <CancelBookingModal
        open
        booking={{ tickets: 2, eventName: 'Test Event' }}
        onClose={() => {}}
        onConfirm={() => {}}
      />,
    )
    expect(screen.getByText('Cancel this booking?')).toBeInTheDocument()
    expect(screen.getByText(/2 tickets for Test Event/)).toBeInTheDocument()
  })
})
