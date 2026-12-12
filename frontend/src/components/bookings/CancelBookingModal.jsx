import ConfirmationDialog from '../common/ConfirmationDialog'

function CancelBookingModal({ open, booking, onClose, onConfirm, loading }) {
  return (
    <ConfirmationDialog
      open={open}
      onClose={onClose}
      onConfirm={onConfirm}
      loading={loading}
      danger
      title="Cancel this booking?"
      description={booking ? `${booking.tickets} ticket${booking.tickets > 1 ? 's' : ''} for ${booking.eventName} will be cancelled and returned to the available seats.` : ''}
      confirmLabel="Cancel booking"
    />
  )
}

export default CancelBookingModal
